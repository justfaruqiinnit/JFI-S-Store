// Next.js only inlines public environment variables when client code uses dot access.
// Declaring these optional names also keeps the project's strict index-signature check happy.
declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_SUPABASE_URL?: string;
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
    NEXT_PUBLIC_PAYMENTS_CLIENT_TOKEN?: string;
    NEXT_PUBLIC_SITE_URL?: string;
  }
}
