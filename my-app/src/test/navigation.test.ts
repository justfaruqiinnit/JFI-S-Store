import { describe, expect, it } from "vitest";
import { buildHref } from "@/lib/href";

describe("shop navigation URLs", () => {
  it("fills a dynamic product slug", () => {
    expect(buildHref("/product/$slug", { slug: "core hoodie" }, undefined, "/", {})).toBe("/product/core%20hoodie");
  });
  it("preserves shop filters when changing category", () => {
    const href = buildHref("/shop", undefined, (previous) => ({ ...previous, category: "new" }), "/shop", { q: "hoodie", sort: "low" });
    expect(href).toBe("/shop?q=hoodie&sort=low&category=new");
  });
  it("removes a cleared search value", () => {
    expect(buildHref(".", undefined, { q: "" }, "/shop", { q: "hoodie" })).toBe("/shop");
  });
});
