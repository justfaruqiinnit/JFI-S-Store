"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/use-wishlist";

export function WishlistButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { slugs, toggle } = useWishlist();
  const saved = slugs.includes(slug);
  return (
    <button type="button" aria-label={saved ? "Remove from wishlist" : "Save to wishlist"} aria-pressed={saved}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(slug); }}
      className={`grid size-9 place-items-center rounded-full bg-card shadow-sm transition hover:scale-105 ${className}`}>
      <Heart className={`size-4 ${saved ? "fill-brand text-brand" : "text-ink"}`} />
    </button>
  );
}
