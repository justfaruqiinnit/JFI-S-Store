import { describe, expect, it } from "vitest";
import { priceCart, type PricedRow } from "@/lib/checkout";
const row: PricedRow = { slug: "h", name: "Hoodie", published: true, stock: 3, price_pence: 5000, sale_price_pence: null, sizes: ["M"], colours: ["Black"], image_url: "" };
const line = { slug: "h", size: "M", colour: "Black", qty: 2 };
describe("priceCart", () => {
  it("totals from database prices", () => expect(priceCart([line], [row]).subtotal).toBe(10000));
  it("uses the sale price", () => expect(priceCart([line], [{ ...row, sale_price_pence: 4000 }]).subtotal).toBe(8000));
  it("adds £3.99 delivery to the total", () => expect(priceCart([line], [row]).total).toBe(10399));
  it("blocks more than stock across lines", () => expect(() => priceCart([line, { ...line, size: "M", qty: 2 }], [row])).toThrow(/Only 3/));
  it("blocks sold out", () => expect(() => priceCart([line], [{ ...row, stock: 0 }])).toThrow(/sold out/));
  it("blocks unpublished", () => expect(() => priceCart([line], [{ ...row, published: false }])).toThrow());
});
