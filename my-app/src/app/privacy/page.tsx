import { pageMetadata } from "@/lib/metadata";
import Privacy from "@/views/Privacy";

export const metadata = pageMetadata("Privacy policy — JFI", "How JFI collects, uses and protects your personal information.", { path: '/privacy' });

export default function Page() {
  return <Privacy />;
}
