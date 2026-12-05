import { pageMetadata } from "@/lib/metadata";
import Cookies from "@/views/Cookies";

export const metadata = pageMetadata("Cookie policy — JFI", "The cookies and browser storage the JFI website uses.", { path: '/cookies' });

export default function Page() {
  return <Cookies />;
}
