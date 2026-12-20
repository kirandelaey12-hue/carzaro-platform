const categories = [
  { name: "Cars", count: "Explore car culture", mark: "01" },
  { name: "Motorcycles", count: "Two wheels. One passion.", mark: "02" },
  { name: "Mopeds", count: "Small rides, big character.", mark: "03" },
];

export default function DiscoverPage() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#111b2b] via-[#0d111a] to-[#0a0b0f] p-7 sm:p-12">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/15 blur-[90px]" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">Your automotive community</p>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">Find your next <span className="italic text-blue-400">obsession.</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">Explore vehicles, follow the community and keep every spot in one place.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/feed" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold hover:bg-blue-500">Explore the feed</a>
            <a href="/scan" className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/5">Scan a vehicle</a>
          </div>
        </div>
      </section>
      <section>
        <div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">Browse categories</p><h2 className="mt-2 text-2xl font-bold">Explore your interests</h2></div><span className="text-xs text-zinc-600">01 / 03</span></div>
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((category) => <article key={category.name} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-500/40 hover:bg-blue-500/[0.04]"><p className="text-xs font-bold tracking-[0.2em] text-blue-400">{category.mark}</p><h3 className="mt-10 text-xl font-bold">{category.name}</h3><p className="mt-2 text-sm text-zinc-500">{category.count}</p></article>)}
        </div>
      </section>
      <section className="rounded-2xl border border-dashed border-white/15 p-7"><p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Coming up next</p><h2 className="mt-3 text-xl font-bold">A community built around vehicles.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">The foundation is ready. We will add real vehicle data, posts, accounts and scanning step by step.</p></section>
    </div>
  );
}
