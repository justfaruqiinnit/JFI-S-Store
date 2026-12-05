import { pageMetadata } from "@/lib/metadata";
import Contact from "@/views/Contact";

export const metadata = pageMetadata("Contact JFI", "Get in touch with the JUSTFARUQINNIT team.", { path: '/contact' });

export default function Page() {
  return <Contact />;
}
