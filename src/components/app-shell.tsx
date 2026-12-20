import Link from "next/link";

const items = [
  { href: "/", label: "Discover", symbol: "⌕" },
  { href: "/feed", label: "Feed", symbol: "▤" },
  { href: "/scan", label: "Scan", symbol: "◎" },
  { href: "/spots", label: "Spot Library", symbol: "▦" },
  { href: "/profile", label: "Profile", symbol: "◉" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#08090c] text-white lg:flex">
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0b0d12] px-6 py-7 lg:flex lg:flex-col">
        <Link href="/" className="text-2xl font-black italic tracking-tight">CAR<span className="text-[#1687ff]">Z</span>ARO</Link>
        <p className="mt-2 text-[9px] font-semibold tracking-[0.23em] text-zinc-600">THE AUTOMOTIVE COMMUNITY</p>
        <nav className="mt-14 space-y-2">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white">
              <span className="w-5 text-center text-lg text-[#1687ff]">{item.symbol}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs font-bold text-white">Made for the ride.</p>
          <p className="mt-2 text-xs leading-5 text-zinc-500">Your automotive community starts here.</p>
        </div>
      </aside>
      <div className="min-w-0 flex-1 pb-24 lg:pb-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-[#08090c]/90 px-5 backdrop-blur-xl sm:px-8">
          <Link href="/" className="text-xl font-black italic lg:hidden">CAR<span className="text-[#1687ff]">Z</span>ARO</Link>
          <p className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 lg:block">The automotive community</p>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/account" className="rounded-lg border border-white/10 px-3 py-2 text-xs font-bold text-zinc-300 transition hover:border-blue-500/40 hover:text-white">Account</Link>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-sm font-bold text-blue-300">C</div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:py-10">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-white/10 bg-[#0b0d12]/95 px-1 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl lg:hidden">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 py-1 text-[10px] font-medium text-zinc-400 hover:text-white">
            <span className="text-xl leading-6 text-[#1687ff]">{item.symbol}</span>{item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
