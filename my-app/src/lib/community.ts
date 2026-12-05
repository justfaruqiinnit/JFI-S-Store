/**
 * COMMUNITY + BEST SELLERS data.
 * - communityQuery: approved posts from the community_posts table (customer photos and JFI campaign shots).
 *   Customers submit posts unapproved; admins approve them in /admin/community.
 * - bestSellersQuery: units sold per product from paid orders (database function best_sellers()).
 *   pickBestSellers() falls back to new/featured products when there are no sales yet.
 */
import { queryOptions } from "@tanstack/react-query";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import type { Product } from "./catalog";

export type CommunityPost = { id: string; image_url: string; caption: string; handle: string; source: string };

export const communityQuery = (limit = 12) =>
  queryOptions({
    queryKey: ["community", limit],
    queryFn: async (): Promise<CommunityPost[]> => {
      if (!isSupabaseConfigured()) return [];
      const { data, error } = await supabase.from("community_posts")
        .select("id, image_url, caption, handle, source").eq("approved", true)
        .order("created_at", { ascending: false }).limit(limit);
      if (error) throw error;
      return data ?? [];
    },
  });

export const bestSellersQuery = () =>
  queryOptions({
    queryKey: ["best-sellers"],
    queryFn: async (): Promise<{ slug: string; units: number }[]> => {
      if (!isSupabaseConfigured()) return [];
      const { data, error } = await supabase.rpc("best_sellers", { _limit: 8 });
      if (error) throw error;
      return (data ?? []).map((r) => ({ slug: r.slug, units: Number(r.units) }));
    },
  });

/** Top sellers by units sold; tops up with new arrivals so the row is never short. */
export function pickBestSellers(products: Product[], sales: { slug: string; units: number }[], n = 4) {
  const live = products.filter((p) => p.published);
  const sold = sales.flatMap((s) => live.filter((p) => p.slug === s.slug));
  const rest = live.filter((p) => !sold.includes(p)).sort((a, b) => Number(b.isNew) - Number(a.isNew));
  return { items: [...sold, ...rest].slice(0, n), fromSales: sold.length > 0 };
}
