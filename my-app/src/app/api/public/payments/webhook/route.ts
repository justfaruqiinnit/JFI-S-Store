// Stripe calls this public URL after payment. Signature verification happens before
// any database work. fulfil_order marks paid and decrements stock exactly once.
import { type StripeEnv, verifyWebhook } from "@/lib/stripe.server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

// export const runtime = "nodejs";

async function handle(request: Request, env: StripeEnv) {
  const event = await verifyWebhook(request, env);
  const session = event.data.object;
  const orderId: string | undefined = session?.metadata?.orderId;
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      if (!orderId || session.payment_status === "unpaid") break;
      const details = session.collected_information?.shipping_details ?? session.shipping_details ?? null;
      const shipping = details ? { name: details.name, phone: session.customer_details?.phone ?? null, address: details.address } : null;
      await supabaseAdmin.rpc("fulfil_order", { _order_id: orderId, _shipping: shipping, _email: session.customer_details?.email ?? null });
      break;
    }
    case "checkout.session.expired":
    case "checkout.session.async_payment_failed":
      if (orderId) await supabaseAdmin.from("orders").update({ status: "cancelled" }).eq("id", orderId).eq("status", "pending");
      break;
    default:
      console.log("Unhandled event:", event.type);
  }
}

export async function POST(request: Request) {
  const rawEnv = new URL(request.url).searchParams.get("env");
  if (rawEnv !== "sandbox" && rawEnv !== "live") {
  return Response.json(
    { error: "Missing or invalid webhook env" },
    { status: 400 },
  );
}
  try {
    await handle(request, rawEnv);
    return Response.json({ received: true });
  } catch (cause) {
    console.error("Webhook error:", cause);
    return new Response("Webhook error", { status: 400 });
  }
}
