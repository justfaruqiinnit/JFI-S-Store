/** Grid of approved community posts. Campaign shots get a "JFI campaign" tag; customer posts show their handle. */
import type { CommunityPost } from "@/lib/community";

export function CommunityGrid({ posts }: { posts: CommunityPost[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {posts.map((p, i) => (
        <figure key={p.id} className="group relative aspect-square overflow-hidden rounded-md bg-muted animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
          <img src={p.image_url} alt={p.caption || "JFI community photo"} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-3 pt-10 text-xs text-ink-foreground">
            <span className="font-bold">{p.source === "campaign" ? "JFI campaign" : p.handle ? `@${p.handle.replace(/^@/, "")}` : "JFI community"}</span>
            {p.caption && <span className="mt-0.5 line-clamp-2 block opacity-85">{p.caption}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
