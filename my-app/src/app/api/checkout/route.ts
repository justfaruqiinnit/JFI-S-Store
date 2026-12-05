// POST /api/checkout — validates and prices the bag, creates a pending order,
// then opens the same GBP embedded Stripe checkout used by the original shop.
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { createStripeClient, getStripeErrorMessage, type StripeEnv } from "@/lib/stripe.server";
import { priceCart } from "@/lib/checkout";

// export const runtime = "nodejs";

const input = z.object({
  lines: z.array(z.object({ slug: z.string().max(120), size: z.string().max(40), colour: z.string().max(60), qty: z.number().int().min(1).max(10) })).min(1).max(30),
  environment: z.enum(["sandbox", "live"]),
  origin: z.string().url(),
});

async function resolveOrCreateCustomer(stripe: ReturnType<typeof createStripeClient>, options: { email?: string | undefined; userId?: string | undefined }): Promise<string> {
  if (options.userId && !/^[a-zA-Z0-9_-]+$/.test(options.userId)) throw new Error("Invalid userId");
  if (options.userId) {
    const found = await stripe.customers.search({ query: `metadata['userId']:'${options.userId}'`, limit: 1 });
    const hit = found.data[0]; if (hit) return hit.id;
  }
  if (options.email) {
    const existing = await stripe.customers.list({ email: options.email, limit: 1 });
    const customer = existing.data[0];
    if (customer) {
      if (options.userId && customer.metadata?.["userId"] !== options.userId) {
        await stripe.customers.update(customer.id, { metadata: { ...customer.metadata, userId: options.userId } });
      }
      return customer.id;
    }
  }
  const created = await stripe.customers.create({
    ...(options.email && { email: options.email }),
    ...(options.userId && { metadata: { userId: options.userId } }),
  });
  return created.id;
}

export async function POST(request: Request) {
  try {
    const { user, userId } = await requireSupabaseAuth(request);
    const data = input.parse(await request.json());
    const { data: rows, error } = await supabaseAdmin.from("products")
      .select("slug, name, published, stock, price_pence, sale_price_pence, sizes, colours, image_url")
      .in("slug", [...new Set(data.lines.map((line) => line.slug))]);
    if (error) return Response.json({ error: "Couldn't load products. Please try again." }, { status: 400 });
    let priced;
    try { priced = priceCart(data.lines, rows ?? []); } catch (cause) { return Response.json({ error: (cause as Error).message }, { status: 400 }); }

    const { data: order, error: orderError } = await supabaseAdmin.from("orders").insert({
      user_id: userId, items: priced.items, total_pence: priced.total, status: "pending",
      email: user.email ?? null, environment: data.environment,
    }).select("id, order_number").single();
    if (orderError || !order) return Response.json({ error: "Couldn't start your order. Please try again." }, { status: 500 });

    try {
      const env: StripeEnv = data.environment;
      const stripe = createStripeClient(env);
      const customer = await resolveOrCreateCustomer(stripe, { email: user.email ?? undefined, userId });
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        ui_mode: "embedded_page",
        customer,
        customer_update: { shipping: "auto", address: "auto" },
        line_items: priced.items.map((item) => ({
          quantity: item.qty,
          price_data: {
            currency: "gbp", unit_amount: item.unit_pence, tax_behavior: "inclusive",
            product_data: { name: `${item.name} — ${item.colour} / ${item.size}`, tax_code: "txcd_99999999" },
          },
        })),
        shipping_address_collection: { allowed_countries: ["GB"] },
        shipping_options: [{ shipping_rate_data: {
          type: "fixed_amount", display_name: "UK delivery — packed in a custom JFI bag",
          fixed_amount: { amount: priced.delivery, currency: "gbp" }, tax_behavior: "inclusive",
        } }],
        phone_number_collection: { enabled: true },
        automatic_tax: { enabled: true },
        payment_intent_data: { description: `JFI order ${order.order_number}`, metadata: { orderId: order.id } },
        metadata: { orderId: order.id, userId, managed_payments: "false" },
        return_url: `${data.origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
      });
      await supabaseAdmin.from("orders").update({ stripe_session_id: session.id }).eq("id", order.id);
      return Response.json({ clientSecret: session.client_secret ?? "", orderNumber: order.order_number });
    } catch (cause) {
      await supabaseAdmin.from("orders").update({ status: "cancelled" }).eq("id", order.id);
      return Response.json({ error: getStripeErrorMessage(cause) }, { status: 400 });
    }
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Invalid checkout request";
    return Response.json({ error: message }, { status: message === "Unauthorized" ? 401 : 400 });
  }
}
