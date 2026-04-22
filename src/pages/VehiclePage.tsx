import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getVehicleById } from '../data/fleet'

export function VehiclePage() {
  const { vehicleId } = useParams<{ vehicleId: string }>()
  const car = vehicleId ? getVehicleById(vehicleId) : undefined
  const [activeImage, setActiveImage] = useState<string | null>(null)

  const hero = car?.image
  const thumbs = useMemo(() => {
    if (!car) return []
    return [car.image, ...car.gallery]
  }, [car])

  if (!vehicleId) {
    return <Navigate to="/fleet" replace />
  }

  if (!car) {
    return (
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-line bg-surface-2/90 p-10 text-center sm:p-12">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Vehicle not found
          </h1>
          <p className="mt-3 text-[13px] font-light text-fg-softer">
            This model may have rotated out of the market. Browse current availability.
          </p>
          <Link
            to="/fleet"
            className="btn-solid mt-8 inline-flex h-11 items-center justify-center px-6"
          >
            Back to fleet
          </Link>
        </div>
      </main>
    )
  }

  const displayImage = activeImage ?? hero

  return (
    <main className="pb-24 pt-[80px] sm:pt-[88px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className="flex flex-wrap items-center gap-2 py-5 text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition hover:text-fg-soft">
            Home
          </Link>
          <span aria-hidden className="text-fg-softer">
            /
          </span>
          <Link to="/fleet" className="transition hover:text-fg-soft">
            Fleet
          </Link>
          <span aria-hidden className="text-fg-softer">
            /
          </span>
          <span className="text-fg-soft">{car.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:gap-12">
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-card">
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${car.accent}`} />
              <img
                src={displayImage}
                alt={`${car.name} — exterior`}
                className="relative aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
              />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-2.5">
              {thumbs.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(src)}
                  className={`relative overflow-hidden rounded-md border transition ${
                    displayImage === src
                      ? 'border-fg/40 ring-1 ring-fg/20'
                      : 'border-line hover:border-fg/20'
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={src} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent-muted">
              {car.category}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {car.name}
            </h1>
            <p className="mt-2 text-[13px] font-light text-fg-softer">
              {car.year} · {car.description}
            </p>
            <div className="mt-6 rounded-xl border border-line bg-surface-2/90 p-5 backdrop-blur">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-softer">From</p>
              <p className="mt-1 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                ${car.priceFrom}
                <span className="text-base font-normal font-sans text-fg-softer"> / night</span>
              </p>
              <p className="mt-3 text-[11px] font-light leading-relaxed text-fg-softer">
                Taxes, coverage, and mileage shown at checkout. Holds are refundable within 24 hours.
              </p>
              <Link
                to={`/book/${car.id}`}
                className="btn-solid mt-5 flex h-11 w-full items-center justify-center text-[13px]"
              >
                Book this vehicle
              </Link>
              <Link
                to="/fleet"
                className="mt-2 flex h-11 w-full items-center justify-center rounded-md border border-line text-[13px] font-medium text-fg-soft transition duration-300 ease-out hover:border-fg/20 hover:bg-canvas"
              >
                Compare others
              </Link>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-2.5">
              {car.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-line bg-canvas px-3.5 py-2.5"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-fg-softer">
                    {s.label}
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium text-fg">{s.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <section className="mt-14 border-t border-line pt-14 sm:mt-16 sm:pt-16">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Inside the experience
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {car.paragraphs.map((p, i) => (
              <p key={i} className="text-[14px] font-light leading-relaxed text-fg-soft">
                {p}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="rounded-2xl border border-line bg-surface-2/80 p-7">
            <h3 className="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
              Highlights
            </h3>
            <ul className="mt-4 space-y-2.5">
              {car.specs.map((s) => (
                <li key={s} className="flex items-center gap-2.5 text-[13px] text-fg-soft">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-fg" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-surface-2/80 p-7">
            <h3 className="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
              Included equipment
            </h3>
            <ul className="mt-4 space-y-2.5">
              {car.equipment.map((e) => (
                <li key={e} className="flex items-start gap-2.5 text-[13px] font-light text-fg-soft">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-fg-softer" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  )
}
