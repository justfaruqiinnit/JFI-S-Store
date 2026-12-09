"use client";

import { Link } from "@/components/site/Link";
import { useAppNavigate as useNavigate } from "@/lib/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatGBP } from "@/lib/catalog";
import { useIsAdmin } from "@/hooks/use-is-admin";
import type { OrderItem } from "@/lib/checkout";
import { Inbox } from "@/components/site/Inbox";
import { useRequiredUser } from "@/components/providers/AuthGate";


export default function Account() {
  const user = useRequiredUser();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const isAdmin = useIsAdmin();
  const profile = useQuery({
    queryKey: ["profile", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("full_name, phone").eq("id", user.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const orders = useQuery({
  queryKey: ["orders", user.id],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("id, order_number, status, total_pence, created_at, items")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },
});
  const save = useMutation({
    mutationFn: async (v: { full_name: string; phone: string }) => {
      const { error } = await supabase.from("profiles").upsert({ id: user.id, ...v });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Details saved"); void qc.invalidateQueries({ queryKey: ["profile", user.id] }); },
    onError: () => toast.error("Couldn't save your details"),
  });

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  const field = "h-12 w-full rounded-md border bg-card px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">My account</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">Hi{profile.data?.full_name ? `, ${profile.data.full_name.split(" ")[0]}` : ""}.</h1>
          <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
        </div>
        <div className="flex gap-3">
          {isAdmin && <Link to="/admin" className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground">Admin dashboard</Link>}
          <Link to="/wishlist" className="rounded-full border bg-card px-5 py-2.5 text-sm font-semibold">My wishlist</Link>
          <button onClick={() => void signOut()} className="rounded-full border px-5 py-2.5 text-sm font-semibold">Sign out</button>
        </div>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <section className="rounded-md bg-card p-6">
          <h2 className="text-lg font-extrabold">Your details</h2>
          {profile.isLoading ? <p className="mt-4 text-sm text-muted-foreground">Loading…</p> : (
            <form key={profile.dataUpdatedAt} className="mt-4 space-y-3" onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              save.mutate({ full_name: String(f.get("full_name") ?? ""), phone: String(f.get("phone") ?? "") });
            }}>
              <input name="full_name" aria-label="Full name" placeholder="Full name" defaultValue={profile.data?.full_name ?? ""} className={field} />
              <input name="phone" aria-label="Phone" placeholder="Phone (optional)" defaultValue={profile.data?.phone ?? ""} className={field} />
              <button disabled={save.isPending} className="h-11 w-full rounded-full bg-ink text-sm font-bold text-ink-foreground hover:bg-brand">Save details</button>
            </form>
          )}
        </section>
       <section>
  <h2 className="text-lg font-extrabold">Order history</h2>

  {orders.isLoading ? (
    <p className="mt-4 text-sm text-muted-foreground">Loading your orders…</p>
  ) : orders.isError ? (
    <div className="mt-4 rounded-md bg-card p-4 text-sm">
      <p>We couldn’t load your orders.</p>
      <button
        type="button"
        onClick={() => void orders.refetch()}
        className="mt-2 font-semibold text-brand underline"
      >
        Try again
      </button>
    </div>
  ) : !orders.data?.length ? (
    <div className="mt-4 rounded-md bg-card p-8 text-center">
      <p className="font-semibold">No orders yet.</p>
      <Link
        to="/shop"
        className="mt-3 inline-block text-sm font-semibold text-brand"
      >
        Start shopping
      </Link>
    </div>
  ) : (
    <ul className="mt-4 divide-y rounded-md bg-card">
      {orders.data.map((order) => {
        const items = Array.isArray(order.items)
          ? (order.items as unknown as OrderItem[])
          : [];

        const subtotal = items.reduce(
          (sum, item) => sum + item.unit_pence * item.qty,
          0,
        );

        return (
          <li key={order.id} className="p-4 text-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bold">{order.order_number}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("en-GB")}
                  {" · "}
                  <span className="capitalize">{order.status}</span>
                </p>
              </div>
              <span className="font-bold">{formatGBP(order.total_pence)}</span>
            </div>

            <details className="mt-3">
              <summary className="w-fit cursor-pointer font-semibold text-brand">
                View details
              </summary>

              {items.length > 0 ? (
                <div className="mt-3 border-t pt-3">
                  <ul className="space-y-3">
                    {items.map((item, index) => (
                      <li
                        key={`${item.slug}-${item.size}-${item.colour}-${index}`}
                        className="flex justify-between gap-4"
                      >
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {[item.colour, item.size, `Qty ${item.qty}`]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>
                        <span>{formatGBP(item.unit_pence * item.qty)}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-4 space-y-1 border-t pt-3">
                    <div className="flex justify-between">
                      <dt>Subtotal</dt>
                      <dd>{formatGBP(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>UK delivery</dt>
                      <dd>{formatGBP(order.total_pence - subtotal)}</dd>
                    </div>
                    <div className="flex justify-between font-bold">
                      <dt>Order total</dt>
                      <dd>{formatGBP(order.total_pence)}</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  Item details are unavailable for this order.
                </p>
              )}
            </details>
          </li>
        );
      })}
    </ul>
  )}
</section>
      </div>
      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-extrabold">My messages</h2>
          <Link to="/contact" className="text-sm font-semibold text-brand">New message</Link>
        </div>
        <Inbox mode="customer" userId={user.id} />
      </section>
    </div>
  );
}
