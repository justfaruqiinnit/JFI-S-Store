import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { pageMetadata } from "@/lib/metadata";
import { productsQuery } from "@/lib/catalog";
import Shop from "@/views/Shop";

export const metadata = pageMetadata("Shop — JFI Streetwear", "Shop all JFI hoodies, tees, joggers, jackets, caps and accessories.", { path: "/shop" });

export default async function Page() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(productsQuery());
  return <HydrationBoundary state={dehydrate(queryClient)}><Shop /></HydrationBoundary>;
}
