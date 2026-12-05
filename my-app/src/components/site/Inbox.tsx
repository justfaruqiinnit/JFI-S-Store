"use client";

/**
 * Contact conversations list. mode="customer" (My account): only the signed-in user's threads.
 * mode="admin" (Admin → Messages): every thread, with customer details and open/closed toggle.
 * Click a thread to open it in MessageThread.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { MessageThread } from "./MessageThread";

export function Inbox({ mode, userId }: { mode: "customer" | "admin"; userId?: string }) {
  const qc = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"open" | "closed" | "all">(mode === "admin" ? "open" : "all");
  const threads = useQuery({
    queryKey: ["contact-threads", mode, userId],
    queryFn: async () => {
      let q = supabase.from("contact_threads").select("id, name, email, subject, status, updated_at, user_id").order("updated_at", { ascending: false });
      if (mode === "customer" && userId) q = q.eq("user_id", userId);
      const { data, error } = await q;
      if (error) throw error;
      return data ?? [];
    },
  });
  const setStatus = useMutation({
    mutationFn: async (v: { id: string; status: string }) => {
      const { error } = await supabase.from("contact_threads").update({ status: v.status }).eq("id", v.id);
      if (error) throw error;
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["contact-threads"] }),
  });
  const list = (threads.data ?? []).filter((t) => filter === "all" || t.status === filter);

  if (threads.isLoading) return <p className="mt-4 text-sm text-muted-foreground">Loading…</p>;
  return (
    <div className="mt-4 space-y-3">
      {mode === "admin" && (
        <div className="flex gap-2">
          {(["open", "closed", "all"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${filter === f ? "bg-ink text-ink-foreground" : "bg-card"}`}>{f} ({(threads.data ?? []).filter((t) => f === "all" || t.status === f).length})</button>
          ))}
        </div>
      )}
      {!list.length && <p className="rounded-md bg-card p-6 text-center text-sm text-muted-foreground">No messages{mode === "admin" && filter !== "all" ? ` ${filter}` : " yet"}.</p>}
      {list.map((t) => (
        <div key={t.id} className="rounded-md bg-card">
          <button onClick={() => setOpenId(openId === t.id ? null : t.id)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] gap-3 p-4 text-left">
            <div className="min-w-0">
              <p className="truncate font-semibold">{t.subject || "Message to JFI"}</p>
              <p className="truncate text-xs text-muted-foreground">{mode === "admin" ? `${t.name} · ${t.email}${t.user_id ? "" : " · guest"} · ` : ""}{new Date(t.updated_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p>
            </div>
            <span className={`h-fit rounded-full px-3 py-1 text-xs font-bold ${t.status === "open" ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground"}`}>{t.status === "open" ? "Open" : "Closed"}</span>
          </button>
          {openId === t.id && (
            <div className="border-t p-4">
              {mode === "admin" && !t.user_id && <p className="mb-3 text-xs text-muted-foreground">Sent by a guest, so they can't see replies on the site — email them at {t.email}.</p>}
              <MessageThread threadId={t.id} sender={mode} />
              {mode === "admin" && (
                <button onClick={() => setStatus.mutate({ id: t.id, status: t.status === "open" ? "closed" : "open" })} className="mt-3 text-xs font-semibold text-brand">{t.status === "open" ? "Mark as closed" : "Reopen"}</button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
