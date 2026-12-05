"use client";

import { Link } from "@/components/site/Link";
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import hero from "@/assets/hero.jpg";
import look from "@/assets/look.jpg";
import collection from "@/assets/collection.jpg";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categories, productsQuery } from "@/lib/catalog";
import { ProductCard } from "@/components/site/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { bestSellersQuery, communityQuery, pickBestSellers } from "@/lib/community";
import { campaignPosts, looks } from "@/lib/lookbook";
import { CommunityGrid } from "@/components/site/CommunityGrid";
import jackets from "@/assets/jackets.jpg";


const services = [
  { icon: Truck, title: "Fast UK Delivery", text: "Tracked delivery across the UK" },
  { icon: RotateCcw, title: "Easy Returns", text: "Hassle-free 14-day returns" },
  { icon: ShieldCheck, title: "Secure Payment", text: "Your details are always protected" },
];

export default function Index() {
  const { data: products } = useSuspenseQuery(productsQuery());
  const sales = useQuery(bestSellersQuery()).data ?? [];
  const best = pickBestSellers(products, sales);
  const community = [...(useQuery(communityQuery(8)).data ?? []), ...campaignPosts].slice(0, 8);
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={hero.src} alt="Two models wearing JFI hoodies on a London street" fetchPriority="high" className="absolute inset-0 size-full object-cover object-[70%_center] opacity-90" />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/70 to-transparent" />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-4 py-20 md:min-h-[640px] md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">New collection</p>
          <h1 className="mt-4 max-w-xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">Streetwear for Real People.</h1>
          <p className="mt-5 text-lg opacity-85">Modern. Comfortable. Authentic.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-brand-foreground transition hover:brightness-110">Shop the Collection <ArrowRight className="size-4" /></Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/40 px-7 py-3.5 text-sm font-bold transition hover:bg-ink-foreground hover:text-ink">Explore JFI</Link>
          </div>
        </div>
      </section>

      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-3 md:px-8">
          {services.map((s) => (
            <div key={s.title} className="flex items-center gap-3">
              <s.icon className="size-7 shrink-0 text-brand" />
              <div><p className="text-sm font-bold">{s.title}</p><p className="text-xs text-muted-foreground">{s.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-20 md:px-8">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">Shop by Category</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((c) => (
            <Link key={c.slug} to="/shop" search={{ category: c.slug }} className="group relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
              <img src={c.image} alt={c.name} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-linear-to-t from-ink/80 to-transparent p-3 pt-10 text-sm font-bold text-ink-foreground">{c.name} <ArrowRight className="size-3.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-20 md:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight">New Arrivals</h2>
          <Link to="/shop" search={{ category: "new" }} className="text-sm font-semibold text-brand hover:underline">View all</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {products.filter((p) => p.isNew && p.published).slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* FEATURED COLLECTION — editorial campaign layout */}
      <section className="mx-auto mt-24 max-w-7xl px-4 md:px-8">
        <div className="grid gap-4 md:grid-cols-12 md:grid-rows-2">
          <img src={collection.src} alt="Model in cream hoodie crossing a London street" loading="lazy" className="aspect-[4/5] w-full rounded-md object-cover md:col-span-5 md:row-span-2 md:aspect-auto md:h-full" />
          <div className="flex flex-col justify-center rounded-md bg-ink p-8 text-ink-foreground md:col-span-7 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Featured collection · Campaign 01</p>
            <h2 className="mt-3 text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">The Everyday Edit.</h2>
            <p className="mt-5 max-w-md opacity-80">Heavyweight essentials in cream, black and grey — built to be lived in, from the commute to the weekend.</p>
            <Link to="/shop" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-brand-foreground hover:brightness-110">Shop the edit <ArrowRight className="size-4" /></Link>
          </div>
          <img src={look.src} alt="Friends in JFI on a rooftop" loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover md:col-span-4 md:aspect-auto md:h-72" />
          <img src={jackets.src} alt="JFI outerwear campaign shot" loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover md:col-span-3 md:aspect-auto md:h-72" />
        </div>
      </section>

      {/* BEST SELLERS — ranked by units sold in paid orders; new arrivals fill in until there are sales */}
      <section className="mx-auto max-w-7xl px-4 pt-20 md:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Best Sellers</h2>
            <p className="mt-1 text-sm text-muted-foreground">{best.fromSales ? "What the JFI community is buying most." : "Fan favourites to start with."}</p>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-brand hover:underline">Shop all</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {best.items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* LOOKBOOK teaser — full page at /lookbook */}
      <section className="mx-auto max-w-7xl px-4 pt-24 md:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Lookbook</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Outfit inspiration</h2>
          </div>
          <Link to="/lookbook" className="text-sm font-semibold text-brand hover:underline">View lookbook</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {looks.slice(0, 3).map((l, i) => (
            <Link key={l.title} to="/lookbook" className={`group relative overflow-hidden rounded-md bg-muted ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}>
              <img src={l.image} alt={l.title} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-4 pt-12 text-ink-foreground">
                <span className="block text-xs font-bold text-brand">Look {String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-black">{l.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-10 rounded-md bg-ink p-8 text-ink-foreground md:grid-cols-2 md:p-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Our story</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Wear Your Identity.</h2>
            <p className="mt-5 opacity-80">JFI started with a simple idea: streetwear should feel like you. Authentic, inclusive and made for self-expression — for students, creatives and everyone in between.</p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand">Read more <ArrowRight className="size-4" /></Link>
          </div>
          <img src={look.src} alt="Friends wearing JFI streetwear on a rooftop" loading="lazy" className="aspect-[4/5] w-full rounded-md object-cover md:max-h-[480px]" />
        </div>
      </section>

      {/* COMMUNITY — approved customer photos + campaign shots; full page at /community */}
      <section className="mx-auto mt-20 max-w-7xl px-4 md:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">#WearYourIdentity</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">The JFI Community</h2>
          </div>
          <Link to="/community" className="text-sm font-semibold text-brand hover:underline">Share your fit</Link>
        </div>
        <div className="mt-8"><CommunityGrid posts={community} /></div>
      </section>

      <section className="mx-auto mt-20 max-w-2xl px-4 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight">Join the JFI list</h2>
        <p className="mt-3 text-muted-foreground">Be first to hear about drops and restocks.</p>
        <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="Your email address" aria-label="Email address" className="h-12 flex-1 rounded-full border bg-card px-5 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
          <button className="h-12 rounded-full bg-ink px-7 text-sm font-bold text-ink-foreground hover:bg-brand">Subscribe</button>
        </form>
        <p className="mt-3 text-xs text-muted-foreground">By subscribing you agree to receive marketing emails. Unsubscribe anytime.</p>
      </section>
    </>
  );
}
