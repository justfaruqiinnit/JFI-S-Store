"use client";

/**
 * PRODUCT PAGE. Loads one product by its slug, colour/size pickers, add to bag, wishlist,
 * and ProductGallery (components/site) for multi-angle, per-colour photos.
 */
import { Link } from "@/components/site/Link";
import { useState } from "react";
import { toast } from "sonner";
import { useSuspenseQuery } from "@tanstack/react-query";
import { formatGBP, imagesForColour, productsQuery, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { WishlistButton } from "@/components/site/WishlistButton";
import { Reviews } from "@/components/site/Reviews";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductGallery } from "@/components/site/ProductGallery";


export default function ProductPage({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0]! : "");
  const [colour, setColour] = useState(product.colours[0]!);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const products = useSuspenseQuery(productsQuery()).data.filter((p) => p.published);
  const soldOut = product.stock <= 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery images={imagesForColour(product, colour)} name={product.name} />
        <div className="animate-rise [animation-delay:120ms]">
          <Link to="/shop" search={{ category: product.category }} className="text-xs font-bold uppercase tracking-widest text-brand">{product.category}</Link>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{product.name}</h1>
          <p className="mt-3 text-xl font-semibold">
            {product.salePrice ? (<><span className="text-brand">{formatGBP(product.salePrice)}</span> <s className="text-base text-muted-foreground">{formatGBP(product.price)}</s></>) : formatGBP(product.price)}
          </p>
          <p className="mt-6 text-muted-foreground">{product.description}</p>
          <div className="mt-8">
            <p className="text-sm font-bold">Colour: <span className="font-normal">{colour}</span></p>
            <div className="mt-2 flex flex-wrap gap-2">{product.colours.map((c) => (
              <button key={c} onClick={() => setColour(c)} className={`rounded-full border px-4 py-2 text-sm transition-all active:scale-95 ${c === colour ? "border-ink bg-ink text-ink-foreground" : "bg-card"}`}>{c}</button>
            ))}</div>
          </div>
          <div className="mt-6">
            <div className="flex items-center justify-between"><p className="text-sm font-bold">Size</p><Link to="/size-guide" className="text-xs font-semibold text-brand underline">Size guide</Link></div>
            <div className="mt-2 flex flex-wrap gap-2">{product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} className={`min-w-12 rounded-md border px-3 py-2 text-sm font-semibold ${s === size ? "border-ink bg-ink text-ink-foreground" : "bg-card hover:border-ink"}`}>{s}</button>
            ))}</div>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 items-center rounded-full border bg-card">
              <button aria-label="Decrease quantity" className="px-4" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="w-6 text-center text-sm font-semibold">{qty}</span>
              <button aria-label="Increase quantity" className="px-4" onClick={() => setQty((q) => Math.min(10, q + 1))}>+</button>
            </div>
            <button
              onClick={() => {
                if (soldOut) return;
                if (!size) { toast.error("Please choose a size"); return; }
                add({ slug: product.slug, size, colour, qty });
                toast.success(`${product.name} added to your bag`);
              }}
              disabled={soldOut} className="h-12 flex-1 rounded-full bg-brand text-sm font-bold text-brand-foreground hover:brightness-110 disabled:bg-muted disabled:text-muted-foreground">
              {soldOut ? "Sold out" : "Add to bag"}
            </button>
            <WishlistButton slug={product.slug} className="size-12 border" />
          </div>
        </div>
      </div>
      <Reviews slug={product.slug} />
      <h2 className="mt-24 text-2xl font-extrabold">You may also like</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{products.filter((p) => p.slug !== product.slug).slice(0, 4).map((p, n) => <div key={p.slug} className="animate-rise" style={{ animationDelay: `${n * 80}ms` }}><ProductCard product={p} /></div>)}</div>
    </div>
  );
}
