/**
 * PRICING RULES (pure functions, tested in src/test/checkout.test.ts).
 * priceCart() checks every bag line against real database rows (published, stock, size, colour, qty 1-10)
 * and returns subtotal + £3.99 delivery = total. Change DELIVERY_PENCE to change the delivery charge.
 */
import type { CartLine } from "./cart";

/** Flat UK delivery charge per order, in pence. Every order ships in a custom JFI bag. */
export const DELIVERY_PENCE = 399;

export type PricedRow = { slug: string; name: string; published: boolean; stock: number; price_pence: number; sale_price_pence: number | null; sizes: string[]; colours: string[]; image_url: string };
export type OrderItem = { slug: string; name: string; size: string; colour: string; qty: number; unit_pence: number; image_url: string };

/** Prices the bag from database rows. Throws a shopper-readable message when an item can't be bought. */
export function priceCart(lines: CartLine[], rows: PricedRow[]): { items: OrderItem[]; subtotal: number; delivery: number; total: number } {
  if (!lines.length) throw new Error("Your bag is empty.");
  const wanted = new Map<string, number>();
  for (const l of lines) wanted.set(l.slug, (wanted.get(l.slug) ?? 0) + l.qty);
  const items = lines.map((l) => {
    const p = rows.find((r) => r.slug === l.slug);
    if (!p || !p.published) throw new Error("An item in your bag is no longer available.");
    if (!Number.isInteger(l.qty) || l.qty < 1 || l.qty > 10) throw new Error("Invalid quantity.");
    if (p.sizes.length && !p.sizes.includes(l.size)) throw new Error(`${p.name}: size ${l.size} isn't available.`);
    if (p.colours.length && !p.colours.includes(l.colour)) throw new Error(`${p.name}: ${l.colour} isn't available.`);
    if ((wanted.get(l.slug) ?? 0) > p.stock) throw new Error(p.stock > 0 ? `Only ${p.stock} of ${p.name} left.` : `${p.name} is sold out.`);
    return { slug: p.slug, name: p.name, size: l.size, colour: l.colour, qty: l.qty, unit_pence: p.sale_price_pence ?? p.price_pence, image_url: p.image_url };
  });
  const subtotal = items.reduce((n, i) => n + i.unit_pence * i.qty, 0);
  return { items, subtotal, delivery: DELIVERY_PENCE, total: subtotal + DELIVERY_PENCE };
}
