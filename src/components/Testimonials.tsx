const quotes = [
  {
    quote:
      'Velora replaced our entire travel fleet workflow. The cars feel new every time, and the team anticipates changes before we ask.',
    name: 'Elena Marchetti',
    role: 'COO, Northwind Studios',
  },
  {
    quote:
      'I land in three cities a week. One app, one contract, consistent standards. It is the only rental experience that matches how I work.',
    name: 'Jordan Blake',
    role: 'Founding Partner, Lumen Capital',
  },
] as const

export function Testimonials() {
  return (
    <section id="stories" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent-muted">
              Voices from the road
            </p>
            <h2 className="mt-3 max-w-lg font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
              Trusted by leaders who live in motion.
            </h2>
          </div>
          <p className="max-w-sm text-[13px] font-light leading-relaxed text-fg-softer lg:text-right">
            Independently verified reviews. NPS in the top 1% of mobility brands tracked by Avro
            Insights, 2025.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className="relative overflow-hidden rounded-2xl border border-line bg-surface-2 p-8 sm:p-9"
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-accent/10 blur-3xl"
                aria-hidden
              />
              <blockquote className="relative text-lg font-light leading-snug tracking-tight text-fg sm:text-xl">
                “{q.quote}”
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-3.5 border-t border-line pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-fg/5 text-xs font-semibold tracking-tight text-fg">
                  {q.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-fg">{q.name}</p>
                  <p className="text-[11px] text-fg-softer">{q.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
