import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-ink/10 bg-white/60">
        <div className="mx-auto max-w-5xl px-4 py-6 text-xs text-ink/60">
          <p className="font-semibold text-ink/70">PawCare Community</p>
          <p className="mt-1">
            Prototype dengan data simulasi. Belum untuk penggunaan produksi.
          </p>
        </div>
      </footer>
    </div>
  )
}
