// /product/[slug] maps to /product/core-hoodie-black, for example. Next.js awaits
// params, the server fetch supplies metadata and the not-found decision, then the
// Client Component handles colour, size, gallery and bag interactions.
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { productsQuery } from "@/lib/catalog";
import Product from "@/views/Product";
import { getProductBySlug } from "@/lib/server-catalog";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return pageMetadata("Product — JFI", "JFI streetwear", { noindex: true });
  return pageMetadata(`${product.name} — JFI`, product.description, { path: `/product/${product.slug}`, type: "article", card: "summary_large_image", image: product.image });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(productsQuery());
  return <HydrationBoundary state={dehydrate(queryClient)}><Product product={product} /></HydrationBoundary>;
}
