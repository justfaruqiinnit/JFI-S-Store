"use client";

import { Link } from "@/components/site/Link";
import { useQuery } from "@tanstack/react-query";
import { productsQuery } from "@/lib/catalog";
import { useWishlist } from "@/hooks/use-wishlist";
import { ProductCard } from "@/components/site/ProductCard";


export default function Wishlist() {
  const { slugs, isLoading } = useWishlist();
  const products = useQuery(productsQuery()).data ?? [];
  const list = slugs.flatMap((s) => products.filter((p) => p.slug === s));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="text-4xl font-black tracking-tight">My wishlist</h1>
      {isLoading ? <p className="mt-6 text-sm text-muted-foreground">Loading…</p> : list.length === 0 ? (
        <div className="py-24 text-center"><p className="font-semibold">Nothing saved yet.</p><p className="mt-1 text-sm text-muted-foreground">Tap the heart on any product to save it here.</p>
          <Link to="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 text-sm font-bold text-ink-foreground">Browse the shop</Link></div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      )}
    </div>
  );
}
