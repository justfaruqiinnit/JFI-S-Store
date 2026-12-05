import { pageMetadata } from "@/lib/metadata";
import AdminOrders from "@/views/AdminOrders";

export const metadata = pageMetadata("Admin orders — JFI", "Manage JFI orders.", { path: '/admin/orders', noindex: true });

export default function Page() {
  return <AdminOrders />;
}
