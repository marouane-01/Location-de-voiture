import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { VehicleCard } from '../components/VehicleCard'
import { fleet, fleetCategories } from '../data/fleet'

export function FleetPage() {
  const [category, setCategory] = useState<string>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return fleet.filter((v) => {
      const catOk = category === 'All' || v.category === category
      if (!catOk) return false
      if (!q) return true
      return (
        v.name.toLowerCase().includes(q) ||
        v.tagline.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.specs.some((s) => s.toLowerCase().includes(q))
      )
    })
  }, [category, query])

  return (
    <main className="pt-[80px] sm:pt-[88px]">
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_58%_at_50%_0%,var(--glow-a),transparent_56%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent-muted">Browse</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-5xl">
            Find the drive that matches your itinerary.
          </h1>
          <p className="mt-5 max-w-2xl text-[14px] font-light leading-relaxed text-fg-soft sm:text-[15px]">
            Filter by body style, compare nightly rates, and open a detail page for full specs.
            Every vehicle is Velora Certified and staged before handoff.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setCategory('All')}
              className={`rounded-md px-3.5 py-2 text-[13px] font-medium transition duration-300 ease-out ${
                category === 'All'
                  ? 'btn-solid border border-transparent'
                  : 'border border-line bg-surface-2 text-fg-soft hover:border-fg/15 hover:text-fg'
              }`}
            >
              All
            </button>
            {fleetCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-md px-3.5 py-2 text-[13px] font-medium transition duration-300 ease-out ${
                  category === c
                    ? 'btn-solid border border-transparent'
                    : 'border border-line bg-surface-2 text-fg-soft hover:border-fg/15 hover:text-fg'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative w-full lg:max-w-sm">
            <span className="sr-only">Search fleet</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by model, spec, or keyword…"
              className="h-11 w-full rounded-md border border-line bg-canvas pl-10 pr-3.5 text-[13px] text-fg placeholder:text-fg-softer outline-none transition focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
            />
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" strokeWidth="1.5" />
              <path d="M20 20l-3-3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-line bg-surface-2/80 px-8 py-14 text-center">
            <p className="font-display text-xl font-semibold tracking-tight text-fg">No matches yet.</p>
            <p className="mt-2 text-[13px] font-light text-fg-softer">Try another keyword or clear filters.</p>
            <button
              type="button"
              className="mt-6 text-[13px] font-medium text-fg underline decoration-fg/25 underline-offset-4 hover:decoration-fg"
              onClick={() => {
                setCategory('All')
                setQuery('')
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((car) => (
              <VehicleCard key={car.id} car={car} layout="vertical" />
            ))}
          </div>
        )}

        <p className="mt-12 text-center text-[12px] font-light text-fg-softer">
          Need a multi-vehicle motorcade or airport meet?{' '}
          <Link to="/book" className="font-medium text-fg underline decoration-fg/25 underline-offset-4 hover:decoration-fg">
            Start a custom booking
          </Link>
          .
        </p>
      </section>
    </main>
  )
}
