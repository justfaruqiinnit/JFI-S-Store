import { pageMetadata } from "@/lib/metadata";
import ResetPassword from "@/views/ResetPassword";

export const metadata = pageMetadata("Set a new password — JFI", "Choose a new password for your JFI account.", { path: '/reset-password', noindex: true });

export default function Page() {
  return <ResetPassword />;
}
