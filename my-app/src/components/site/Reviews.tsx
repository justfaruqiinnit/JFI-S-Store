/**
 * PRODUCT REVIEWS. Average rating, review list and a form for signed-in customers
 * (one review per customer per product; saving again updates it). Data: product_reviews table.
 */
"use client";

import { Link } from "./Link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "@/hooks/use-session";
import { averageRating } from "@/lib/reviews";

export function Stars({ value, size = "size-4" }: { value: number; size?: string }) {
  return (
    <span className="inline-flex" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`${size} ${n <= Math.round(value) ? "fill-brand text-brand" : "text-muted-foreground/40"}`} />)}
    </span>
  );
}

export function Reviews({ slug }: { slug: string }) {
  const user = useSessionUser();
  const qc = useQueryClient();
  const reviews = useQuery({
    queryKey: ["reviews", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("product_reviews").select("id, user_id, rating, title, body, author_name, created_at").eq("product_slug", slug).order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const list = reviews.data ?? [];
  const mine = user ? list.find((r) => r.user_id === user.id) : undefined;
  const [rating, setRating] = useState(0);
  const save = useMutation({
    mutationFn: async (v: { title: string; body: string; author_name: string }) => {
      if (!user) throw new Error("Sign in first");
      const stars = rating || mine?.rating || 0;
      if (stars < 1) throw new Error("Choose a star rating.");
      const { error } = await supabase.from("product_reviews").upsert({ product_slug: slug, user_id: user.id, rating: stars, ...v }, { onConflict: "product_slug,user_id" });
      if (error) throw error;
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["reviews", slug] }),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("product_reviews").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { setRating(0); void qc.invalidateQueries({ queryKey: ["reviews", slug] }); },
  });
  const avg = averageRating(list.map((r) => r.rating));
  const field = "w-full rounded-md border bg-background px-4 py-3 text-sm";

  return (
    <section id="reviews" className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Reviews</h2>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            {list.length ? <><Stars value={avg} /> <span className="font-semibold text-foreground">{avg.toFixed(1)}</span> · {list.length} review{list.length === 1 ? "" : "s"}</> : "No reviews yet — be the first."}
          </p>
        </div>
      </div>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_360px]">
        <ul className="divide-y">
          {list.map((r) => (
            <li key={r.id} className="py-5">
              <div className="flex items-center justify-between gap-3"><Stars value={r.rating} /><span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString("en-GB")}</span></div>
              {r.title && <p className="mt-2 font-bold">{r.title}</p>}
              {r.body && <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{r.body}</p>}
              <p className="mt-2 text-xs font-semibold">{r.author_name || "JFI customer"}</p>
              {user?.id === r.user_id && <button onClick={() => del.mutate(r.id)} className="mt-2 text-xs font-semibold text-destructive">Delete my review</button>}
            </li>
          ))}
        </ul>
        <div className="h-fit rounded-md bg-card p-6">
          <h3 className="font-extrabold">{mine ? "Edit your review" : "Write a review"}</h3>
          {!user ? (
            <p className="mt-3 text-sm text-muted-foreground"><Link to="/auth" className="font-semibold text-brand">Sign in</Link> to leave a rating and review.</p>
          ) : (
            <form key={mine?.id ?? "new"} className="mt-4 space-y-3" onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              save.mutate({ title: String(f.get("title") ?? "").slice(0, 120), body: String(f.get("body") ?? "").slice(0, 2000), author_name: String(f.get("author_name") ?? "").slice(0, 60) });
            }}>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={(rating || mine?.rating || 0) === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)}>
                    <Star className={`size-7 transition ${n <= (rating || mine?.rating || 0) ? "fill-brand text-brand" : "text-muted-foreground/40"}`} />
                  </button>
                ))}
              </div>
              <input name="author_name" defaultValue={mine?.author_name ?? ""} placeholder="Display name" aria-label="Display name" maxLength={60} className={field} />
              <input name="title" defaultValue={mine?.title ?? ""} placeholder="Headline" aria-label="Headline" maxLength={120} className={field} />
              <textarea name="body" defaultValue={mine?.body ?? ""} placeholder="How's the fit, feel and quality?" aria-label="Review" rows={4} maxLength={2000} className={field} />
              {save.error && <p className="text-sm text-destructive">{(save.error as Error).message}</p>}
              {save.isSuccess && <p className="text-sm font-semibold text-brand">Thanks for your review!</p>}
              <button disabled={save.isPending} className="h-11 w-full rounded-full bg-ink text-sm font-bold text-ink-foreground hover:bg-brand disabled:opacity-60">{save.isPending ? "Saving…" : mine ? "Update review" : "Post review"}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
