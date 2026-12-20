"use client";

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

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setMessage("Supabase-configuratie ontbreekt. Herstart CARZARO en probeer opnieuw.");
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setMessage("Sessie controleren mislukt: " + error.message);
      setSignedInEmail(data.session?.user.email ?? null);

      const params = new URLSearchParams(window.location.search);
      if (params.get("confirmed") === "1") {
        setMessage("Je e-mailadres is bevestigd. Je account is klaar. Je bent nu ingelogd.");
        window.history.replaceState({}, "", window.location.pathname);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setSignedInEmail(session?.user.email ?? null);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    const supabase = getSupabase();
    if (!supabase) {
      setMessage("Supabase-configuratie ontbreekt. Herstart CARZARO en probeer opnieuw.");
      setBusy(false);
      return;
    }

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name },
            emailRedirectTo: window.location.origin + "/account?confirmed=1",
          },
        });
        if (error) throw error;
        if (data.session) {
          setSignedInEmail(data.session.user.email ?? email);
          setMessage("Account aangemaakt. Je bent ingelogd.");
        } else {
          setMessage("Account aangemaakt. Open de bevestigingsmail op ditzelfde apparaat. De link brengt je terug naar CARZARO.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setSignedInEmail(data.user.email ?? email);
        setMessage("Je bent ingelogd bij CARZARO.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Er ging iets mis. Probeer opnieuw.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    const supabase = getSupabase();
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    setMessage(error ? error.message : "Je bent uitgelogd.");
    if (!error) setSignedInEmail(null);
  }

  return (
    <main className="mx-auto max-w-xl">
      <div className="rounded-3xl border border-white/10 bg-[#10141b] p-7 sm:p-9">
        <p className="text-[10px] font-black tracking-[.3em] text-blue-400">CARZARO ACCOUNT</p>
        <h1 className="mt-3 text-3xl font-black">{signedInEmail ? "Welcome to CARZARO." : mode === "signup" ? "Join the community." : "Welcome back."}</h1>
        <p className="mt-2 text-sm text-zinc-500">{signedInEmail ? "Je bent ingelogd als " + signedInEmail : "Maak jouw account voor de CARZARO community."}</p>

        {!signedInEmail && (
          <>
            <div className="mt-7 grid grid-cols-2 rounded-xl bg-black/30 p-1">
              <button type="button" onClick={() => setMode("signup")} className={"rounded-lg py-2.5 text-xs font-bold " + (mode === "signup" ? "bg-blue-600" : "text-zinc-400")}>Create account</button>
              <button type="button" onClick={() => setMode("signin")} className={"rounded-lg py-2.5 text-xs font-bold " + (mode === "signin" ? "bg-blue-600" : "text-zinc-400")}>Sign in</button>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <label className="block text-xs font-semibold text-zinc-400">Display name
                  <input required minLength={2} maxLength={32} value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white" />
                </label>
              )}
              <label className="block text-xs font-semibold text-zinc-400">Email
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white" />
              </label>
              <label className="block text-xs font-semibold text-zinc-400">Password
                <input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white" />
              </label>
              <button disabled={busy} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold disabled:opacity-50">{busy ? "Please wait..." : mode === "signup" ? "Create account" : "Sign in"}</button>
            </form>
          </>
        )}

        {message && <p role="status" className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-xs text-blue-200">{message}</p>}
        {signedInEmail && <button type="button" onClick={signOut} className="mt-5 text-xs text-zinc-500">Sign out</button>}
        <p className="mt-6 text-[10px] leading-5 text-zinc-600">Accountregistratie verloopt via Supabase. Deel nooit een service role key in de browser.</p>
      </div>
    </main>
  );
}
