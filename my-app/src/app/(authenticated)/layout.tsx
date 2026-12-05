// This route group protects account, wishlist, checkout and admin without changing URLs.
import type { ReactNode } from "react";
import { AuthGate } from "@/components/providers/AuthGate";

export default function AuthenticatedLayout({ children }: { children: ReactNode }) {
  return <AuthGate>{children}</AuthGate>;
}
