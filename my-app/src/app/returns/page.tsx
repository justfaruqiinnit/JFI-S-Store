import { pageMetadata } from "@/lib/metadata";
import Returns from "@/views/Returns";

export const metadata = pageMetadata("Returns and refunds — JFI", "JFI's 14-day returns policy and how refunds work.", { path: '/returns' });

export default function Page() {
  return <Returns />;
}
