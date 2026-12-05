import { pageMetadata } from "@/lib/metadata";
import Delivery from "@/views/Delivery";

export const metadata = pageMetadata("Delivery information — JFI", "How and where JFI delivers in the UK.", { path: '/delivery' });

export default function Page() {
  return <Delivery />;
}
