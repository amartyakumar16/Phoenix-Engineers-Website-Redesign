import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { company } from '../../data/company.js'

const links = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/projects', label: 'Projects' },
  { to: '/clients', label: 'Clients' },
  { to: '/contact', label: 'Contact' },
]

/** Sticky nav — compresses + gains shadow after scroll; quote CTA always visible — PRD §5.1/§8. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-tan bg-white/95 backdrop-blur transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_10px_30px_-18px_rgba(23,21,15,0.35)]' : ''
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[padding] duration-200 md:px-8 ${
          scrolled ? 'py-3' : 'py-4'
        }`}
        aria-label="Main"
      >
        <Link to="/" className="flex items-center gap-3 text-graphite focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-ember">
            <FlameIcon />
          </span>
          <span className="flex flex-col leading-[1.05]">
            <span className="font-display text-[17px] font-bold tracking-[0.02em] md:text-[19px]">
              {company.name}
            </span>
            <span className="mt-0.5 text-[10.5px] tracking-[0.24em] text-[#8E8674]">{company.tagline}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 text-[14.5px] font-medium lg:flex">
          {links.slice(0, 5).map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `py-1.5 transition-colors hover:text-ember ${isActive ? 'text-ember' : 'text-[#4A4436]'}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              className="rounded-md bg-ember px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#C93518]"
            >
              Get a Quote
            </Link>
          </li>
        </ul>

        {/* Mobile: persistent quote button + hamburger — PRD §9. */}
        <div className="flex items-center gap-3 lg:hidden">
          <Link to="/contact" className="rounded-md bg-ember px-4 py-2 text-sm font-semibold text-white">
            Get a Quote
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-tan text-graphite"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-tan bg-white px-6 py-4 lg:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `block border-b border-tan/60 py-3.5 font-medium ${isActive ? 'text-ember' : 'text-[#4A4436]'}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

const FlameIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#F4F1EA" aria-hidden="true" className="origin-[50%_85%] animate-flame motion-reduce:animate-none">
    <path d="M12 2c1.2 4 5.5 5.2 5.5 10.2a5.5 5.5 0 0 1-11 0c0-2.6 1.4-4.7 3-6.3.1 1.9.6 3.1 2 4.1-.6-2.9-.1-5.8.5-8z" />
  </svg>
)
