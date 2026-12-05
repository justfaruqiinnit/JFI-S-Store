import { pageMetadata } from "@/lib/metadata";
import Account from "@/views/Account";

export const metadata = pageMetadata("My account — JFI", "Your JFI profile and orders.", { path: '/account', noindex: true });

export default function Page() {
  return <Account />;
}
