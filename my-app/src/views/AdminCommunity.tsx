"use client";

/**
 * ADMIN COMMUNITY (/admin/community). Approve or hide customer photos, delete posts,
 * and add JFI campaign / social media images (added already approved).
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "@/hooks/use-session";

const allQuery = {
  queryKey: ["community", "admin"],
  queryFn: async () => {
    const { data, error } = await supabase.from("community_posts").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },
};

export default function AdminCommunity() {
  const qc = useQueryClient();
  const user = useSessionUser();
  const posts = useQuery(allQuery).data ?? [];
  const refresh = () => qc.invalidateQueries({ queryKey: ["community"] });
  const setApproved = useMutation({
    mutationFn: async (v: { id: string; approved: boolean }) => {
      const { error } = await supabase.from("community_posts").update({ approved: v.approved }).eq("id", v.id);
      if (error) throw error;
    }, onSuccess: refresh,
  });
  const remove = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("community_posts").delete().eq("id", id); if (error) throw error; },
    onSuccess: refresh,
  });
  const [caption, setCaption] = useState("");
  const add = useMutation({
    mutationFn: async (file: File) => {
      if (!user) throw new Error("Not signed in");
      const path = `${user.id}/campaign-${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "")}`;
      const up = await supabase.storage.from("community-images").upload(path, file, { contentType: file.type });
      if (up.error) throw up.error;
      const signed = await supabase.storage.from("community-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (signed.error) throw signed.error;
      const { error } = await supabase.from("community_posts").insert({ user_id: user.id, image_url: signed.data.signedUrl, caption, source: "campaign", approved: true });
      if (error) throw error;
    },
    onSuccess: () => { setCaption(""); void refresh(); },
  });
  const pending = posts.filter((p) => !p.approved).length;

  return (
    <div className="space-y-8">
      <div className="rounded-md bg-card p-6">
        <h2 className="font-bold">Add a campaign or social image</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption" aria-label="Campaign caption" className="h-10 min-w-0 flex-1 rounded-full border bg-background px-4 text-sm" />
          <label className="cursor-pointer rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ink-foreground hover:bg-brand">
            {add.isPending ? "Uploading…" : "Upload photo"}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) add.mutate(f); e.target.value = ""; }} />
          </label>
        </div>
        {add.error && <p className="mt-2 text-sm text-destructive">{(add.error as Error).message}</p>}
      </div>
      <p className="text-sm text-muted-foreground">{posts.length} posts · {pending} waiting for approval</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {posts.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-md bg-card">
            <img src={p.image_url} alt={p.caption || "Community post"} loading="lazy" className="aspect-square w-full object-cover" />
            <div className="space-y-2 p-3 text-xs">
              <p className="font-bold">{p.source === "campaign" ? "Campaign" : p.handle ? `@${p.handle.replace(/^@/, "")}` : "Customer"} · <span className={p.approved ? "text-brand" : "text-destructive"}>{p.approved ? "Live" : "Pending"}</span></p>
              {p.caption && <p className="line-clamp-2 text-muted-foreground">{p.caption}</p>}
              <div className="flex gap-2">
                <button onClick={() => setApproved.mutate({ id: p.id, approved: !p.approved })} className="rounded-full bg-ink px-3 py-1.5 font-bold text-ink-foreground hover:bg-brand">{p.approved ? "Hide" : "Approve"}</button>
                <button onClick={() => { if (confirm("Delete this post?")) remove.mutate(p.id); }} className="rounded-full border px-3 py-1.5 font-bold">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
