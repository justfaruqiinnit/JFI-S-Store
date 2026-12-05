"use client";

/**
 * COMMUNITY PAGE (/community). Shows approved customer photos plus JFI campaign shots.
 * Signed-in customers can share a photo: it uploads to the private community-images bucket
 * (their own folder) and stays hidden until an admin approves it in /admin/community.
 */
import { Link } from "@/components/site/Link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "@/hooks/use-session";
import { communityQuery } from "@/lib/community";
import { campaignPosts } from "@/lib/lookbook";
import { CommunityGrid } from "@/components/site/CommunityGrid";


export default function Community() {
  const posts = useQuery(communityQuery(40)).data ?? [];
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">#WearYourIdentity</p>
      <h1 className="mt-3 text-5xl font-black tracking-tight md:text-6xl">The JFI Community.</h1>
      <p className="mt-4 max-w-lg text-muted-foreground">Real people, real fits. Share yours and it could be featured here.</p>
      <div className="mt-10"><CommunityGrid posts={[...posts, ...campaignPosts]} /></div>
      <ShareForm />
    </div>
  );
}

function ShareForm() {
  const user = useSessionUser();
  const qc = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [handle, setHandle] = useState("");
  const share = useMutation({
    mutationFn: async () => {
      if (!user || !file) throw new Error("Choose a photo first.");
      const path = `${user.id}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "")}`;
      const up = await supabase.storage.from("community-images").upload(path, file, { contentType: file.type });
      if (up.error) throw up.error;
      const signed = await supabase.storage.from("community-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (signed.error) throw signed.error;
      const { error } = await supabase.from("community_posts").insert({
        user_id: user.id, image_url: signed.data.signedUrl, caption: caption.slice(0, 200), handle: handle.slice(0, 40),
      });
      if (error) throw error;
    },
    onSuccess: () => { setFile(null); setCaption(""); setHandle(""); void qc.invalidateQueries({ queryKey: ["community"] }); },
  });

  return (
    <section className="mx-auto mt-20 max-w-xl rounded-md bg-card p-8">
      <h2 className="text-2xl font-extrabold tracking-tight">Share your fit</h2>
      {!user ? (
        <p className="mt-3 text-sm text-muted-foreground"><Link to="/auth" className="font-semibold text-brand">Sign in</Link> to share a photo of you in JFI.</p>
      ) : share.isSuccess ? (
        <p className="mt-3 text-sm font-semibold text-brand">Thanks! Your photo will appear once our team approves it.</p>
      ) : (
        <form className="mt-5 space-y-3" onSubmit={(e) => { e.preventDefault(); share.mutate(); }}>
          <input type="file" accept="image/*" required aria-label="Photo" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="block w-full text-sm" />
          <input value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="Instagram handle (optional)" aria-label="Instagram handle" className="h-11 w-full rounded-full border bg-background px-5 text-sm" />
          <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption (optional)" aria-label="Caption" maxLength={200} className="h-11 w-full rounded-full border bg-background px-5 text-sm" />
          {share.error && <p className="text-sm text-destructive">{(share.error as Error).message}</p>}
          <button disabled={share.isPending} className="h-11 rounded-full bg-ink px-7 text-sm font-bold text-ink-foreground hover:bg-brand disabled:opacity-60">{share.isPending ? "Uploading…" : "Submit for approval"}</button>
          <p className="text-xs text-muted-foreground">By sharing, you allow JFI to show this photo on the site.</p>
        </form>
      )}
    </section>
  );
}
