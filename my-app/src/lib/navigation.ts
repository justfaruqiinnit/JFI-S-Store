"use client";

// Use this for button/form navigation. Plain links should use components/site/Link.tsx.
import { useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { buildHref, currentSearchRecord, type SearchInput } from "@/lib/href";
import { useNavigationState } from "@/components/providers/NavigationProvider";

export function useAppNavigate() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { beginManual } = useNavigationState();

  return useCallback((options: { to: string; search?: SearchInput; replace?: boolean }) => {
    const href = buildHref(options.to, undefined, options.search, pathname, currentSearchRecord(searchParams));
    beginManual();
    if (options.replace) router.replace(href); else router.push(href);
  }, [router, pathname, searchParams, beginManual]);
}
