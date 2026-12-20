"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

type Preferences = {
  showProfile: boolean;
  allowMessages: boolean;
  emailUpdates: boolean;
  likeNotifications: boolean;
  commentNotifications: boolean;
  carContent: boolean;
  motorcycleContent: boolean;
  mopedContent: boolean;
  hiddenBrands: string;
  accent: "blue" | "purple" | "red";
};

const defaults: Preferences = {
  showProfile: true,
  allowMessages: true,
  emailUpdates: false,
  likeNotifications: true,
  commentNotifications: true,
  carContent: true,
  motorcycleContent: true,
  mopedContent: true,
  hiddenBrands: "",
  accent: "blue",
};

function Toggle({ label, description, checked, onChange }: { label: string; description: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-5 py-4">
      <span><span className="block text-sm font-semibold text-zinc-200">{label}</span><span className="mt-1 block text-xs leading-5 text-zinc-500">{description}</span></span>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="carzaro-toggle" />
    </label>
  );
}

export default function SettingsPage() {
  const [prefs, setPrefs] = useState<Preferences>(defaults);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState("");
  const [email, setEmail] = useState("");
  const [currentEmail, setCurrentEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [accountMessage, setAccountMessage] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("carzaro-settings-v1");
      if (raw) setPrefs({ ...defaults, ...JSON.parse(raw) });
    } catch { /* Keep defaults if local settings are invalid. */ }
    const supabase = getSupabase();
    if (supabase) supabase.auth.getUser().then(({ data }) => {
      setSignedIn(!!data.user);
      setEmail(data.user?.email ?? "");
      setCurrentEmail(data.user?.email ?? "");
    });
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) document.documentElement.dataset.carzaroAccent = prefs.accent;
  }, [loaded, prefs.accent]);

  function update<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    setPrefs(old => ({ ...old, [key]: value }));
    setSaved("");
  }

  function save() {
    localStorage.setItem("carzaro-settings-v1", JSON.stringify(prefs));
    document.documentElement.dataset.carzaroAccent = prefs.accent;
    setSaved("Jouw voorkeuren zijn opgeslagen op dit apparaat.");
  }

  async function updateAccount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase || !signedIn) {
      setAccountMessage("Log eerst in via jouw account.");
      return;
    }
    if (!email.trim() && !password) return;
    setBusy(true);
    setAccountMessage("");
    try {
      const changes: { email?: string; password?: string } = {};
      if (email.trim()) changes.email = email.trim();
      if (password) changes.password = password;
      const { error } = await supabase.auth.updateUser(changes);
      if (error) throw error;
      setAccountMessage(email.trim() ? "Accountgegevens bijgewerkt. Voor een nieuw e-mailadres ontvang je een bevestigingsmail." : "Jouw wachtwoord is bijgewerkt.");
      setPassword("");
    } catch (error) {
      setAccountMessage(error instanceof Error ? error.message : "Bijwerken is mislukt.");
    } finally {
      setBusy(false);
    }
  }

  if (!loaded) return <div className="mx-auto max-w-4xl py-20 text-center text-sm text-zinc-500">Settings laden...</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><Link href="/account" className="text-xs font-semibold text-blue-400 hover:text-blue-300">← Terug naar account</Link><p className="mt-5 text-[10px] font-black tracking-[.28em] text-blue-400">PERSONALISE YOUR EXPERIENCE</p><h1 className="mt-2 text-4xl font-black tracking-[-.055em]">Settings<span className="text-blue-400">.</span></h1><p className="mt-2 text-sm text-zinc-500">Beheer jouw CARZARO voorkeuren en account.</p></div>
        <button onClick={save} className="rounded-xl bg-blue-600 px-5 py-3 text-xs font-extrabold shadow-lg shadow-blue-950/30 hover:bg-blue-500">Save changes</button>
      </div>

      <section className="carzaro-settings-card">
        <div className="carzaro-settings-heading"><span className="carzaro-settings-icon">◈</span><div><h2>Appearance</h2><p>Geef CARZARO jouw eigen accentkleur.</p></div></div>
        <div className="grid gap-3 pt-5 sm:grid-cols-3">
          {([{ id: "blue", label: "Electric blue", color: "#1687ff" }, { id: "purple", label: "Purple", color: "#9b72ff" }, { id: "red", label: "Racing red", color: "#f04455" }] as const).map(item => <button key={item.id} onClick={() => update("accent", item.id)} className={"flex items-center gap-3 rounded-xl border p-4 text-left text-xs font-bold transition " + (prefs.accent === item.id ? "border-blue-400/60 bg-blue-500/10 text-white" : "border-white/10 bg-white/[.02] text-zinc-400 hover:border-white/20")}><span className="h-4 w-4 rounded-full" style={{ background: item.color, boxShadow: "0 0 15px " + item.color + "66" }} />{item.label}{prefs.accent === item.id && <span className="ml-auto text-blue-300">✓</span>}</button>)}
        </div>
      </section>

      <section className="carzaro-settings-card">
        <div className="carzaro-settings-heading"><span className="carzaro-settings-icon">◎</span><div><h2>Privacy</h2><p>Bepaal hoe andere leden jou zien.</p></div></div>
        <div className="divide-y divide-white/[.06] pt-2">
          <Toggle label="Public profile" description="Laat jouw profiel zien aan andere CARZARO leden." checked={prefs.showProfile} onChange={v => update("showProfile", v)} />
          <Toggle label="Allow messages" description="Sta berichten van andere leden toe zodra messaging beschikbaar is." checked={prefs.allowMessages} onChange={v => update("allowMessages", v)} />
        </div>
        <p className="mt-3 rounded-lg bg-white/[.025] p-3 text-[11px] leading-5 text-zinc-500">Privacyvoorkeuren worden momenteel lokaal opgeslagen. Publieke profielinstellingen worden actief zodra de community backend hierop is aangesloten.</p>
      </section>

      <section className="carzaro-settings-card">
        <div className="carzaro-settings-heading"><span className="carzaro-settings-icon">⌁</span><div><h2>Notifications</h2><p>Kies welke meldingen jij wilt ontvangen.</p></div></div>
        <div className="divide-y divide-white/[.06] pt-2">
          <Toggle label="Likes" description="Voorkeur voor meldingen wanneer iemand jouw post leuk vindt." checked={prefs.likeNotifications} onChange={v => update("likeNotifications", v)} />
          <Toggle label="Comments" description="Voorkeur voor meldingen bij reacties op jouw posts." checked={prefs.commentNotifications} onChange={v => update("commentNotifications", v)} />
          <Toggle label="Email updates" description="Toestemming voor toekomstige CARZARO updates per e-mail." checked={prefs.emailUpdates} onChange={v => update("emailUpdates", v)} />
        </div>
        <p className="mt-3 text-[11px] text-zinc-600">Meldingen worden nog niet verstuurd. Jouw keuzes worden alvast bewaard.</p>
      </section>

      <section className="carzaro-settings-card">
        <div className="carzaro-settings-heading"><span className="carzaro-settings-icon">⌕</span><div><h2>Feed preferences</h2><p>Kies welke voertuigen jij in Discover wilt zien.</p></div></div>
        <div className="grid gap-3 pt-5 sm:grid-cols-3">
          {([{ key: "carContent", label: "Cars" }, { key: "motorcycleContent", label: "Motorcycles" }, { key: "mopedContent", label: "Mopeds" }] as const).map(item => <label key={item.key} className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[.02] p-4 text-sm font-semibold"><input type="checkbox" checked={prefs[item.key]} onChange={e => update(item.key, e.target.checked)} className="h-4 w-4 accent-blue-500" />{item.label}</label>)}
        </div>
        <label className="mt-5 block text-xs font-semibold text-zinc-400">Hide brands <span className="font-normal text-zinc-600">Separate names with commas</span><input value={prefs.hiddenBrands} onChange={e => update("hiddenBrands", e.target.value)} placeholder="For example: Tesla, Ferrari" className="mt-2 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none focus:border-blue-500" /></label>
        <p className="mt-3 text-[11px] text-zinc-600">Deze voorkeuren worden bewaard. De Discover filters worden in een volgende koppeling op deze instellingen aangesloten.</p>
      </section>

      <section className="carzaro-settings-card">
        <div className="carzaro-settings-heading"><span className="carzaro-settings-icon">♙</span><div><h2>Account & security</h2><p>Werk jouw inloggegevens bij.</p></div></div>
        {!signedIn ? <div className="mt-5 rounded-xl border border-white/10 bg-white/[.025] p-4 text-sm text-zinc-400">Je bent niet ingelogd. <Link href="/account" className="font-bold text-blue-400">Ga naar account ↗</Link></div> : <form onSubmit={updateAccount} className="mt-5 space-y-4">
          <label className="block text-xs font-semibold text-zinc-400">Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none focus:border-blue-500" /></label>
          <label className="block text-xs font-semibold text-zinc-400">New password<input type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="Leave empty to keep current password" className="mt-2 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none focus:border-blue-500" /></label>
          <button disabled={busy || (!email.trim() && !password)} className="rounded-xl border border-blue-500/40 bg-blue-500/10 px-5 py-3 text-xs font-bold text-blue-200 disabled:opacity-40">{busy ? "Updating..." : "Update account"}</button>
        </form>}
        {accountMessage && <p role="status" className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-xs text-blue-200">{accountMessage}</p>}
      </section>

      {saved && <p role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/[.08] p-4 text-sm text-emerald-300">{saved}</p>}
      <div className="flex justify-end"><button onClick={save} className="rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-extrabold hover:bg-blue-500">Save all settings</button></div>
    </div>
  );
}
