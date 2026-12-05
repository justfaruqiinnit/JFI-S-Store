"use client";

// Shared browser services for app/layout.tsx. The QueryClient is created once and
// kept stable across navigation so cached products and private account queries work.
// Supabase auth events must be observed in a Client Component. Signing out clears
// cached private data; sign-in and user updates invalidate it and refresh server UI.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/integrations/supabase/client";
import { NavigationProvider } from "./NavigationProvider";
import { Preloader } from "@/components/site/Preloader";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const router = useRouter();
  const pathname = usePathname();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.refresh();
      if (event === "SIGNED_OUT") queryClient.clear();
      else void queryClient.invalidateQueries();
    });
    // Unsubscribing prevents duplicate listeners when this provider unmounts in development.
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Restart only for pathname changes; query-only shop filtering never runs this effect.
    page.classList.remove("animate-rise");
    void page.offsetWidth;
    page.classList.add("animate-rise");
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationProvider>
        <Preloader />
        <PaymentTestModeBanner />
        <Header />
        <main>
          {/* Pathname-only key: dynamic product URLs animate, query-only filter changes do not. */}
          <div ref={pageRef} data-pathname={pathname} className="animate-rise">{children}</div>
        </main>
        <Footer />
        <Toaster />
      </NavigationProvider>
    </QueryClientProvider>
  );
}
