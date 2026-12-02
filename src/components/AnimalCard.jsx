import { Link } from 'react-router-dom'
import Badge from './Badge.jsx'

export default function AnimalCard({ animal }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
      <div className="aspect-[4/3] w-full bg-brand-50">
        {animal.foto_url ? (
          <img
            src={animal.foto_url}
            alt={`Foto ${animal.nama ?? animal.jenis}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl" aria-hidden="true">
            🐾
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{animal.status}</Badge>
          <span className="text-xs font-medium text-ink/60">
            {animal.jenis} · {animal.usia ?? 'Belum diketahui'}
          </span>
        </div>

        <h3 className="text-base font-bold text-ink">{animal.nama ?? animal.jenis}</h3>
        <p className="line-clamp-2 text-sm text-ink/70">{animal.deskripsi}</p>

        <Link
          to={`/katalog/${animal.id}`}
          className="mt-auto inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  )
}
