import { Link } from 'react-router-dom'
import Badge from './Badge.jsx'

function serial(id) {
  return String(id).padStart(3, '0')
}

function stampDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export default function AnimalCard({ animal }) {
  const lokasi = animal.laporan?.lokasi

  return (
    <article className="flex flex-col border border-rule bg-card">
      <div className="flex items-center justify-between border-b border-rule bg-strip px-3 py-1.5">
        <span className="font-display text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
          Kartu hewan
        </span>
        <span className="font-display text-xs font-bold text-ink">No. {serial(animal.id)}</span>
      </div>

      <div className="flex gap-3 p-3">
        <div className="h-20 w-20 shrink-0 border border-rule bg-strip">
          {animal.foto_url ? (
            <img
              src={animal.foto_url}
              alt={`Foto ${animal.nama ?? animal.jenis}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full items-center justify-center px-1 text-center font-display text-[8px] uppercase tracking-[0.14em] text-muted">
              foto hewan
            </span>
          )}
        </div>

        <dl className="grid min-w-0 flex-1 grid-cols-[64px_1fr] content-start">
          <dt className="border-b border-dotted border-rule py-1 text-[9px] uppercase tracking-[0.1em] text-muted">
            Hewan
          </dt>
          <dd className="truncate border-b border-dotted border-rule py-1 pl-2 text-xs font-medium">
            {animal.nama ?? animal.jenis}
          </dd>

          <dt className="border-b border-dotted border-rule py-1 text-[9px] uppercase tracking-[0.1em] text-muted">
            Usia
          </dt>
          <dd className="truncate border-b border-dotted border-rule py-1 pl-2 text-xs">
            {animal.usia ?? 'Belum diketahui'}
          </dd>

          <dt className="py-1 text-[9px] uppercase tracking-[0.1em] text-muted">Lokasi</dt>
          <dd className="break-words py-1 pl-2 text-xs leading-snug">
            {lokasi ?? 'Tidak tercatat'}
          </dd>
        </dl>
      </div>

      <p className="line-clamp-2 px-3 pb-2 text-xs text-muted">{animal.deskripsi}</p>

      <div className="mt-auto flex items-end justify-between gap-3 px-3 pb-3">
        <Badge date={stampDate(animal.updated_at)}>{animal.status}</Badge>
        <Link
          to={`/katalog/${animal.id}`}
          className="text-xs font-semibold text-forest underline decoration-forest/40 underline-offset-4 hover:decoration-forest"
        >
          Lihat detail
        </Link>
      </div>
    </article>
  )
}
