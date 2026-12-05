"use client";

// /shop keeps category, search text and sorting in the URL. Next's searchParams
// replace TanStack's validator while preserving the same defaults and history behaviour.
import { useSearchParams } from "next/navigation";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@/components/site/Link";
import { useAppNavigate } from "@/lib/navigation";
import { categories, productsQuery, unitPrice } from "@/lib/catalog";
import { ProductCard } from "@/components/site/ProductCard";

export default function Shop() {
  const params = useSearchParams();
  const category = params.get("category") ?? "all";
  const sort = params.get("sort") ?? "featured";
  const q = params.get("q") ?? "";
  const navigate = useAppNavigate();
  const products = useSuspenseQuery(productsQuery()).data.filter((p) => p.published);
  let list = products.filter((p) => (category === "all" ? true : category === "new" ? p.isNew : p.category === category));
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  if (sort === "low") list = [...list].sort((a, b) => unitPrice(a) - unitPrice(b));
  if (sort === "high") list = [...list].sort((a, b) => unitPrice(b) - unitPrice(a));
  const chips = [{ slug: "all", name: "All" }, { slug: "new", name: "New Arrivals" }, ...categories];
  const title = chips.find((c) => c.slug === category)?.name ?? "Shop";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="text-4xl font-black tracking-tight">{title}</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {chips.map((c) => (
          <Link key={c.slug} to="/shop" search={(previous) => ({ ...previous, category: c.slug })} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${category === c.slug ? "border-ink bg-ink text-ink-foreground" : "bg-card hover:border-ink"}`}>{c.name}</Link>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input value={q} onChange={(e) => navigate({ to: ".", search: (previous) => ({ ...previous, q: e.target.value }), replace: true })} placeholder="Search products" aria-label="Search products" className="h-11 w-full rounded-full border bg-card px-5 text-sm outline-hidden focus:ring-2 focus:ring-ring sm:w-72" />
        <select value={sort} aria-label="Sort" onChange={(e) => navigate({ to: ".", search: (previous) => ({ ...previous, sort: e.target.value }) })} className="h-11 rounded-full border bg-card px-4 text-sm">
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{list.length} products</p>
      {list.length === 0 ? (
        <div className="py-24 text-center"><p className="font-semibold">No products match your search.</p><Link to="/shop" className="mt-4 inline-block text-sm font-semibold text-brand">Clear filters</Link></div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      )}
    </div>
  );
}
