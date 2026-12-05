import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// A route-file checklist replaces the old generated TanStack route-tree test.
const pages = [
  "page.tsx", "shop/page.tsx", "product/[slug]/page.tsx", "cart/page.tsx", "auth/page.tsx",
  "community/page.tsx", "contact/page.tsx", "lookbook/page.tsx", "about/page.tsx", "faq/page.tsx",
  "size-guide/page.tsx", "delivery/page.tsx", "returns/page.tsx", "privacy/page.tsx", "terms/page.tsx",
  "cookies/page.tsx", "reset-password/page.tsx", "(authenticated)/account/page.tsx",
  "(authenticated)/wishlist/page.tsx", "(authenticated)/checkout/page.tsx",
  "(authenticated)/checkout/return/page.tsx", "(authenticated)/admin/page.tsx",
  "(authenticated)/admin/orders/page.tsx", "(authenticated)/admin/messages/page.tsx",
  "(authenticated)/admin/community/page.tsx",
];

describe("Next.js App Router checklist", () => {
  it.each(pages)("has a page entry point: %s", (page) => {
    expect(existsSync(join(process.cwd(), "src/app", page))).toBe(true);
  });
  it("keeps checkout and the original payment webhook endpoint", () => {
    for (const route of ["api/checkout/route.ts", "api/checkout/order/route.ts", "api/public/payments/webhook/route.ts"]) {
      expect(existsSync(join(process.cwd(), "src/app", route))).toBe(true);
    }
  });
});
