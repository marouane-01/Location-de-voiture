const items = [
  {
    title: 'Concierge handoff',
    body: 'Airport meet, hotel valet, or private garage—your keys appear where you are.',
    icon: (
      <path
        d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6l2.1-2.1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: 'All-in clarity',
    body: 'Insurance tiers, mileage, and add-ons are priced upfront—no asterisks at checkout.',
    icon: (
      <>
        <path d="M7 7h10v10H7z" strokeWidth="1.5" />
        <path d="M9 12h6M12 9v6" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'Always-on support',
    body: 'A dedicated line with average response under three minutes, day or night.',
    icon: (
      <path
        d="M8 3a2 2 0 0 0-2 2v2c0 5 4 9 9 9h2a2 2 0 0 0 2-2v-1l-3-1-1 3v1h-1c-3 0-6-3-6-6v-1l3-1-1-3H8z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: 'Velora Certified',
    body: '150-point inspection, OEM service history, and interior protection on every car.',
    icon: (
      <>
        <path d="M12 3l7 4v5c0 5-3 9-7 11-4-2-7-6-7-11V7l7-4z" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
] as const

export function ValueProps() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fg/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent-muted">
            Why Velora
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
            Hospitality engineered around the drive.
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="relative overflow-hidden rounded-2xl border border-line bg-surface-2/80 p-7 transition hover:border-fg/15 hover:shadow-glow"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-canvas text-fg-soft">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  {item.icon}
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13px] font-light leading-relaxed text-fg-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
