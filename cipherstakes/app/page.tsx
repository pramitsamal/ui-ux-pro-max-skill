export default function Home() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
        Provably fair · On-chain verifiable
      </div>
      <h1 className="bg-gradient-to-br from-white via-white to-violet-300 bg-clip-text text-5xl font-bold leading-tight tracking-tight text-transparent sm:text-6xl md:text-7xl">
        The world&apos;s first truly
        <br />
        global sweepstakes.
      </h1>
      <p className="mt-6 max-w-2xl text-base text-neutral-400 sm:text-lg">
        CipherStakes brings transparent, borderless prize draws on-chain — every
        outcome verifiable, every entry provably fair. Sign in and claim your
        starting Coins.
      </p>
      <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Global", value: "180+ countries" },
          { label: "Provably fair", value: "On-chain RNG" },
          { label: "Zero fees", value: "Play in Coins" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-5 text-left backdrop-blur"
          >
            <div className="text-xs uppercase tracking-wider text-neutral-500">
              {item.label}
            </div>
            <div className="mt-1 text-lg font-semibold text-neutral-100">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
