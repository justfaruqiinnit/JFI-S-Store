import "server-only";

// Server-only admin client. It bypasses row-level security, so use it only after
// authenticating a route request, and never import it into a Client Component.
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { createSupabaseFetch } from "./fetch";

const url = process.env["SUPABASE_URL"] ?? process.env["NEXT_PUBLIC_SUPABASE_URL"];
const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];

let client: ReturnType<typeof createClient<Database>> | undefined;
export const supabaseAdmin = new Proxy({} as ReturnType<typeof createClient<Database>>, {
  get(_, property, receiver) {
    if (!url || !key) throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on the server");
    if (!client) client = createClient<Database>(url, key, {
      global: { fetch: createSupabaseFetch(key) },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    return Reflect.get(client, property, receiver);
  },
});
