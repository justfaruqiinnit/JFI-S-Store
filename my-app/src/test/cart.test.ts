import { describe, expect, it } from "vitest";
import { addLine } from "@/lib/cart";

describe("bag", () => {
  it("merges the same item, size and colour into one line", () => {
    const l = addLine([{ slug: "a", size: "M", colour: "Black", qty: 1 }], { slug: "a", size: "M", colour: "Black", qty: 2 });
    expect(l).toEqual([{ slug: "a", size: "M", colour: "Black", qty: 3 }]);
  });
  it("keeps different sizes separate", () => {
    expect(addLine([{ slug: "a", size: "M", colour: "Black", qty: 1 }], { slug: "a", size: "L", colour: "Black", qty: 1 })).toHaveLength(2);
  });
});
