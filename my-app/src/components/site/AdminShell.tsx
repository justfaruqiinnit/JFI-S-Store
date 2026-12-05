"use client";

// Admin navigation plus a role check. Database policies remain the real security
// boundary even if someone tampers with this browser-side gate.
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/integrations/supabase/client";
import { useRequiredUser } from "@/components/providers/AuthGate";
import { Link } from "./Link";

export function AdminShell({ children }: { children: ReactNode }) {
  const user = useRequiredUser();
  const [allowed, setAllowed] = useState(false);
  const router = useRouter();
  useEffect(() => {
    let active = true;
    void supabase.rpc("has_role", { _user_id: user.id, _role: "admin" }).then(({ data }) => {
      if (!active) return;
      if (data === true) setAllowed(true); else router.replace("/account");
    });
    return () => { active = false; };
  }, [user.id, router]);

  const tab = "rounded-full px-4 py-2 text-sm font-semibold data-[status=active]:bg-ink data-[status=active]:text-ink-foreground";
  if (!allowed) return <p className="px-4 py-16 text-sm text-muted-foreground">Checking admin access…</p>;
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Admin</p><h1 className="mt-1 text-3xl font-black tracking-tight">JFI dashboard</h1></div>
        <nav className="flex flex-wrap gap-2 rounded-full bg-card p-1">
          <Link to="/admin" activeOptions={{ exact: true }} className={tab}>Products</Link>
          <Link to="/admin/orders" className={tab}>Orders</Link>
          <Link to="/admin/messages" className={tab}>Messages</Link>
          <Link to="/admin/community" className={tab}>Community</Link>
        </nav>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}
