"use client";

// Browser-to-server checkout calls. The bearer token authenticates the customer;
// prices and totals are always recalculated by the API route from database rows.
import { supabase } from "@/integrations/supabase/client";
import type { CartLine } from "./cart";

async function post<T>(url: string, body: unknown): Promise<T> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Please sign in again.");
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  const result = await response.json() as T & { error?: string };
  if (!response.ok) throw new Error(result.error ?? "Something went wrong. Please try again.");
  return result;
}

export function createBagCheckout(input: { lines: CartLine[]; environment: "sandbox" | "live"; origin: string }) {
  return post<{ clientSecret: string; orderNumber: string }>("/api/checkout", input);
}

export function getCheckoutOrder(input: { sessionId: string }) {
  return post<import("@/integrations/supabase/types").Tables<"orders"> | null>("/api/checkout/order", input);
}
