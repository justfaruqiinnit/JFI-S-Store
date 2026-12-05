import { pageMetadata } from "@/lib/metadata";
import Checkout from "@/views/Checkout";

export const metadata = pageMetadata("Checkout — JFI", "Secure JFI card checkout.", { path: '/checkout', noindex: true });

export default function Page() {
  return <Checkout />;
}
