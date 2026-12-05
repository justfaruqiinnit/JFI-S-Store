"use client";

/**
 * ORDER CONFIRMATION. Stripe returns here; polls until the webhook marks the order paid, then clears the bag.
 */
import { Link } from "@/components/site/Link";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { getCheckoutOrder } from "@/lib/checkout-api";
import { useCart } from "@/lib/cart";
import { formatGBP } from "@/lib/catalog";


type Item = { name: string; size: string; colour: string; qty: number; unit_pence: number };

export default function Return() {
  const session_id = useSearchParams().get("session_id") ?? undefined;
  const q = useQuery({
    queryKey: ["checkout-order", session_id],
    enabled: !!session_id,
    queryFn: () => getCheckoutOrder({ sessionId: session_id! }),
    refetchInterval: (query) => (query.state.data?.status === "pending" ? 2000 : false),
  });
  const o = q.data;
  useEffect(() => { if (o && o.status !== "pending" && o.status !== "cancelled") useCart.setState({ lines: [] }); }, [o]);

  if (!session_id) return <Shell><p className="font-semibold">No order found.</p></Shell>;
  if (q.isLoading) return <Shell><p className="text-sm text-muted-foreground">Loading your order…</p></Shell>;
  if (!o) return <Shell><p className="font-semibold">We couldn't find that order.</p></Shell>;
  const items = (o.items as unknown as Item[]) ?? [];
  const ship = o.shipping as { name?: string; address?: Record<string, string | null> } | null;
  return (
    <Shell>
      {o.status === "pending" ? <p className="text-sm text-muted-foreground">Confirming your payment…</p> : (
        <div className="flex items-center gap-3"><CheckCircle2 className="size-8 shrink-0 text-brand" /><h1 className="text-3xl font-black tracking-tight">Thanks — order confirmed</h1></div>
      )}
      <p className="mt-2 text-sm text-muted-foreground">Order <span className="font-semibold text-foreground">{o.order_number}</span>{o.email ? ` · ${o.email}` : ""}</p>
      <ul className="mt-6 divide-y rounded-md bg-card">
        {items.map((i, n) => (
          <li key={n} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 p-4 text-sm">
            <div className="min-w-0"><p className="truncate font-semibold">{i.name}</p><p className="text-xs text-muted-foreground">{i.colour} · {i.size} · Qty {i.qty}</p></div>
            <span className="font-semibold">{formatGBP(i.unit_pence * i.qty)}</span>
          </li>
        ))}
        {o.total_pence > items.reduce((n, i) => n + i.unit_pence * i.qty, 0) && (
          <li className="flex justify-between p-4 text-sm"><span>UK delivery · custom JFI bag</span><span className="font-semibold">{formatGBP(o.total_pence - items.reduce((n, i) => n + i.unit_pence * i.qty, 0))}</span></li>
        )}
        <li className="flex justify-between p-4 text-sm font-bold"><span>Total</span><span>{formatGBP(o.total_pence)}</span></li>
      </ul>
      {ship?.address && <p className="mt-4 text-sm text-muted-foreground">Delivering to {ship.name}, {[ship.address["line1"], ship.address["line2"], ship.address["city"], ship.address["postal_code"]].filter(Boolean).join(", ")}</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/account" className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-ink-foreground">View my orders</Link>
        <Link to="/shop" className="rounded-full border px-6 py-3 text-sm font-bold">Keep shopping</Link>
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-2xl px-4 py-14 md:px-8">{children}</div>;
}
