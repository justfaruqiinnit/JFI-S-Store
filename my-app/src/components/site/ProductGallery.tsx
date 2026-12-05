"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/lib/catalog";

export function ProductGallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [i, setI] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const key = images.map((g) => g.url).join("|");
  useEffect(() => setI(0), [key]);
  const idx = Math.min(i, images.length - 1);
  const cur = images[idx]!;
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => setLoaded(!!imgRef.current?.complete), [cur.url]);
  const go = (d: number) => setI((n) => (n + d + images.length) % images.length);

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto md:flex-col" role="tablist" aria-label="Photo angles">
          {images.map((g, n) => (
            <button key={g.url + n} role="tab" aria-selected={n === idx} aria-label={`View ${g.angle || "photo"} ${n + 1}`} onClick={() => setI(n)}
              className={`relative size-16 shrink-0 overflow-hidden rounded-md border-2 transition-all md:size-20 ${n === idx ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"}`}>
              <img src={g.url} alt="" loading="lazy" className="size-full object-cover" />
              {g.angle && <span className="absolute inset-x-0 bottom-0 bg-ink/70 text-[9px] font-bold uppercase text-ink-foreground">{g.angle}</span>}
            </button>
          ))}
        </div>
      )}
      <div
        className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-md bg-muted"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
        onMouseLeave={() => setZoom(null)}
      >
        {!loaded && <div className="absolute inset-0 animate-pulse bg-linear-to-br from-muted to-secondary" />}
        <img ref={imgRef} key={cur.url} src={cur.url} alt={`${name}${cur.angle ? ` — ${cur.angle}` : ""}`} onLoad={() => setLoaded(true)}
          style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%`, transform: "scale(1.8)" } : undefined}
          className={`size-full object-cover transition-[opacity,transform] duration-300 animate-in fade-in zoom-in-95 ${loaded ? "opacity-100" : "opacity-0"}`} />
        {cur.angle && <span className="absolute left-3 top-3 rounded-sm bg-card/90 px-2 py-1 text-[10px] font-bold uppercase tracking-widest">{cur.angle}</span>}
        {images.length > 1 && (<>
          <button aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-sm hover:bg-card"><ChevronLeft className="size-5" /></button>
          <button aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-sm hover:bg-card"><ChevronRight className="size-5" /></button>
          <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-semibold text-ink-foreground">{idx + 1} / {images.length}</span>
        </>)}
      </div>
    </div>
  );
}
