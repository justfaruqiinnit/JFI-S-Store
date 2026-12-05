import { pageMetadata } from "@/lib/metadata";
import Faq from "@/views/Faq";

export const metadata = pageMetadata("FAQ — JFI", "Answers to common questions about JFI orders, sizing, delivery and returns.", { path: '/faq' });

export default function Page() {
  return <Faq />;
}
