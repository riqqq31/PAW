import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/lapor', label: 'Lapor' },
  { to: '/hewan', label: 'Hewan' },
  { to: '/katalog', label: 'Katalog' },
]

function linkClass({ isActive }) {
  return [
    'block px-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors',
    isActive
      ? 'text-ink underline decoration-forest decoration-2 underline-offset-4'
      : 'text-muted hover:text-ink',
  ].join(' ')
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-paper/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-2.5"
        aria-label="Navigasi utama"
      >
        <Link to="/" className="font-display text-lg font-bold tracking-tight text-ink">
          PawCare
        </Link>

        <button
          type="button"
          className="border border-rule px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink sm:hidden"
          aria-expanded={open}
          aria-controls="menu-utama"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>

        <ul className="hidden items-center gap-1 sm:flex">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {open ? (
        <ul id="menu-utama" className="border-t border-rule px-4 py-2 sm:hidden">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  )
}
