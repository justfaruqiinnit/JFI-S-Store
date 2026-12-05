import { pageMetadata } from "@/lib/metadata";
import AdminMessages from "@/views/AdminMessages";

export const metadata = pageMetadata("Admin messages — JFI", "Manage JFI customer messages.", { path: '/admin/messages', noindex: true });

export default function Page() {
  return <AdminMessages />;
}
