import { Link } from 'react-router-dom'
import type { FleetVehicle } from '../data/fleet'

type Props = {
  car: FleetVehicle
  layout?: 'horizontal' | 'vertical'
}

export function VehicleCard({ car, layout = 'horizontal' }: Props) {
  const isVertical = layout === 'vertical'

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-card transition-[box-shadow,transform,border-color] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_36px_100px_rgba(0,0,0,0.12)] ${
        isVertical ? 'flex flex-col' : ''
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-tr ${car.accent} opacity-40`} />
      <div
        className={
          isVertical
            ? 'relative flex flex-1 flex-col'
            : 'relative grid gap-0 lg:grid-cols-[1.12fr_1fr]'
        }
      >
        <Link
          to={`/vehicles/${car.id}`}
          className={`relative block overflow-hidden bg-ink/30 ${isVertical ? 'aspect-[16/10]' : 'aspect-[16/10] lg:aspect-auto lg:min-h-[248px]'}`}
        >
          <img
            src={car.image}
            alt={`${car.name} — ${car.category}`}
            className="h-full w-full object-cover transition duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-95 lg:bg-gradient-to-r" />
          <span className="absolute left-3 top-3 rounded-sm border border-fg/10 bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-fg-soft backdrop-blur-md">
            {car.category}
          </span>
        </Link>

        <div className={`relative flex flex-col ${isVertical ? 'p-5' : 'justify-between p-6 sm:p-7'}`}>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
              <Link
                to={`/vehicles/${car.id}`}
                className="transition duration-300 ease-out hover:text-fg-soft"
              >
                {car.name}
              </Link>
            </h3>
            <p className="mt-2 text-[13px] font-light leading-relaxed text-fg-soft">{car.tagline}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {car.specs.map((s) => (
                <li
                  key={s}
                  className="rounded-sm border border-line bg-canvas px-2.5 py-1 text-[11px] font-medium text-fg-soft"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-5">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-fg-softer">From</p>
              <p className="mt-0.5 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                ${car.priceFrom}
                <span className="text-sm font-normal text-fg-softer"> / night</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to={`/vehicles/${car.id}`}
                className="inline-flex items-center justify-center rounded-md border border-line bg-transparent px-3.5 py-2 text-[13px] font-medium text-fg-soft transition duration-300 ease-out hover:border-fg/20 hover:bg-fg/5 hover:text-fg"
              >
                Details
              </Link>
              <Link
                to={`/book/${car.id}`}
                className="btn-solid inline-flex items-center justify-center px-3.5 py-2 text-[13px]"
              >
                Reserve
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
