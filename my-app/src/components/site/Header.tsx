"use client";

import { Link } from "./Link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/lib/cart";
import { useSessionUser } from "@/hooks/use-session";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/shop", label: "Collections", search: { category: "new" } },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/community", label: "Community" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const user = useSessionUser();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  useEffect(() => {
    void useCart.persist.rehydrate();
    setMounted(true);
  }, []);

  return (
    <>
      <div className="bg-ink py-2 text-center text-xs font-medium tracking-wide text-ink-foreground">
        New collection out now · Easy 14-day returns
      </div>
      <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 md:grid-cols-[auto_1fr_auto] md:px-8">
          <div className="flex items-center gap-2">
            <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="size-5" /></button>
            <Logo />
          </div>
          <nav className="hidden justify-center gap-8 md:flex">
            {nav.map((n) => (
              <Link key={n.label} to={n.to} {...("search" in n ? { search: n.search } : {})}
                activeOptions={{ exact: true, includeSearch: true }}
                className="border-b-2 border-transparent py-1 text-sm font-medium text-foreground transition-colors hover:text-brand data-[status=active]:border-brand data-[status=active]:text-brand">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="col-start-3 flex items-center gap-4">
            <Link to="/shop" aria-label="Search"><Search className="size-5" /></Link>
            <Link to={user ? "/account" : "/auth"} aria-label={user ? "My account" : "Sign in"} className="hidden sm:block"><User className={`size-5 ${user ? "text-brand" : ""}`} /></Link>
            <Link to={user ? "/wishlist" : "/auth"} aria-label="Wishlist" className="hidden sm:block"><Heart className="size-5" /></Link>
            <Link to="/cart" aria-label="Shopping bag" className="relative">
              <ShoppingBag className="size-5" />
              <span data-testid="bag-count" className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
                {mounted ? count : 0}
              </span>
            </Link>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-ink/50 md:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-72 bg-card p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-8 flex items-center justify-between"><Logo /><button aria-label="Close menu" onClick={() => setOpen(false)}><X className="size-5" /></button></div>
            <nav className="flex flex-col gap-5">
              {nav.map((n) => (
                <Link key={n.label} to={n.to} {...("search" in n ? { search: n.search } : {})} onClick={() => setOpen(false)} className="text-lg font-semibold">{n.label}</Link>
              ))}
              <Link to={user ? "/account" : "/auth"} onClick={() => setOpen(false)} className="text-lg font-semibold">{user ? "My account" : "Sign in"}</Link>
              <Link to={user ? "/wishlist" : "/auth"} onClick={() => setOpen(false)} className="text-lg font-semibold">Wishlist</Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
