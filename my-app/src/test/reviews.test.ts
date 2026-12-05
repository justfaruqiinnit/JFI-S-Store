import { expect, it } from "vitest";
import { averageRating } from "@/lib/reviews";
it("averages ratings to one decimal", () => expect(averageRating([5, 4, 4])).toBe(4.3));
it("is 0 with no reviews", () => expect(averageRating([])).toBe(0));
