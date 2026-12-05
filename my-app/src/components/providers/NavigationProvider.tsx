"use client";

// Owns the slim top loading bar. Link components report Next.js's real pending state;
// programmatic navigations clear when the pathname or query string actually changes.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";

type NavigationValue = {
  pending: boolean;
  setLinkPending: (id: string, pending: boolean) => void;
  beginManual: () => void;
};

const NavigationContext = createContext<NavigationValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [pendingLinks, setPendingLinks] = useState<Set<string>>(new Set());
  const [manual, setManual] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => setManual(false), [pathname, searchParams]);

  const setLinkPending = useCallback((id: string, pending: boolean) => {
    setPendingLinks((current) => {
      const next = new Set(current);
      if (pending) next.add(id); else next.delete(id);
      return next;
    });
  }, []);
  const beginManual = useCallback(() => setManual(true), []);
  const value = useMemo(() => ({ pending: manual || pendingLinks.size > 0, setLinkPending, beginManual }), [manual, pendingLinks, setLinkPending, beginManual]);

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigationState() {
  const value = useContext(NavigationContext);
  if (!value) throw new Error("useNavigationState must be used inside NavigationProvider");
  return value;
}
