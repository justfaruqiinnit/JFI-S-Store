/**
 * LOOKBOOK content. Each look = a campaign/lifestyle photo, a title, the pieces worn and
 * the shop category they link to. Edit this list to change the /lookbook page and home teaser.
 */
import hero from "@/assets/hero.jpg";
import look from "@/assets/look.jpg";
import collection from "@/assets/collection.jpg";
import hoodies from "@/assets/hoodies.jpg";
import joggers from "@/assets/joggers.jpg";
import jackets from "@/assets/jackets.jpg";

export type Look = { image: string; title: string; mood: string; pieces: string[]; category: string };

export const looks: Look[] = [
  { image: hero.src, title: "City Uniform", mood: "Matching hoodies, cold mornings, London streets.", pieces: ["Hoodie", "Joggers"], category: "hoodies" },
  { image: collection.src, title: "The Everyday Edit", mood: "Cream on cream — soft, heavyweight, lived in.", pieces: ["Hoodie in cream", "Joggers"], category: "hoodies" },
  { image: look.src, title: "Rooftop Sessions", mood: "Friends, golden hour and easy layers.", pieces: ["T-shirt", "Sweatshirt"], category: "t-shirts" },
  { image: jackets.src, title: "Outer Layer", mood: "Clean outerwear over everyday basics.", pieces: ["Jacket", "Hoodie"], category: "jackets" },
  { image: joggers.src, title: "Off-Duty", mood: "Built for the commute and the weekend.", pieces: ["Joggers", "Cap"], category: "joggers" },
  { image: hoodies.src, title: "Monochrome", mood: "Black, grey and the green JFI mark.", pieces: ["Hoodie"], category: "hoodies" },
];

/** Campaign shots shown in the Community section next to approved customer posts. */
export const campaignPosts = [hero, look, collection, jackets].map((a, i) => ({
  id: `campaign-${i}`, image_url: a.src, caption: "Wear Your Identity.", handle: "", source: "campaign",
}));
