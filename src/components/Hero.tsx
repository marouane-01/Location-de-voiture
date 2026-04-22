import { SearchBar } from './SearchBar'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-[88px] sm:pt-[96px]">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:100%_88px] opacity-[0.4]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_88%_58%_at_50%_-28%,color-mix(in_srgb,var(--fg)_10%,transparent),transparent_56%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[min(480px,50vw)] w-[min(480px,50vw)] rounded-full bg-accent/10 blur-[100px] animate-shimmer"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-fg/5 blur-[90px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-12 sm:px-8 sm:pb-36 sm:pt-16 lg:px-12 lg:pb-44 lg:pt-20">
        <p className="animate-fade-up text-center text-[11px] font-medium uppercase tracking-[0.28em] text-gold opacity-0 [animation-delay:60ms] sm:text-left">
          Curated mobility
        </p>
        <h1 className="animate-fade-up mt-6 text-center font-display text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[1.02] tracking-tight text-fg opacity-0 [animation-delay:120ms] sm:text-left">
          <span className="block">The road belongs</span>
          <span className="mt-2 block font-light tracking-tight text-fg-softer sm:mt-3">
            to those who arrive.
          </span>
        </h1>
        <p className="animate-fade-up mx-auto mt-10 max-w-2xl text-center text-[15px] font-light leading-[1.75] text-fg-soft opacity-0 [animation-delay:200ms] sm:mx-0 sm:text-left sm:text-[17px]">
          A hand-selected fleet, concierge delivery, and transparent pricing—engineered for guests
          who expect silence, precision, and zero friction.
        </p>

        <div className="animate-fade-up mt-16 opacity-0 [animation-delay:280ms] sm:mt-20">
          <SearchBar />
        </div>

        <dl className="animate-fade-up mt-24 grid grid-cols-2 gap-10 border-t border-line pt-16 opacity-0 [animation-delay:360ms] sm:grid-cols-4 sm:gap-12 sm:pt-20">
          {[
            ['4.9', 'Guest rating', 'Verified trips'],
            ['48', 'Markets', 'Same-day handoff'],
            ['12m', 'Pickup', 'Curbside or valet'],
            ['0', 'Hidden fees', 'All-in nightly'],
          ].map(([stat, label, hint]) => (
            <div key={label} className="text-center sm:text-left">
              <dt className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {stat}
              </dt>
              <dd className="mt-3 text-[13px] font-medium tracking-wide text-fg-soft">{label}</dd>
              <dd className="mt-1 text-xs font-normal text-accent-muted">{hint}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
