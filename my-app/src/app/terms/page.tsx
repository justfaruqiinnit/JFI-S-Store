import { pageMetadata } from "@/lib/metadata";
import Terms from "@/views/Terms";

export const metadata = pageMetadata("Terms and conditions — JFI", "The terms that apply when you use the JFI website and buy from us.", { path: '/terms' });

export default function Page() {
  return <Terms />;
}
