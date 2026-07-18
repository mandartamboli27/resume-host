const ITEMS = [
  {
    date: "05/2019 · Nagpur, Maharashtra",
    title: "Electronics & Telecommunication Engineering",
    org: "S.B. Jain Institute of Technology",
  },
  {
    date: "01/2021 · Pune, Maharashtra",
    title: "CDAC",
    org: "Centre for Development of Advanced Computing",
  },
];

export default function Education() {
  return (
    <section id="education" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Foundation
        </p>
        <h2 className="mb-10 text-3xl font-black sm:text-4xl">Education</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {ITEMS.map((it) => (
            <div
              key={it.title}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
            >
              <div className="mb-2 font-mono text-xs text-accent">
                {it.date}
              </div>
              <div className="text-lg font-bold">{it.title}</div>
              <div className="mt-1 text-sm text-white/50">{it.org}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
