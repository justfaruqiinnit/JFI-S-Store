"use client";

import { useAppNavigate as useNavigate } from "@/lib/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";


export default function Reset() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-4xl font-black tracking-tight">Set a new password</h1>
      <form className="mt-8 space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        const password = String(new FormData(e.currentTarget).get("password") ?? "");
        setBusy(true);
        const { error } = await supabase.auth.updateUser({ password });
        setBusy(false);
        if (error) { toast.error(error.message); return; }
        toast.success("Password updated");
        void navigate({ to: "/account" });
      }}>
        <input name="password" type="password" required minLength={8} aria-label="New password" placeholder="New password"
          className="h-12 w-full rounded-md border bg-card px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
        <button disabled={busy} className="h-12 w-full rounded-full bg-ink text-sm font-bold text-ink-foreground hover:bg-brand">Update password</button>
      </form>
    </div>
  );
}
