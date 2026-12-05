import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { pageMetadata } from "@/lib/metadata";
import { productsQuery } from "@/lib/catalog";
import Shop from "@/views/Shop";
import { Suspense } from "react";
import { connection } from "next/server";

export const metadata = pageMetadata("Shop — JFI Streetwear", "Shop all JFI hoodies, tees, joggers, jackets, caps and accessories.", { path: "/shop" });

export default function Page() {
  return (
    <Suspense fallback={<p role="status">Loading products…</p>}>
      <ShopWithProducts />
    </Suspense>
  );
}

async function ShopWithProducts() {
  await connection();

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(productsQuery());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Shop />
    </HydrationBoundary>
  );
}