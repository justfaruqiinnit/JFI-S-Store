"use client";

/**
 * ADMIN ORDERS. Lists every order with customer, address and items, and lets admins change status.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatGBP } from "@/lib/catalog";


const statuses = ["pending", "paid", "processing", "shipped", "delivered", "cancelled", "refunded"];

export default function AdminOrders() {
  const qc = useQueryClient();
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("id, order_number, status, total_pence, items, created_at, email, shipping, environment").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const update = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("orders").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Order updated"); void qc.invalidateQueries({ queryKey: ["admin-orders"] }); },
    onError: () => toast.error("Couldn't update order"),
  });

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (!orders.length) return <div className="rounded-md bg-card p-10 text-center"><p className="font-semibold">No orders yet.</p><p className="mt-1 text-sm text-muted-foreground">Orders appear here once customers check out.</p></div>;
  return (
    <div className="overflow-x-auto rounded-md bg-card">
      <table className="w-full text-sm">
        <thead><tr className="border-b text-left text-xs uppercase tracking-wider text-muted-foreground"><th className="p-3">Order</th><th className="p-3">Date</th><th className="p-3">Customer</th><th className="p-3">Items</th><th className="p-3">Total</th><th className="p-3">Status</th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b last:border-0">
              <td className="p-3 font-semibold">{o.order_number}</td>
              <td className="p-3">{new Date(o.created_at).toLocaleDateString("en-GB")}</td>
              <td className="p-3 text-xs"><p className="font-semibold">{(o.shipping as { name?: string } | null)?.name ?? o.email ?? "—"}</p>{o.email && <p className="text-muted-foreground">{o.email}</p>}{(() => { const a = (o.shipping as { address?: Record<string, string | null> } | null)?.address; return a ? <p className="text-muted-foreground">{[a["line1"], a["line2"], a["city"], a["postal_code"]].filter(Boolean).join(", ")}</p> : null; })()}{o.environment === "sandbox" && <span className="mt-1 inline-block rounded bg-orange-100 px-1.5 text-[10px] font-bold text-orange-800">TEST</span>}</td>
              <td className="p-3 text-xs">{Array.isArray(o.items) ? (o.items as { name: string; size: string; colour: string; qty: number }[]).map((i, n) => <p key={n}>{i.qty} × {i.name} ({i.colour}, {i.size})</p>) : null}</td>
              <td className="p-3">{formatGBP(o.total_pence)}</td>
              <td className="p-3">
                <select aria-label={`Status for ${o.order_number}`} value={o.status} onChange={(e) => update.mutate({ id: o.id, status: e.target.value })} className="h-9 rounded-md border bg-background px-2 capitalize">
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
