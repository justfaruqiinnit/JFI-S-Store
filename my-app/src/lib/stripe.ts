/**
 * Browser-side Stripe loader. Reads the public token and works out test (sandbox) vs live mode.
 */
import { loadStripe, type Stripe } from "@stripe/stripe-js";

type StripeEnv = "sandbox" | "live";
const clientToken = process.env.NEXT_PUBLIC_PAYMENTS_CLIENT_TOKEN;

function paymentsEnvironment(): StripeEnv {
  if (clientToken?.startsWith("pk_test_")) return "sandbox";
  if (clientToken?.startsWith("pk_live_")) return "live";
  throw new Error("Payments are not configured for this build. Complete go-live in your workspace project to enable checkout.");
}

let stripePromise: Promise<Stripe | null> | null = null;
export function getStripe(): Promise<Stripe | null> {
  if (!stripePromise) { paymentsEnvironment(); stripePromise = loadStripe(clientToken as string); }
  return stripePromise;
}
export function getStripeEnvironment(): StripeEnv { return paymentsEnvironment(); }
