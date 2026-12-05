import type { ReactNode } from "react";

export type Section = { heading: string; body: ReactNode };

export function InfoPage({ eyebrow, title, intro, sections, updated }: { eyebrow: string; title: string; intro?: string; sections: Section[]; updated?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">{title}</h1>
      {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
      {updated && <p className="mt-2 text-xs text-muted-foreground">Last updated {updated}</p>}
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-lg font-extrabold">{s.heading}</h2>
            <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground [&_a]:font-semibold [&_a]:text-brand [&_li]:ml-5 [&_li]:list-disc">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}

export const pageHead = (title: string, description: string, path: string) => ({
  meta: [
    { title: `${title} — JFI` }, { name: "description", content: description },
    { property: "og:title", content: `${title} — JFI` }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { property: "og:url", content: path }, { name: "twitter:card", content: "summary" },
  ],
  links: [{ rel: "canonical", href: path }],
});
