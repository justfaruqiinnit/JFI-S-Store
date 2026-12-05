import "server-only";

// Public, server-side product lookup used for /product/[slug] metadata and 404s.
// It needs only the publishable key; row-level security still limits visible products.
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { createSupabaseFetch } from "@/integrations/supabase/fetch";
import { toProduct, type Product } from "./catalog";
import { fallbackProducts } from "./fallback-catalog";

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const url = process.env["SUPABASE_URL"] ?? process.env["NEXT_PUBLIC_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return fallbackProducts.find((product) => product.slug === slug) ?? null;
  const supabase = createClient<Database>(url, key, {
    global: { fetch: createSupabaseFetch(key) },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data ? toProduct(data) : null;
}
