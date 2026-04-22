import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../theme/useTheme'

const hashLinks = [
  { to: '/#experience', label: 'Experience' },
  { to: '/#process', label: 'How it works' },
  { to: '/#stories', label: 'Stories' },
] as const

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3.5 py-2 text-[13px] font-medium tracking-wide transition duration-300 ease-out ${
      isActive ? 'bg-fg/10 text-fg' : 'text-fg-soft hover:bg-fg/5 hover:text-fg'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-500 ease-out ${
        scrolled
          ? 'border-b border-line bg-ink/80 shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-2xl backdrop-saturate-150'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-3 px-5 sm:h-[68px] sm:px-8 lg:px-12">
        <Link to="/" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-fg/10 bg-canvas text-xs font-semibold tracking-tighter text-fg transition duration-300 ease-out group-hover:border-fg/20 group-hover:bg-fg/5">
            V
          </span>
          <div className="min-w-0 leading-none">
            <span className="font-display text-[15px] font-semibold tracking-tight text-fg sm:text-base">
              Velora
            </span>
            <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.2em] text-fg-softer sm:block">
              Motor Club
            </span>
          </div>
        </Link>

        <nav className="hidden min-w-0 items-center gap-0.5 md:flex" aria-label="Primary">
          <NavLink to="/fleet" end className={navLinkClass}>
            Vehicles
          </NavLink>
          {hashLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3.5 py-2 text-[13px] font-medium tracking-wide text-fg-soft transition duration-300 ease-out hover:bg-fg/5 hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-canvas text-fg transition duration-300 ease-out hover:border-fg/15 hover:bg-fg/5"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M21 14.5A8.5 8.5 0 0111.5 3 6.5 6.5 0 1021 14.5z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
          <Link
            to="/book"
            className="hidden rounded-md border border-transparent px-3 py-2 text-[13px] font-medium text-fg-soft transition duration-300 ease-out hover:text-fg lg:inline-flex"
          >
            Sign in
          </Link>
          <Link
            to="/fleet"
            className="btn-solid inline-flex items-center justify-center px-4 py-2 text-[13px] active:scale-[0.99]"
          >
            Shop vehicles
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-canvas text-fg transition duration-300 ease-out hover:bg-fg/5 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M5 7h14M5 12h14M5 17h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 top-[64px] z-40 bg-ink/98 backdrop-blur-2xl transition-opacity duration-300 ease-out md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex flex-col px-6 py-10" aria-label="Mobile">
          <button
            type="button"
            onClick={() => {
              toggleTheme()
              setMenuOpen(false)
            }}
            className="mb-6 flex items-center justify-between rounded-md border border-line bg-canvas px-4 py-3 text-left text-sm text-fg"
          >
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            <span className="text-fg-softer">→</span>
          </button>
          <NavLink
            to="/fleet"
            className="border-b border-line py-4 text-lg font-medium text-fg transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            Vehicles
          </NavLink>
          {hashLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="border-b border-line py-4 text-lg font-medium text-fg-soft transition-colors duration-300 hover:text-fg"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/book"
            className="mt-8 rounded-md border border-line py-3 text-center text-sm font-medium text-fg transition-colors duration-300 hover:bg-fg/5"
            onClick={() => setMenuOpen(false)}
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  )
}
