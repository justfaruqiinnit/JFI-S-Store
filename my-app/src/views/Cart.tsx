"use client";

/**
 * BAG PAGE. Shows bag lines, subtotal, £3.99 delivery and total, then links to /checkout.
 */
import { DELIVERY_PENCE } from "@/lib/checkout";
import { Link } from "@/components/site/Link";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { formatGBP, productsQuery, unitPrice } from "@/lib/catalog";
import { useCart } from "@/lib/cart";


export default function Cart() {
  const { lines, setQty, remove } = useCart();
  const [ready, setReady] = useState(false);
  const products = useQuery(productsQuery()).data ?? [];
  useEffect(() => setReady(true), []);
  const rows = lines.flatMap((l, i) => { const p = products.find((x) => x.slug === l.slug); return p ? [{ l, i, p }] : []; });
  const subtotal = rows.reduce((n, r) => n + unitPrice(r.p) * r.l.qty, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:px-8">
      <h1 className="text-4xl font-black tracking-tight">Your bag</h1>
      {!ready ? null : rows.length === 0 ? (
        <div className="py-24 text-center"><p className="font-semibold">Your bag is empty.</p><Link to="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 text-sm font-bold text-ink-foreground">Start shopping</Link></div>
      ) : (
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_320px]">
          <ul className="divide-y">
            {rows.map(({ l, i, p }) => (
              <li key={`${l.slug}-${l.size}-${l.colour}`} className="grid grid-cols-[80px_minmax(0,1fr)_auto] gap-4 py-5">
                <img src={p.image} alt={p.name} className="aspect-[4/5] w-20 rounded-md object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{l.colour} · {l.size}</p>
                  <div className="mt-3 inline-flex items-center rounded-full border bg-card text-sm">
                    <button aria-label="Decrease" className="px-3 py-1" onClick={() => setQty(i, l.qty - 1)}>−</button>
                    <span className="w-5 text-center">{l.qty}</span>
                    <button aria-label="Increase" className="px-3 py-1" onClick={() => setQty(i, l.qty + 1)}>+</button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <span className="font-semibold">{formatGBP(unitPrice(p) * l.qty)}</span>
                  <button aria-label="Remove" onClick={() => remove(i)}><Trash2 className="size-4 text-muted-foreground" /></button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-md bg-card p-6">
            <div className="flex justify-between text-sm"><span>Subtotal</span><span className="font-semibold">{formatGBP(subtotal)}</span></div>
            <div className="mt-2 flex justify-between text-sm"><span>UK delivery</span><span className="font-semibold">{formatGBP(DELIVERY_PENCE)}</span></div>
            <div className="mt-3 flex justify-between border-t pt-3 font-bold"><span>Total</span><span>{formatGBP(subtotal + DELIVERY_PENCE)}</span></div>
            <p className="mt-2 text-xs text-muted-foreground">Every order arrives in a custom JFI bag. Enter your delivery address at checkout.</p>
            <Link to="/checkout" className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">Checkout</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
