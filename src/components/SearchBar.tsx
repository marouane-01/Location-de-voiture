import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

const field =
  'h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-[13px] text-fg outline-none transition placeholder:text-fg-softer focus:border-accent/50 focus:bg-fg/5 focus:ring-1 focus:ring-accent/30'

export function SearchBar() {
  const navigate = useNavigate()

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    navigate('/fleet')
  }

  return (
    <div
      id="book"
      className="relative rounded-2xl border border-line bg-surface/50 p-4 shadow-card backdrop-blur-xl sm:p-5"
    >
      <form
        className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
        onSubmit={onSubmit}
      >
        <label className="flex flex-col gap-1.5 text-left">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-softer">
            Pick-up
          </span>
          <select className={`${field} cursor-pointer appearance-none`} defaultValue="" aria-label="Pick-up location">
            <option value="" disabled>
              City
            </option>
            <option>New York</option>
            <option>Los Angeles</option>
            <option>Miami</option>
            <option>London</option>
            <option>Dubai</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-left">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-softer">
            Return
          </span>
          <select className={`${field} cursor-pointer appearance-none`} defaultValue="" aria-label="Drop-off location">
            <option value="" disabled>
              Same location
            </option>
            <option>Same location</option>
            <option>New York</option>
            <option>Los Angeles</option>
            <option>Miami</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-left">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-softer">
            Dates
          </span>
          <input
            type="text"
            placeholder="Select range"
            className={field}
            readOnly
            aria-label="Rental dates"
          />
        </label>
        <button
          type="submit"
          className="btn-solid inline-flex h-11 items-center justify-center gap-2 text-[13px] active:scale-[0.99]"
        >
          Search
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M5 12h14m0 0-6-6m6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>
      <p className="relative mt-3.5 text-center text-[11px] font-normal text-fg-softer sm:text-left">
        Free cancellation · No hidden fees · Concierge on every booking
      </p>
    </div>
  )
}
