import { pageMetadata } from "@/lib/metadata";
import CheckoutReturn from "@/views/CheckoutReturn";

export const metadata = pageMetadata("Order confirmed — JFI", "Your JFI order confirmation.", { path: '/checkout/return', noindex: true });

export default function Page() {
  return <CheckoutReturn />;
}
