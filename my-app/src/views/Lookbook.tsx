/** LOOKBOOK PAGE (/lookbook). Editorial outfit inspiration from src/lib/lookbook.ts; each look links to its shop category. */
import { Link } from "@/components/site/Link";
import { ArrowRight } from "lucide-react";
import { looks } from "@/lib/lookbook";


export default function Lookbook() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Lookbook</p>
      <h1 className="mt-3 max-w-2xl text-5xl font-black leading-[0.95] tracking-tight md:text-6xl">How real people wear JFI.</h1>
      <p className="mt-5 max-w-lg text-muted-foreground">Outfits, moods and moments. Find a look you like and shop the pieces.</p>
      <div className="mt-14 space-y-20">
        {looks.map((l, i) => (
          <article key={l.title} className={`grid items-center gap-8 md:grid-cols-2 animate-rise ${i % 2 ? "md:[&>img]:order-2" : ""}`}>
            <img src={l.image} alt={`${l.title} — JFI lookbook outfit`} loading={i ? "lazy" : "eager"} className="aspect-[4/5] w-full rounded-md object-cover" />
            <div>
              <p className="text-sm font-black text-brand">Look {String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-4xl font-black tracking-tight">{l.title}</h2>
              <p className="mt-4 max-w-md text-muted-foreground">{l.mood}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {l.pieces.map((p) => <li key={p} className="rounded-full border px-4 py-1.5 text-xs font-semibold">{p}</li>)}
              </ul>
              <Link to="/shop" search={{ category: l.category }} className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-ink-foreground hover:bg-brand">Shop the look <ArrowRight className="size-4" /></Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
