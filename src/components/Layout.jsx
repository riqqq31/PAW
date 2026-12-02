import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-7">
        <Outlet />
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto max-w-4xl px-4 py-5 text-xs text-muted">
          <p className="font-display font-bold text-ink">PawCare Community</p>
          <p className="mt-1">Prototype dengan data simulasi. Belum untuk penggunaan produksi.</p>
        </div>
      </footer>
    </div>
  )
}
