import { pageMetadata } from "@/lib/metadata";
import Cart from "@/views/Cart";

export const metadata = pageMetadata("Your bag — JFI", "Review the items in your JFI bag.", { path: '/cart' });

export default function Page() {
  return <Cart />;
}
