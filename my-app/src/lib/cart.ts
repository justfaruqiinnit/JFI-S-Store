/**
 * THE BAG. A small store (zustand) saved in the browser so the bag survives a refresh.
 * It rehydrates in Header.tsx after the page loads to avoid server/browser mismatches.
 * Each line = product slug + size + colour + quantity. Prices are never trusted from here; checkout re-prices.
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { slug: string; size: string; colour: string; qty: number };

type CartState = {
  lines: CartLine[];
  add: (line: CartLine) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
};

export const sameLine = (a: CartLine, b: Omit<CartLine, "qty">) =>
  a.slug === b.slug && a.size === b.size && a.colour === b.colour;

export const addLine = (lines: CartLine[], line: CartLine): CartLine[] => {
  const idx = lines.findIndex((l) => sameLine(l, line));
  if (idx === -1) return [...lines, line];
  return lines.map((l, i) => (i === idx ? { ...l, qty: Math.min(10, l.qty + line.qty) } : l));
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (line) => set((s) => ({ lines: addLine(s.lines, line) })),
      setQty: (i, qty) =>
        set((s) => ({ lines: s.lines.map((l, j) => (j === i ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)) })),
      remove: (i) => set((s) => ({ lines: s.lines.filter((_, j) => j !== i) })),
    }),
    { name: "jfi-bag", skipHydration: true },
  ),
);
