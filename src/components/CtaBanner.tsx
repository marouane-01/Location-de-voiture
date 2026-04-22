import { Link } from 'react-router-dom'

export function CtaBanner() {
  return (
    <section className="border-t border-line pb-24 pt-4 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-2 px-8 py-12 sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -left-16 top-0 h-56 w-56 rounded-full bg-canvas blur-[90px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-accent/10 blur-[100px]"
            aria-hidden
          />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl lg:text-[2.25rem] lg:leading-snug">
                Ready when you are—staging begins the moment you reserve.
              </h2>
              <p className="mt-3 text-[13px] font-light text-fg-softer">
                Join 18,000 members. No subscription required for your first drive.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center lg:w-auto">
              <Link
                to="/book"
                className="btn-solid inline-flex h-11 flex-1 items-center justify-center px-6 text-[13px] lg:flex-none"
              >
                Check dates
              </Link>
              <Link
                to="/fleet"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-md border border-line px-6 text-[13px] font-medium text-fg-soft transition duration-300 ease-out hover:border-fg/20 hover:bg-fg/5 lg:flex-none"
              >
                Browse fleet
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
