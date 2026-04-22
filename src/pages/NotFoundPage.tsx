import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:px-6 lg:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-muted">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
        This page took a wrong turn.
      </h1>
      <p className="mt-4 max-w-md text-[14px] font-light leading-relaxed text-fg-softer">
        The link may be outdated, or the route never existed. Let us get you back on pavement.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        <Link
          to="/"
          className="btn-solid inline-flex h-11 items-center justify-center px-8 text-[13px]"
        >
          Return home
        </Link>
        <Link
          to="/fleet"
          className="inline-flex h-11 items-center justify-center rounded-md border border-line px-7 text-[13px] font-medium text-fg-soft transition duration-300 ease-out hover:border-fg/20 hover:bg-fg/5"
        >
          Browse fleet
        </Link>
      </div>
    </main>
  )
}
