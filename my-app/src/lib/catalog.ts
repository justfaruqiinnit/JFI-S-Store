/**
 * PRODUCTS. Turns rows from the database 'products' table into the Product shape the pages use.
 * Prices are stored in pence (2999 = £29.99). If a product has no photo, a bundled category photo is used.
 * imagesForColour() picks the gallery shots for the colour a shopper selects.
 */
import hoodies from "@/assets/hoodies.jpg";
import sweatshirts from "@/assets/sweatshirts.jpg";
import joggers from "@/assets/joggers.jpg";
import jackets from "@/assets/jackets.jpg";
import caps from "@/assets/caps.jpg";
import accessories from "@/assets/accessories.jpg";

export type Category = { slug: string; name: string; image: string };
export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number; // pence
  salePrice?: number;
  colours: string[];
  sizes: string[];
  image: string;
  isNew?: boolean;
  description: string;
  stock: number;
  published: boolean;
  id: string;
  gallery: GalleryImage[];
};

export type GalleryImage = { url: string; colour: string; angle: string };

/** Photos for a colour: that colour's shots plus untagged ones; falls back to every photo, then the main image. */
export function imagesForColour(p: Pick<Product, "image" | "gallery" | "name">, colour: string): GalleryImage[] {
  const tagged = p.gallery.filter((g) => g.colour === colour);
  const shared = p.gallery.filter((g) => !g.colour);
  const main = { url: p.image, colour: "", angle: "Main" };
  if (tagged.length) return [...tagged, ...shared];
  return [main, ...shared];
}

const fallbackImage: Record<string, string> = {
  hoodies: hoodies.src, "t-shirts": sweatshirts.src, joggers: joggers.src, sweatshirts: sweatshirts.src,
  jackets: jackets.src, caps: caps.src, accessories: accessories.src,
};

// T-shirts reuse the sweatshirt shot until a dedicated photo is supplied.
export const categories: Category[] = [
  { slug: "hoodies", name: "Hoodies", image: hoodies.src },
  { slug: "t-shirts", name: "T-Shirts", image: sweatshirts.src },
  { slug: "joggers", name: "Joggers", image: joggers.src },
  { slug: "sweatshirts", name: "Sweatshirts", image: sweatshirts.src },
  { slug: "jackets", name: "Jackets", image: jackets.src },
  { slug: "caps", name: "Caps", image: caps.src },
  { slug: "accessories", name: "Accessories", image: accessories.src },
];

export const formatGBP = (pence: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);

export const unitPrice = (p: Product) => p.salePrice ?? p.price;

import { queryOptions } from "@tanstack/react-query";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { fallbackProducts } from "./fallback-catalog";

export const toProduct = (r: Tables<"products">): Product => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  category: r.category,
  price: r.price_pence,
  ...(r.sale_price_pence != null ? { salePrice: r.sale_price_pence } : {}),
  colours: r.colours,
  sizes: r.sizes,
  image: r.image_url || fallbackImage[r.category] || hoodies.src,
  isNew: r.is_new,
  description: r.description,
  stock: r.stock,
  published: r.published,
  gallery: Array.isArray(r.gallery) ? (r.gallery as unknown as GalleryImage[]).filter((g) => g && typeof g.url === "string") : [],
});

/** Products visible to the current viewer (RLS: shoppers see published only, admins see all). */
export const productsQuery = () =>
  queryOptions({
    queryKey: ["products"],
    queryFn: async () => {
      if (!isSupabaseConfigured()) return fallbackProducts;
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data.map(toProduct);
    },
  });
