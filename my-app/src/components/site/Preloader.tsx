"use client";

import { useEffect, useState } from "react";
import { useNavigationState } from "@/components/providers/NavigationProvider";

export function Preloader() {
  const [splash, setSplash] = useState(true);
  const [fade, setFade] = useState(false);
  const { pending } = useNavigationState();

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFade(true), 700);
    const removeTimer = setTimeout(() => setSplash(false), 1100);
    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, []);

  return (
    <>
      <div aria-hidden className={`fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand transition-all duration-500 ${pending ? "scale-x-75 opacity-100" : "scale-x-100 opacity-0"}`} />
      {splash && (
        <div data-testid="preloader" aria-hidden className={`fixed inset-0 z-[70] grid place-items-center bg-ink transition-opacity duration-400 ${fade ? "opacity-0" : "opacity-100"}`}>
          <div className="text-center">
            <p className="animate-pulse text-5xl font-black tracking-tighter text-ink-foreground">JFI<span className="text-brand">.</span></p>
            <div className="mx-auto mt-4 h-0.5 w-24 overflow-hidden rounded bg-ink-foreground/20"><div className="h-full w-1/2 animate-[jfi-load_0.9s_ease-in-out_infinite] bg-brand" /></div>
          </div>
        </div>
      )}
    </>
  );
}
