import { pageMetadata } from "@/lib/metadata";
import About from "@/views/About";

export const metadata = pageMetadata("About JFI — Wear Your Identity", "The story and values behind JUSTFARUQINNIT.", { path: '/about' });

export default function Page() {
  return <About />;
}
