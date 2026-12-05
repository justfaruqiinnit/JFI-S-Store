// Browser Supabase client: sign-in sessions persist in this browser's local storage.
// Put only the URL and publishable key in NEXT_PUBLIC_* variables; service keys belong server-side.
// Without those variables the shop still runs on the local catalogue, and auth calls explain what is missing.
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { createSupabaseFetch } from "./fetch";

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

function makeClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local");
  return createClient<Database>(url, key, {
    global: { fetch: createSupabaseFetch(key) },
    auth: { persistSession: true, autoRefreshToken: true },
  });
}

type Client = ReturnType<typeof makeClient>;

function queryResult(data: unknown, error: Error | null = null) {
  const payload = { data, error };
  const promise = Promise.resolve(payload);
  const call = () => builder;
  const builder: typeof call = new Proxy(call, {
    get(_target, property) {
      if (property === "then") return promise.then.bind(promise);
      if (property === "catch") return promise.catch.bind(promise);
      if (property === "finally") return promise.finally.bind(promise);
      return () => builder;
    },
    apply: () => builder,
  });
  return builder;
}

const missingAuth = () => Promise.resolve({
  data: { user: null, session: null },
  error: new Error("Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local to sign in."),
});

function offlineClient(): Client {
  const auth = {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    signOut: async () => ({ error: null }),
  };
  return {
    auth: new Proxy(auth, {
      get(target, property) {
        if (property in target) return target[property as keyof typeof target];
        return missingAuth;
      },
    }),
    from: () => ({
      select: () => queryResult([]),
      insert: () => queryResult(null, new Error("Sign-in needs Supabase keys in .env.local.")),
      update: () => queryResult(null, new Error("Sign-in needs Supabase keys in .env.local.")),
      delete: () => queryResult(null, new Error("Sign-in needs Supabase keys in .env.local.")),
      upsert: () => queryResult(null, new Error("Sign-in needs Supabase keys in .env.local.")),
    }),
    rpc: () => queryResult([]),
  } as unknown as Client;
}

let client: Client | undefined;
export const supabase = new Proxy({} as Client, {
  get(_, property, receiver) {
    if (!client) client = isSupabaseConfigured() ? makeClient() : offlineClient();
    return Reflect.get(client, property, receiver);
  },
});
