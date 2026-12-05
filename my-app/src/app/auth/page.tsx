import { pageMetadata } from "@/lib/metadata";
import Auth from "@/views/Auth";

export const metadata = pageMetadata("Sign in — JFI", "Sign in or create your JFI account.", { path: '/auth', noindex: true });

export default function Page() {
  return <Auth />;
}
