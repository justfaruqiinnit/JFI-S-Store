// New Supabase publishable/secret keys are opaque strings, not JWT bearer tokens.
// Keep them in the apikey header and never send the key itself as Authorization.
export function createSupabaseFetch(supabaseKey: string): typeof fetch {
  return (input, init) => {
    const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined);
    if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    if ((supabaseKey.startsWith("sb_publishable_") || supabaseKey.startsWith("sb_secret_")) && headers.get("Authorization") === `Bearer ${supabaseKey}`) {
      headers.delete("Authorization");
    }
    headers.set("apikey", supabaseKey);
    return fetch(input, { ...init, headers });
  };
}
