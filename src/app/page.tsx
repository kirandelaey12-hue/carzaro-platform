const highlights = [
  { label: "Discover", detail: "Find cars, motorcycles and mopeds." },
  { label: "Community", detail: "Share builds, photos and stories." },
  { label: "Vehicle scan", detail: "Identify a vehicle and explore its specs." },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08090c] px-6 py-8 text-white sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <a href="/" className="text-xl font-black italic tracking-tight">
            CAR<span className="text-[#1687ff]">Z</span>ARO
          </a>
          <span className="rounded-full border border-white/10 px-4 py-2 text-xs tracking-[0.18em] text-zinc-400">
            THE AUTOMOTIVE COMMUNITY
          </span>
        </header>

        <section className="grid flex-1 items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#4da2ff]">
              <span className="h-px w-8 bg-[#1687ff]" />
              Built for automotive passion
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              YOUR WORLD.
              <br />
              YOUR <span className="italic text-[#1687ff]">RIDE.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              One community for cars, motorcycles and mopeds. Discover vehicles,
              share your passion and keep track of every spot.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#features" className="rounded-lg bg-[#1687ff] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500">
                Explore CARZARO
              </a>
              <span className="rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-zinc-300">
                Coming soon
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-blue-500/15 blur-3xl" />
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.015] p-8 shadow-2xl shadow-black/40 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">The next generation</span>
                <span className="h-2 w-2 rounded-full bg-[#1687ff] shadow-[0_0_16px_#1687ff]" />
              </div>
              <div className="py-16 text-center">
                <div className="text-8xl font-black italic tracking-[-0.1em] text-white sm:text-9xl">
                  C<span className="text-[#1687ff]">Z</span>
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.32em] text-zinc-500">CARZARO</p>
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
                <div><p className="text-lg font-bold">01</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Discover</p></div>
                <div><p className="text-lg font-bold">02</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Connect</p></div>
                <div><p className="text-lg font-bold">03</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Spot</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
          {highlights.map((item, index) => (
            <article key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#1687ff]">0{index + 1}</p>
              <h2 className="text-lg font-bold">{item.label}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">{item.detail}</p>
            </article>
          ))}
        </section>

        <footer className="flex flex-col gap-2 py-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} CARZARO</span>
          <span>THE AUTOMOTIVE COMMUNITY</span>
        </footer>
      </div>
    </main>
  );
}
