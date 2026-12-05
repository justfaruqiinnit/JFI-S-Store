import { pageMetadata } from "@/lib/metadata";
import AdminCommunity from "@/views/AdminCommunity";

export const metadata = pageMetadata("Admin community — JFI", "Moderate JFI community posts.", { path: '/admin/community', noindex: true });

export default function Page() {
  return <AdminCommunity />;
}
