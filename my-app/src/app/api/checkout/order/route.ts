// POST /api/checkout/order — customer-safe order confirmation lookup by Stripe session id.
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth";

// export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { supabase } = await requireSupabaseAuth(request);
    const { sessionId } = z.object({ sessionId: z.string().regex(/^cs_[A-Za-z0-9_]+$/) }).parse(await request.json());
    const { data: order, error } = await supabase.from("orders")
      .select("order_number, status, items, total_pence, shipping, email, created_at")
      .eq("stripe_session_id", sessionId).maybeSingle();
    if (error) throw error;
    return Response.json(order ?? null);
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Invalid order lookup";
    return Response.json({ error: message }, { status: message === "Unauthorized" ? 401 : 400 });
  }
}
