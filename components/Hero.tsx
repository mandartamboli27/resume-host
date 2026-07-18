export default function Hero() {
  const stats: [string, string][] = [
    ["5+", "Years in DevOps"],
    ["4", "Enterprise employers"],
    ["EKS", "Core specialization"],
    ["2×", "Yearly DR drills"],
  ];

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(228,35,45,0.18),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(228,35,45,0.10),_transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-6 inline-flex animate-fadeUp items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/70">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Open to opportunities · Thane, Maharashtra
        </div>
        <h1 className="max-w-3xl animate-fadeUp text-5xl font-black leading-[0.95] tracking-tight [animation-delay:120ms] sm:text-7xl">
          Mandar Tamboli
        </h1>
        <p className="mt-3 max-w-2xl animate-fadeUp text-lg font-medium text-white/50 [animation-delay:220ms] sm:text-2xl">
          AWS DevOps Engineer
        </p>
        <p className="mt-6 max-w-xl animate-fadeUp text-base leading-relaxed text-white/60 [animation-delay:320ms]">
          I build and run secure, scalable cloud platforms — from
          provisioning EKS clusters with Terraform to hardening the
          pipelines and gateways that put code into production. Currently
          keeping Kotak Mobile Banking&apos;s infrastructure resilient, one
          deploy at a time.
        </p>
        <div className="mt-10 flex animate-fadeUp flex-wrap gap-4 [animation-delay:420ms]">
          <a
            href="mailto:mandarmtamboli10@gmail.com"
            className="rounded bg-white px-7 py-3 text-sm font-bold text-slate-900 transition hover:bg-white/85"
          >
            Get in touch
          </a>
          <a
            href="tel:7741966536"
            className="flex items-center gap-2 rounded bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            Call: 7741966536
          </a>
        </div>
        <div className="mt-16 grid animate-fadeUp grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 [animation-delay:520ms] sm:grid-cols-4">
          {stats.map(([num, label]) => (
            <div key={label} className="bg-base/90 px-5 py-6">
              <div className="text-2xl font-black text-white">{num}</div>
              <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/40">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
