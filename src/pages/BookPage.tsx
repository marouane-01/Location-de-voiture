import type { FormEvent } from 'react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import type { FleetVehicle } from '../data/fleet'
import { fleet, getVehicleById } from '../data/fleet'

const locations = ['New York', 'Los Angeles', 'Miami', 'Chicago', 'London', 'Dubai'] as const

export function BookPage() {
  const { vehicleId } = useParams()
  const navigate = useNavigate()
  const [localSelected, setLocalSelected] = useState('')
  const urlVehicle = vehicleId ? getVehicleById(vehicleId) : undefined
  const selectedId = urlVehicle && vehicleId ? vehicleId : localSelected
  const selected = useMemo(
    () => (selectedId ? getVehicleById(selectedId) : undefined),
    [selectedId],
  )

  const [pickup, setPickup] = useState<string>(locations[0])
  const [dropoff, setDropoff] = useState('Same as pick-up')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [addons, setAddons] = useState({ coverage: true, seat: false, delivery: false })
  const [submitted, setSubmitted] = useState(false)
  const [confirmation, setConfirmation] = useState<{
    vehicle: FleetVehicle
    email: string
    pickup: string
    start: string
    end: string
    ref: string
  } | null>(null)

  const nights =
    start && end ? Math.max(1, Math.ceil((+new Date(end) - +new Date(start)) / 86400000)) : 0
  const nightly = selected?.priceFrom ?? 0
  const subtotal = nights && nightly ? nights * nightly : 0
  const fees = subtotal ? Math.round(subtotal * 0.12) : 0
  const total = subtotal + fees

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!selected || !start || !end || !fullName || !email) return
    setConfirmation({
      vehicle: selected,
      email,
      pickup,
      start,
      end,
      ref: `VL-${Date.now().toString(36).toUpperCase()}`,
    })
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (vehicleId && !getVehicleById(vehicleId)) {
    return <Navigate to="/book" replace />
  }

  if (submitted && confirmation) {
    return (
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-24 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-line bg-surface-2/95 p-9 text-center shadow-card sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-400">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="mt-5 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Reservation received
          </h1>
          <p className="mt-3 text-[13px] font-light leading-relaxed text-fg-soft">
            We emailed a confirmation to <span className="text-fg">{confirmation.email}</span>.
            A Velora specialist will confirm timing and handoff details within{' '}
            <span className="text-fg">15 minutes</span> during business hours.
          </p>
          <div className="mt-7 rounded-xl border border-line bg-canvas p-5 text-left">
            <p className="text-[13px] font-medium text-fg">{confirmation.vehicle.name}</p>
            <p className="mt-1 text-[12px] font-light text-fg-softer">
              {confirmation.pickup} · {confirmation.start} → {confirmation.end}
            </p>
            <p className="mt-3 text-[11px] text-fg-softer">
              Reference{' '}
              <span className="font-mono text-fg-soft">{confirmation.ref}</span>
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              to={`/vehicles/${confirmation.vehicle.id}`}
              className="inline-flex h-11 items-center justify-center rounded-md border border-line px-5 text-[13px] font-medium text-fg-soft transition duration-300 ease-out hover:border-fg/20 hover:bg-fg/5"
            >
              View vehicle
            </Link>
            <Link
              to="/fleet"
              className="btn-solid inline-flex h-11 items-center justify-center px-6 text-[13px]"
            >
              Book another trip
            </Link>
          </div>
        </div>
      </main>
    )
  }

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
          <span className="text-fg-soft">Book</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
          <form
            onSubmit={onSubmit}
            className="space-y-9 rounded-2xl border border-line bg-surface/50 p-6 shadow-card sm:p-9"
          >
            <header>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                Book your drive
              </h1>
              <p className="mt-3 max-w-xl text-[13px] font-light leading-relaxed text-fg-soft">
                Complete the trip and contact sections. You will review totals before we place a soft
                hold on your card.
              </p>
            </header>

            <section className="space-y-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-muted">
                01 · Vehicle
              </h2>
              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                  Select model
                </span>
                <select
                  value={selectedId}
                  onChange={(e) => {
                    const id = e.target.value
                    if (!id) return
                    setLocalSelected(id)
                    navigate(`/book/${id}`, { replace: true })
                  }}
                  className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                  required
                >
                  <option value="" disabled>
                    Choose a vehicle
                  </option>
                  {fleet.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — from ${v.priceFrom}/night
                    </option>
                  ))}
                </select>
              </label>
            </section>

            <section className="space-y-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-muted">
                02 · Trip
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    Pick-up
                  </span>
                  <select
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                  >
                    {locations.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    Drop-off
                  </span>
                  <select
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                  >
                    <option>Same as pick-up</option>
                    {locations.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    Start date
                  </span>
                  <input
                    type="date"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    End date
                  </span>
                  <input
                    type="date"
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                    required
                  />
                </label>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-muted">
                03 · Driver
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    Full name
                  </span>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                    autoComplete="email"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-softer">
                    Phone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25"
                    autoComplete="tel"
                  />
                </label>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-muted">
                04 · Add-ons
              </h2>
              <div className="space-y-2 rounded-xl border border-line bg-canvas p-3">
                {(
                  [
                    { key: 'coverage' as const, label: 'Velora Plus coverage', hint: 'Zero deductible, priority swap' },
                    { key: 'seat' as const, label: 'Child seat kit', hint: 'Installed before handoff' },
                    { key: 'delivery' as const, label: 'Concierge delivery', hint: 'Within 25mi of hub' },
                  ] as const
                ).map((row) => (
                  <label
                    key={row.key}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-transparent p-2.5 transition hover:border-line hover:bg-canvas"
                  >
                    <input
                      type="checkbox"
                      checked={addons[row.key]}
                      onChange={(e) =>
                        setAddons((a) => ({ ...a, [row.key]: e.target.checked }))
                      }
                      className="mt-0.5 h-4 w-4 rounded border-line bg-transparent accent-white focus:ring-1 focus:ring-accent/30"
                    />
                    <span>
                      <span className="block text-[13px] font-medium text-fg">{row.label}</span>
                      <span className="text-[11px] font-light text-fg-softer">{row.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <button
              type="submit"
              disabled={!selected}
              className="btn-solid flex h-11 w-full items-center justify-center text-[13px] disabled:cursor-not-allowed"
            >
              Review &amp; submit request
            </button>
          </form>

          <aside className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface-2/95 p-5 shadow-card backdrop-blur">
              <h2 className="font-display text-base font-semibold tracking-tight text-fg">
                Trip summary
              </h2>
              {!selected ? (
                <p className="mt-4 text-[13px] font-light text-fg-softer">Select a vehicle to see pricing.</p>
              ) : (
                <>
                  <div className="mt-4 flex gap-3">
                    <img
                      src={selected.image}
                      alt=""
                      className="h-[72px] w-[104px] rounded-md object-cover"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-fg">{selected.name}</p>
                      <p className="text-[11px] text-fg-softer">{selected.category}</p>
                    </div>
                  </div>
                  <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-[13px]">
                    <div className="flex justify-between text-fg-softer">
                      <dt>Nightly rate</dt>
                      <dd className="text-fg">${nightly}</dd>
                    </div>
                    <div className="flex justify-between text-fg-softer">
                      <dt>Nights</dt>
                      <dd className="text-fg">{nights || '—'}</dd>
                    </div>
                    <div className="flex justify-between text-fg-softer">
                      <dt>Subtotal</dt>
                      <dd className="text-fg">{subtotal ? `$${subtotal}` : '—'}</dd>
                    </div>
                    <div className="flex justify-between text-fg-softer">
                      <dt>Taxes &amp; fees (est.)</dt>
                      <dd className="text-fg">{fees ? `$${fees}` : '—'}</dd>
                    </div>
                    <div className="flex justify-between border-t border-line pt-3 text-[13px] font-medium text-fg">
                      <dt>Total (est.)</dt>
                      <dd>{total ? `$${total}` : '—'}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-[10px] font-light leading-relaxed text-fg-softer">
                    Final charges appear after license verification. No payment is captured until you
                    confirm the itinerary.
                  </p>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
