"use client";

// Client-side equivalent of the old protected-route gate. Supabase keeps its session
// in browser storage, so the server cannot decide this during the first HTML render.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const RequiredUserContext = createContext<User | null>(null);

export function AuthGate({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      if (!data.user) router.replace("/auth"); else setUser(data.user);
    });
    return () => { active = false; };
  }, [router]);
  if (!user) return <div className="mx-auto max-w-3xl px-4 py-16 text-sm text-muted-foreground">Checking your sign-in…</div>;
  return <RequiredUserContext.Provider value={user}>{children}</RequiredUserContext.Provider>;
}

export function useRequiredUser() {
  const user = useContext(RequiredUserContext);
  if (!user) throw new Error("useRequiredUser must be used inside AuthGate");
  return user;
}
