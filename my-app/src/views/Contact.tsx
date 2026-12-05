"use client";

import { toast } from "sonner";
import { useState } from "react";
import { Link } from "@/components/site/Link";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "@/hooks/use-session";


/**
 * CONTACT PAGE. Sends a message via the database function start_contact(), which starts a
 * conversation the admin sees in Admin → Messages. Signed-in customers see replies in My account.
 */
export default function Contact() {
  const user = useSessionUser();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const field = "h-12 w-full rounded-md border bg-card px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setSending(true);
    const { error } = await supabase.rpc("start_contact", {
      _name: String(f.get("name") ?? ""), _email: String(f.get("email") ?? ""),
      _subject: String(f.get("subject") ?? ""), _body: String(f.get("message") ?? ""),
    });
    setSending(false);
    if (error) { toast.error("Couldn't send your message. Please check the details and try again."); return; }
    form.reset(); setSent(true); toast.success("Message sent — we'll reply soon.");
  }
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-4xl font-black tracking-tight">Contact us</h1>
      <p className="mt-3 text-muted-foreground">Questions about an order, sizing or collaborations? Send us a message.</p>
      <p className="mt-2 text-sm text-muted-foreground">{user ? <>Replies will appear in <Link to="/account" className="font-semibold text-brand">My account</Link>.</> : <><Link to="/auth" className="font-semibold text-brand">Sign in</Link> first to read our replies in your account.</>}</p>
      {sent && <p className="mt-6 rounded-md bg-card p-4 text-sm font-semibold text-brand">Thanks — your message has reached the JFI team.</p>}
      <form className="mt-8 space-y-4" onSubmit={(e) => void onSubmit(e)}>
        <input name="name" required maxLength={100} aria-label="Name" placeholder="Name" className={field} />
        <input name="email" required type="email" maxLength={255} key={user?.email ?? "guest"} defaultValue={user?.email ?? ""} aria-label="Email" placeholder="Email" className={field} />
        <input name="subject" maxLength={150} aria-label="Subject" placeholder="Subject (e.g. order number)" className={field} />
        <textarea name="message" required maxLength={4000} aria-label="Message" placeholder="Message" rows={5} className={`${field} h-auto py-3`} />
        <button disabled={sending} className="h-12 w-full rounded-full bg-ink text-sm font-bold text-ink-foreground hover:bg-brand disabled:opacity-60">{sending ? "Sending…" : "Send message"}</button>
      </form>
    </div>
  );
}
