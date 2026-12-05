import type { Product } from "./catalog";
import hoodies from "@/assets/hoodies.jpg";
import sweatshirts from "@/assets/sweatshirts.jpg";
import joggers from "@/assets/joggers.jpg";
import jackets from "@/assets/jackets.jpg";
import caps from "@/assets/caps.jpg";
import accessories from "@/assets/accessories.jpg";
import tshirts from "@/assets/jackets.jpg";

const apparel = ["XS", "S", "M", "L", "XL", "XXL"];

function item(partial: Omit<Product, "gallery" | "published" | "stock"> & { stock?: number }): Product {
  return { gallery: [], published: true, stock: partial.stock ?? 24, ...partial };
}

/** Shown when Supabase is not configured, so the shop can be browsed locally. */
export const fallbackProducts: Product[] = [
  item({ id: "local-core-hoodie", slug: "core-hoodie-black", name: "Core Hoodie", category: "hoodies", price: 6499, colours: ["Black", "Grey"], sizes: apparel, image: hoodies.src, isNew: true, description: "Heavyweight fleece hoodie with a clean JFI mark. Built for cold mornings and everyday wear." }),
  item({ id: "local-cream-hoodie", slug: "everyday-hoodie-cream", name: "Everyday Hoodie", category: "hoodies", price: 6499, salePrice: 5499, colours: ["Cream", "Black"], sizes: apparel, image: hoodies.src, isNew: true, description: "Soft cream fleece with a relaxed fit. The piece the Everyday Edit is built around." }),
  item({ id: "local-stone-tee", slug: "heavyweight-tee-stone", name: "Heavyweight Tee", category: "t-shirts", price: 2999, colours: ["Stone", "Black", "White"], sizes: apparel, image: tshirts.src, isNew: true, description: "Thick cotton tee with a boxy fit. Sits clean under a hoodie or on its own." }),
  item({ id: "local-logo-tee", slug: "logo-tee-black", name: "Logo Tee", category: "t-shirts", price: 2799, colours: ["Black", "White"], sizes: apparel, image: sweatshirts.src, description: "Everyday black tee with a small chest mark. The uniform underneath everything else." }),
  item({ id: "local-grey-joggers", slug: "relaxed-joggers-grey", name: "Relaxed Joggers", category: "joggers", price: 4999, colours: ["Grey", "Black"], sizes: apparel, image: joggers.src, isNew: true, description: "Tapered joggers in a heavy loopback. Elastic cuff, deep pockets, made to move." }),
  item({ id: "local-black-joggers", slug: "city-joggers-black", name: "City Joggers", category: "joggers", price: 4999, colours: ["Black"], sizes: apparel, image: joggers.src, description: "Black joggers cut for the commute and the weekend. Pairs with the Core Hoodie." }),
  item({ id: "local-sweatshirt", slug: "studio-sweatshirt", name: "Studio Sweatshirt", category: "sweatshirts", price: 5499, colours: ["Grey", "Cream"], sizes: apparel, image: sweatshirts.src, isNew: true, description: "Midweight crew sweatshirt. Brushed inside, quiet on the outside." }),
  item({ id: "local-jacket", slug: "outer-jacket-olive", name: "Outer Jacket", category: "jackets", price: 8999, colours: ["Olive", "Black"], sizes: apparel, image: jackets.src, isNew: true, description: "Clean outer layer for when the hoodie is not enough. Light structure, easy over a tee." }),
  item({ id: "local-cap", slug: "mark-cap", name: "Mark Cap", category: "caps", price: 2499, colours: ["Black", "Cream"], sizes: ["One size"], image: caps.src, description: "Unstructured cap with the green JFI mark. One size, curved brim." }),
  item({ id: "local-bag", slug: "crossbody-bag", name: "Crossbody", category: "accessories", price: 3499, colours: ["Black"], sizes: ["One size"], image: accessories.src, description: "Compact crossbody for keys, phone and a folded tee. Sits close, wears all day." }),
];
