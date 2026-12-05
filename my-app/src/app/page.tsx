import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { pageMetadata } from "@/lib/metadata";
import { productsQuery } from "@/lib/catalog";
import Home from "@/views/Home";
import { Suspense } from "react";
import { connection } from "next/server";

export const metadata = pageMetadata("JFI — Streetwear for Real People", "Shop JUSTFARUQINNIT hoodies, tees, joggers and more. Modern. Comfortable. Authentic.", { path: "/" });

// Prefetch on the server, then dehydrate into the browser's stable QueryClient. This
// preserves SSR content without leaving useSuspenseQuery waiting for a second fetch.
export default function Page() {
  return (
    <Suspense fallback={<p role="status">Loading the collection…</p>}>
      <HomeWithProducts />
    </Suspense>
  );
}

async function HomeWithProducts() {
  await connection();

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(productsQuery());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Home />
    </HydrationBoundary>
  );
}