import { describe, expect, it } from "vitest";
import { pickBestSellers } from "@/lib/community";
import type { Product } from "@/lib/catalog";

const p = (slug: string, isNew = false, published = true) => ({ slug, isNew, published }) as Product;
describe("pickBestSellers", () => {
  const all = [p("a"), p("b", true), p("c"), p("d", false, false)];
  it("orders by units sold when sales exist", () => {
    const r = pickBestSellers(all, [{ slug: "c", units: 9 }, { slug: "a", units: 3 }], 2);
    expect(r.items.map((x) => x.slug)).toEqual(["c", "a"]);
    expect(r.fromSales).toBe(true);
  });
  it("falls back to new arrivals with no sales", () => {
    const r = pickBestSellers(all, [], 1);
    expect(r.items[0]?.slug).toBe("b");
    expect(r.fromSales).toBe(false);
  });
  it("skips unpublished products", () => expect(pickBestSellers(all, [{ slug: "d", units: 50 }]).items.map((x) => x.slug)).not.toContain("d"));
});
