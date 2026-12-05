"use client";

/**
 * One contact conversation: messages from the customer and the JFI team, plus a reply box.
 * Used in My account (sender="customer") and Admin → Messages (sender="admin").
 * Who can read/reply is enforced by the database rules on contact_messages.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function MessageThread({ threadId, sender }: { threadId: string; sender: "customer" | "admin" }) {
  const qc = useQueryClient();
  const [body, setBody] = useState("");
  const msgs = useQuery({
    queryKey: ["contact-messages", threadId],
    queryFn: async () => {
      const { data, error } = await supabase.from("contact_messages").select("id, sender, body, created_at").eq("thread_id", threadId).order("created_at");
      if (error) throw error;
      return data ?? [];
    },
  });
  const send = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("contact_messages").insert({ thread_id: threadId, sender, body: body.trim() });
      if (error) throw error;
    },
    onSuccess: () => { setBody(""); void qc.invalidateQueries({ queryKey: ["contact-messages", threadId] }); void qc.invalidateQueries({ queryKey: ["contact-threads"] }); },
  });
  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {(msgs.data ?? []).map((m) => {
          const mine = m.sender === sender;
          return (
            <li key={m.id} className={`max-w-[85%] rounded-md p-3 text-sm ${mine ? "ml-auto bg-ink text-ink-foreground" : "bg-muted"}`}>
              <p className="text-xs font-bold opacity-70">{m.sender === "admin" ? "JFI team" : "Customer"} · {new Date(m.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p>
              <p className="mt-1 whitespace-pre-wrap">{m.body}</p>
            </li>
          );
        })}
      </ul>
      <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (body.trim()) send.mutate(); }}>
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={2} maxLength={4000} aria-label="Reply" placeholder="Write a reply…" className="min-w-0 flex-1 rounded-md border bg-background p-3 text-sm" />
        <button disabled={send.isPending || !body.trim()} className="h-11 rounded-full bg-brand px-6 text-sm font-bold text-brand-foreground disabled:opacity-50">{send.isPending ? "Sending…" : "Send reply"}</button>
      </form>
      {send.error && <p className="text-sm text-destructive">Couldn't send your reply. Please try again.</p>}
    </div>
  );
}
