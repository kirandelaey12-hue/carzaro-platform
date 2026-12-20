"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

export default function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) { setMessage("Supabase-configuratie ontbreekt. Herstart CARZARO en probeer opnieuw."); return; }
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setMessage("Sessie controleren mislukt: " + error.message);
      setSignedInEmail(data.session?.user.email ?? null);
      setDisplayName(data.session?.user.user_metadata?.display_name ?? "");
      if (new URLSearchParams(window.location.search).get("confirmed") === "1") {
        setMessage("Je e-mailadres is bevestigd. Je account is klaar. Je bent nu ingelogd.");
        window.history.replaceState({}, "", window.location.pathname);
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { if (active) { setSignedInEmail(session?.user.email ?? null); setDisplayName(session?.user.user_metadata?.display_name ?? ""); } });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage("");
    const supabase = getSupabase();
    if (!supabase) { setMessage("Supabase-configuratie ontbreekt. Herstart CARZARO en probeer opnieuw."); setBusy(false); return; }
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: window.location.origin + "/carzaro-platform/account/?confirmed=1" } });
        if (error) throw error;
        if (data.session) { setSignedInEmail(data.session.user.email ?? email); setDisplayName(data.session.user.user_metadata?.display_name ?? name); setMessage("Account aangemaakt. Je bent ingelogd."); }
        else setMessage("Account aangemaakt. Open de bevestigingsmail op ditzelfde apparaat. De link brengt je terug naar CARZARO.");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setSignedInEmail(data.user.email ?? email); setDisplayName(data.user.user_metadata?.display_name ?? ""); setMessage("Je bent ingelogd bij CARZARO.");
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Er ging iets mis. Probeer opnieuw."); }
    finally { setBusy(false); }
  }

  async function signOut() {
    const supabase = getSupabase(); if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    setMessage(error ? error.message : "Je bent uitgelogd.");
    if (!error) setSignedInEmail(null);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-7"><p className="text-[10px] font-black tracking-[.28em] text-blue-400">YOUR CARZARO ID</p><h1 className="mt-2 text-4xl font-black tracking-[-.055em]">Account<span className="text-blue-400">.</span></h1><p className="mt-2 text-sm text-zinc-500">Jouw profiel en accountinstellingen op één plek.</p></div>
      <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <section className="relative overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-br from-blue-950/55 via-[#111722] to-[#0d1016] p-7 sm:p-9">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative"><div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-2xl font-black italic text-blue-300">Z</div><p className="mt-7 text-[10px] font-black tracking-[.25em] text-blue-300">CARZARO MEMBER</p><h2 className="mt-2 break-all text-2xl font-black">{signedInEmail ? (displayName || signedInEmail) : "Your journey starts here."}</h2>{signedInEmail && <p className="mt-1 break-all text-xs text-zinc-500">{signedInEmail}</p>}<p className="mt-2 max-w-sm text-sm leading-6 text-zinc-400">{signedInEmail ? "Je bent ingelogd. Beheer jouw voorkeuren en beveiliging via settings." : "Maak een account en word deel van de automotive community."}</p>
          {signedInEmail ? <><div className="mt-7 flex flex-wrap gap-3"><Link href="/settings" className="rounded-xl bg-blue-600 px-5 py-3 text-xs font-extrabold hover:bg-blue-500">Open settings ↗</Link><Link href="/profile" className="rounded-xl border border-white/10 bg-white/[.04] px-5 py-3 text-xs font-bold text-zinc-300">View profile</Link></div><button type="button" onClick={signOut} className="mt-6 text-xs font-semibold text-zinc-500 hover:text-red-300">Sign out</button></> : <Link href="/settings" className="mt-7 inline-flex rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-xs font-bold text-zinc-300">Settings preview ↗</Link>}
          </div>
        </section>
        <section className="rounded-3xl border border-white/10 bg-[#10141b] p-6 sm:p-8">
          <p className="text-[10px] font-black tracking-[.25em] text-blue-400">GET STARTED</p><h2 className="mt-2 text-2xl font-black">{signedInEmail ? "Account active." : mode === "signup" ? "Join the community." : "Welcome back."}</h2>
          {!signedInEmail && <>
            <div className="mt-6 grid grid-cols-2 rounded-xl bg-black/30 p-1"><button type="button" onClick={() => setMode("signup")} className={"rounded-lg py-2.5 text-xs font-bold " + (mode === "signup" ? "bg-blue-600 text-white" : "text-zinc-400")}>Create account</button><button type="button" onClick={() => setMode("signin")} className={"rounded-lg py-2.5 text-xs font-bold " + (mode === "signin" ? "bg-blue-600 text-white" : "text-zinc-400")}>Sign in</button></div>
            <form onSubmit={submit} className="mt-6 space-y-4">
              {mode === "signup" && <label className="block text-xs font-semibold text-zinc-400">Display name<input required minLength={2} maxLength={32} value={name} onChange={e => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-blue-500" /></label>}
              <label className="block text-xs font-semibold text-zinc-400">Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-blue-500" /></label>
              <label className="block text-xs font-semibold text-zinc-400">Password<input required type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-blue-500" /></label>
              <button disabled={busy} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold shadow-lg shadow-blue-950/30 disabled:opacity-50">{busy ? "Please wait..." : mode === "signup" ? "Create account" : "Sign in"}</button>
            </form>
          </>}
          {signedInEmail && <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/[.07] p-4 text-xs text-emerald-300">Your account is connected to CARZARO.</div>}
          {message && <p role="status" className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-xs leading-5 text-blue-200">{message}</p>}
          <p className="mt-6 text-[10px] leading-5 text-zinc-600">Accountregistratie verloopt via Supabase. Jouw wachtwoord blijft bij de beveiligde authenticatieservice.</p>
        </section>
      </div>
      <section className="mt-6 rounded-2xl border border-white/10 bg-[#10141b] p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-[10px] font-black tracking-[.22em] text-blue-400">PERSONALIZE</p><h2 className="mt-1 text-lg font-black">Your settings</h2><p className="mt-1 text-xs text-zinc-500">Privacy, meldingen, feed voorkeuren en accountbeveiliging.</p></div><Link href="/settings" className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-xs font-bold text-blue-200 hover:bg-blue-500/20">Manage settings ↗</Link></div></section>
    </div>
  );
}
