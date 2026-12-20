"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const items = [
  { href: "/", label: "Discover", symbol: "⌕" },
  { href: "/feed", label: "Feed", symbol: "▤" },
  { href: "/scan", label: "Scan", symbol: "◎" },
  { href: "/spots", label: "Spot Library", symbol: "▦" },
  { href: "/profile", label: "Profile", symbol: "◉" },
];

function Brand() {
  return (
    <Link href="/" aria-label="CARZARO home" className="carzaro-brand group inline-flex items-center gap-3">
      <span className="carzaro-brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M8 9H39L27 21H40L9 40L18 25H7L8 9Z" fill="currentColor"/><path d="M13 13H29L21 22H32L14 34L21 26H12L13 13Z" fill="#080B10"/></svg></span>
      <span className="flex flex-col"><span className="text-[25px] font-black italic leading-none tracking-[-.075em] text-white">CAR<span className="carzaro-z">Z</span>ARO<span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--carzaro-accent)]"/></span><span className="mt-1.5 text-[7px] font-bold tracking-[.25em] text-zinc-500">THE AUTOMOTIVE COMMUNITY</span></span>
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useEffect(() => { try { const p = JSON.parse(localStorage.getItem("carzaro-settings-v1") || "{}"); const root = document.documentElement; if (p.accent) root.style.setProperty("--carzaro-accent", p.accent); if (p.background) root.style.setProperty("--carzaro-bg", p.background); if (p.panel) root.style.setProperty("--carzaro-panel", p.panel); root.dataset.carzaroGlow = p.glow === false ? "off" : "on"; root.dataset.carzaroCorners = p.sharp ? "sharp" : "soft"; root.dataset.carzaroCompact = p.compact ? "on" : "off"; } catch {} }, []);
  return (
    <div className="carzaro-app min-h-screen text-white lg:flex">
      <aside className="carzaro-sidebar hidden w-[258px] shrink-0 px-6 py-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <Brand />
        <div className="mt-12 px-3 text-[9px] font-extrabold uppercase tracking-[0.24em] text-zinc-600">Main menu</div>
        <nav className="mt-3 space-y-1.5">
          {items.map(item => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={"carzaro-nav-item " + (active ? "is-active" : "")}><span className="carzaro-nav-icon">{item.symbol}</span><span>{item.label}</span>{active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--carzaro-accent)] shadow-[0_0_12px_var(--carzaro-accent)]"/>}</Link>;
          })}
        </nav>
        <div className="mt-auto overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[.06] to-transparent p-4 shadow-xl">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--carzaro-accent)]/30 bg-[var(--carzaro-accent)]/10 text-lg text-[var(--carzaro-accent)]">✦</div>
          <p className="text-xs font-extrabold tracking-wide">BUILT FOR ENTHUSIASTS</p><p className="mt-1.5 text-[11px] leading-5 text-zinc-500">Every car. Every bike. Every story.</p>
        </div>
        <p className="mt-5 px-1 text-[9px] font-semibold tracking-[0.18em] text-zinc-700">CARZARO © 2026</p>
      </aside>
      <div className="min-w-0 flex-1 pb-24 lg:pb-0">
        <header className="carzaro-topbar sticky top-0 z-20 flex h-[72px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <div className="lg:hidden"><Brand/></div>
          <div className="hidden items-center gap-2 lg:flex"><span className="h-1.5 w-1.5 rounded-full bg-[var(--carzaro-accent)]"/><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">The automotive community</p></div>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <Link href="/profile" className="carzaro-top-action"><span>◉</span><span className="hidden sm:inline">My profile</span></Link>
            <Link href="/account" className="carzaro-account-link"><span className="mr-2 text-[var(--carzaro-accent)]">↗</span>My account</Link>
          </div>
        </header>
        <main className="carzaro-main mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</main>
      </div>
      <nav className="carzaro-mobile-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 px-1 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 lg:hidden">
        {items.map(item => {const active=pathname===item.href||(item.href!=="/"&&pathname.startsWith(item.href+"/"));return <Link key={item.href} href={item.href} aria-current={active?"page":undefined} className={"carzaro-mobile-item "+(active?"is-active":"")}><span className="text-[20px] leading-6">{item.symbol}</span><span>{item.label}</span></Link>;})}
      </nav>
    </div>
  );
}
