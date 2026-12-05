export type SearchInput = Record<string, unknown> | ((previous: Record<string, string>) => Record<string, unknown>);

/** Converts the shop's existing `to`, `params` and `search` values into a Next.js href. */
export function buildHref(
  to: string,
  params: Record<string, string> | undefined,
  search: SearchInput | undefined,
  currentPath: string,
  currentSearch: Record<string, string>,
): string {
  let path = to === "." ? currentPath : to;
  if (params) {
    for (const [key, value] of Object.entries(params)) path = path.replace(`$${key}`, encodeURIComponent(value));
  }
  if (!search) return path;
  const previous = { ...currentSearch };
  const values = typeof search === "function" ? search(previous) : search;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value == null || value === "") continue;
    query.set(key, String(value));
  }
  const text = query.toString();
  return text ? `${path}?${text}` : path;
}

export function currentSearchRecord(search: { forEach: (callback: (value: string, key: string) => void) => void }) {
  const result: Record<string, string> = {};
  search.forEach((value, key) => { result[key] = value; });
  return result;
}
