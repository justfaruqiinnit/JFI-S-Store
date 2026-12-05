"use client";

// A small JFI link adapter. Pages keep their familiar `to`, `params` and `search`
// values, while NextLink supplies App Router navigation, prefetching and history.
import NextLink, { useLinkStatus } from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { forwardRef, useEffect, useId, type ComponentProps, type ReactNode } from "react";
import { buildHref, currentSearchRecord, type SearchInput } from "@/lib/href";
import { useNavigationState } from "@/components/providers/NavigationProvider";

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & {
  to?: string;
  href?: string;
  params?: Record<string, string>;
  search?: SearchInput;
  activeOptions?: { exact?: boolean; includeSearch?: boolean };
  children: ReactNode;
};

function PendingReporter({ id }: { id: string }) {
  const { pending } = useLinkStatus();
  const { setLinkPending } = useNavigationState();
  useEffect(() => {
    setLinkPending(id, pending);
    return () => setLinkPending(id, false);
  }, [id, pending, setLinkPending]);
  return null;
}

export const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { to, href, params, search, activeOptions, children, ...props }, ref,
) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const id = useId();
  const current = currentSearchRecord(searchParams);
  const target = href ?? buildHref(to ?? "/", params, search, pathname, current);
  const [targetPath, targetQuery = ""] = target.split("?");
  const pathMatches = activeOptions?.exact ? pathname === targetPath : pathname === targetPath || pathname.startsWith(`${targetPath}/`);
  const queryMatches = !activeOptions?.includeSearch || searchParams.toString() === (targetQuery ?? "");
  const active = activeOptions ? pathMatches && queryMatches : false;

  return (
    <NextLink ref={ref} href={target} data-status={active ? "active" : undefined} aria-current={active ? "page" : undefined} {...props}>
      {children}
      <PendingReporter id={id} />
    </NextLink>
  );
});
