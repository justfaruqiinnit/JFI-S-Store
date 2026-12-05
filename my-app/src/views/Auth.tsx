"use client";

// Email/password and Google sign-in use the existing Supabase project. Sessions stay
// in browser storage; redirectTo must point at the deployed site's own public origin.
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/site/Link";
import { useAppNavigate } from "@/lib/navigation";

const GoogleG = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

export default function AuthPage() {
  const navigate = useAppNavigate();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => { if (data.session) navigate({ to: "/account", replace: true }); });
  }, [navigate]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "");
    const password = String(f.get("password") ?? "");
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/account" });
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { full_name: String(f.get("name") ?? "") } } });
        if (error) throw error;
        setSent("Check your email to confirm your account, then sign in.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setSent("If that email has an account, we've sent a reset link.");
      }
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Something went wrong"); }
    finally { setBusy(false); }
  }

  async function google() {
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin } });
    if (error) toast.error("Sign-in failed. Please try again.");
  }

  const field = "h-12 w-full rounded-md border bg-card px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  const title = mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-4xl font-black tracking-tight">{title}</h1>
      {sent ? <p className="mt-6 rounded-md bg-card p-5 text-sm">{sent}</p> : <>
        {mode !== "forgot" && <div className="mt-8 grid gap-3">
          <Button type="button" variant="outline" className="h-12 rounded-full border-[#747775] bg-white text-[#1F1F1F] hover:bg-white" onClick={() => void google()}><GoogleG /> Continue with Google</Button>
          <div className="my-2 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or with email<span className="h-px flex-1 bg-border" /></div>
        </div>}
        <form onSubmit={onSubmit} className={`space-y-4 ${mode === "forgot" ? "mt-8" : ""}`}>
          {mode === "signup" && <input name="name" required aria-label="Full name" placeholder="Full name" className={field} />}
          <input name="email" type="email" required aria-label="Email" placeholder="Email" className={field} />
          {mode !== "forgot" && <input name="password" type="password" required minLength={8} aria-label="Password" placeholder="Password" className={field} />}
          <button disabled={busy} className="h-12 w-full rounded-full bg-ink text-sm font-bold text-ink-foreground hover:bg-brand disabled:opacity-60">{mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}</button>
        </form>
      </>}
      <div className="mt-6 flex flex-col gap-2 text-sm">
        {mode === "signin" && <><button className="text-left text-brand" onClick={() => { setMode("signup"); setSent(null); }}>New to JFI? Create an account</button><button className="text-left text-muted-foreground" onClick={() => { setMode("forgot"); setSent(null); }}>Forgot your password?</button></>}
        {mode !== "signin" && <button className="text-left text-brand" onClick={() => { setMode("signin"); setSent(null); }}>Back to sign in</button>}
        <Link to="/shop" className="text-muted-foreground">Continue shopping</Link>
      </div>
    </div>
  );
}
