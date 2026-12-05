import { pageMetadata } from "@/lib/metadata";
import AdminProducts from "@/views/AdminProducts";

export const metadata = pageMetadata("Admin products — JFI", "Manage JFI products.", { path: '/admin', noindex: true });

export default function Page() {
  return <AdminProducts />;
}
