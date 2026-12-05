"use client";

/**
 * CHECKOUT PAGE. Mounts Stripe's embedded card form using createBagCheckout().
 */
import { Link } from "@/components/site/Link";
import { useEffect, useMemo, useState } from "react";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createBagCheckout } from "@/lib/checkout-api";
import { useCart } from "@/lib/cart";


export default function Checkout() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const paymentsBlocked = (() => {
    try { getStripeEnvironment(); return null; }
    catch (cause) { return cause instanceof Error ? cause.message : "Card payments aren't available yet."; }
  })();
  useEffect(() => { void Promise.resolve(useCart.persist.rehydrate()).then(() => setReady(true)); }, []);
  const options = useMemo(() => ({
    fetchClientSecret: async () => {
      const lines = useCart.getState().lines;
      try {
        const r = await createBagCheckout({ lines, environment: getStripeEnvironment(), origin: window.location.origin });
        return r.clientSecret;
      } catch (cause) {
        const message = cause instanceof Error ? cause.message : "Couldn't start checkout.";
        setError(message);
        throw cause;
      }
    },
  }), []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8">
      <h1 className="text-4xl font-black tracking-tight">Checkout</h1>
      {!ready ? <p className="mt-6 text-sm text-muted-foreground">Loading…</p>
        : !useCart.getState().lines.length ? (
          <div className="py-16 text-center"><p className="font-semibold">Your bag is empty.</p><Link to="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 text-sm font-bold text-ink-foreground">Start shopping</Link></div>
        ) : (error ?? paymentsBlocked) ? (
          <div className="mt-8 rounded-md bg-card p-8 text-center"><p className="font-semibold">{error ?? paymentsBlocked}</p><Link to="/cart" className="mt-4 inline-block text-sm font-semibold text-brand">Back to your bag</Link></div>
        ) : (
          <div id="checkout" className="mt-8 overflow-hidden rounded-md bg-white">
            <EmbeddedCheckoutProvider stripe={getStripe()} options={options}><EmbeddedCheckout /></EmbeddedCheckoutProvider>
          </div>
        )}
    </div>
  );
}
