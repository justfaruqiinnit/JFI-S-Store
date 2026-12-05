import { pageMetadata } from "@/lib/metadata";
import Wishlist from "@/views/Wishlist";

export const metadata = pageMetadata("My wishlist — JFI", "Items you've saved at JFI.", { path: '/wishlist', noindex: true });

export default function Page() {
  return <Wishlist />;
}
