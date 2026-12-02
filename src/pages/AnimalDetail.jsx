import { Link } from 'react-router-dom'

export default function AnimalDetail() {
  return (
    <section>
      <h1 className="text-2xl font-extrabold tracking-tight text-ink">Detail Hewan</h1>
      <p className="mt-2 text-sm text-ink/70">
        Halaman ini akan dibangun pada Fase 1 (US-06 &amp; US-07).
      </p>
      <Link to="/katalog" className="mt-4 inline-block text-sm font-semibold text-brand-700">
        Kembali ke katalog
      </Link>
    </section>
  )
}
