import { pageMetadata } from "@/lib/metadata";
import Lookbook from "@/views/Lookbook";

export const metadata = pageMetadata("Lookbook — JFI", "Outfit inspiration from JUSTFARUQINNIT: how real people wear JFI streetwear.", { path: '/lookbook' });

export default function Page() {
  return <Lookbook />;
}
