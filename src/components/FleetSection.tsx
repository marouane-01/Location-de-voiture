import { Link } from 'react-router-dom'
import { fleet } from '../data/fleet'
import { VehicleCard } from './VehicleCard'

export function FleetSection() {
  return (
    <section id="fleet" className="relative border-t border-line bg-surface py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent-muted">
              The collection
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
              Vehicles chosen for presence, not volume.
            </h2>
          </div>
          <p className="max-w-md text-[14px] font-light leading-relaxed text-fg-soft lg:text-right">
            Every model is inspected, detailed, and updated seasonally. Request a swap mid-trip—we
            orchestrate it quietly.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {fleet.slice(0, 4).map((car) => (
            <VehicleCard key={car.id} car={car} layout="horizontal" />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-canvas px-5 py-2.5 text-[13px] font-medium text-fg transition hover:border-fg/20 hover:bg-fg/5"
          >
            View full catalog
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12h14m0 0-6-6m6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
