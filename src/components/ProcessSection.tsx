import { Link } from 'react-router-dom'

const steps = [
  {
    step: '01',
    title: 'Choose your silhouette',
    body: 'Filter by occasion, range, or cabin mood. Save builds to your profile.',
  },
  {
    step: '02',
    title: 'Lock transparently',
    body: 'See totals with coverage you actually need. Hold with a soft deposit.',
  },
  {
    step: '03',
    title: 'Arrive in motion',
    body: 'We stage the vehicle, climate-set, charged, and ready at your door.',
  },
] as const

export function ProcessSection() {
  return (
    <section id="process" className="border-t border-line bg-surface py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent-muted">
              Seamless path
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
              Three calm steps from browse to boulevard.
            </h2>
            <p className="mt-4 text-[13px] font-light leading-relaxed text-fg-soft">
              Velora members get priority inventory, complimentary class upgrades when available, and
              a single invoice for multi-city itineraries.
            </p>
            <Link
              to="/book"
              className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-fg underline decoration-fg/30 underline-offset-4 transition hover:decoration-fg"
            >
              Start a reservation
              <span aria-hidden className="text-fg-softer">→</span>
            </Link>
          </div>

          <ol className="space-y-3">
            {steps.map((s) => (
              <li
                key={s.step}
                className="flex gap-4 rounded-2xl border border-line bg-surface-2/90 p-5 backdrop-blur sm:gap-5 sm:p-6"
              >
                <span className="font-display text-2xl font-semibold leading-none tracking-tight text-fg-softer">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold tracking-tight text-fg sm:text-lg">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-light text-fg-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
