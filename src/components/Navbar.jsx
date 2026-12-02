import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/lapor', label: 'Lapor' },
  { to: '/hewan', label: 'Daftar Hewan' },
  { to: '/katalog', label: 'Katalog Adopsi' },
]

function linkClass({ isActive }) {
  return [
    'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-brand-50 text-brand-700' : 'text-ink/70 hover:bg-brand-50 hover:text-brand-700',
  ].join(' ')
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3"
        aria-label="Navigasi utama"
      >
        <Link to="/" className="text-lg font-extrabold tracking-tight text-brand-700">
          PawCare
        </Link>

        <button
          type="button"
          className="rounded-lg border border-ink/15 px-3 py-2 text-sm font-medium sm:hidden"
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
        <ul id="menu-utama" className="space-y-1 border-t border-ink/10 px-4 py-3 sm:hidden">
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
