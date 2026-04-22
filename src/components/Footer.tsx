import { Link } from 'react-router-dom'

const footerColumns = [
  {
    title: 'Product',
    items: [
      { label: 'Fleet', to: '/fleet' },
      { label: 'Corporate', to: '/book' },
      { label: 'Insurance', to: '/fleet' },
      { label: 'Gift drives', to: '/book' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About', to: '/#experience' },
      { label: 'Careers', to: '/' },
      { label: 'Press', to: '/' },
      { label: 'Sustainability', to: '/' },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Help center', to: '/fleet' },
      { label: 'Roadside', to: '/book' },
      { label: 'Member terms', to: '/book' },
      { label: 'Contact', to: '/book' },
    ],
  },
] as const

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink pb-10 pt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-fg/10 bg-canvas text-xs font-semibold tracking-tight text-fg">
                V
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-fg">
                Velora
              </span>
            </Link>
            <p className="mt-4 text-[13px] font-light leading-relaxed text-fg-softer">
              Premium car rental with human orchestration. Built for guests who notice the quiet
              details.
            </p>
            <div className="mt-6 flex gap-2">
              {(
                [
                  { slug: 'in', label: 'Velora on LinkedIn' },
                  { slug: 'x', label: 'Velora on X' },
                  { slug: 'ig', label: 'Velora on Instagram' },
                ] as const
              ).map(({ slug, label }) => (
                <a
                  key={slug}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-[10px] font-semibold uppercase tracking-wider text-fg-softer transition hover:border-fg/15 hover:text-fg-soft"
                  aria-label={label}
                >
                  {slug}
                </a>
              ))}
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-10 sm:grid-cols-3 lg:max-w-xl">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fg-softer">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="text-[13px] font-light text-fg-soft transition hover:text-fg"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 text-[11px] text-fg-softer sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Velora Motor Club. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <a href="#" className="transition hover:text-fg-soft">
              Privacy
            </a>
            <a href="#" className="transition hover:text-fg-soft">
              Cookies
            </a>
            <a href="#" className="transition hover:text-fg-soft">
              Accessibility
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
