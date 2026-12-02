import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AnimalCard from '../components/AnimalCard.jsx'
import Button from '../components/Button.jsx'
import { getAnimals } from '../lib/api.js'
import { STATUS } from '../lib/constants.js'

export default function Home() {
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAnimals = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAnimals()
      setAnimals(data)
    } catch (err) {
      setError(err.message || 'Data gagal dimuat.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAnimals()
  }, [loadAnimals])

  const readyCount = animals.filter((animal) => animal.status === STATUS.READY).length
  const newCount = animals.filter((animal) => animal.status === STATUS.NEW).length

  const latestUpdate = animals.reduce(
    (latest, animal) => (animal.updated_at > latest ? animal.updated_at : latest),
    '',
  )
  const latestLabel = latestUpdate
    ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
        new Date(latestUpdate),
      )
    : ''

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
        <h1 className="font-display text-2xl font-bold tracking-tight">Kartu hewan</h1>
        <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
          {latestLabel ? `Diperbarui ${latestLabel}` : 'Memuat…'}
        </span>
      </div>

      <p className="mt-3 max-w-prose text-sm text-muted">
        Setiap laporan warga menjadi satu kartu bertanggal. Relawan mencap kartu itu maju, dan
        katalog adopsi hanya menampilkan kartu yang sudah bertanda siap.
      </p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button as={Link} to="/lapor">
          Lapor hewan terlantar
        </Button>
        <Button as={Link} to="/katalog" variant="secondary">
          Lihat katalog adopsi
        </Button>
      </div>

      <dl className="mt-6 grid grid-cols-3 divide-x divide-rule border-y border-rule">
        {[
          { label: 'Terdata', value: animals.length },
          { label: 'Siap diadopsi', value: readyCount },
          { label: 'Belum ditangani', value: newCount },
        ].map((item) => (
          <div key={item.label} className="px-3 py-3">
            <dd className="font-display text-2xl font-bold leading-none">{item.value}</dd>
            <dt className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted">
              {item.label}
            </dt>
          </div>
        ))}
      </dl>

      <h2 className="mt-7 font-display text-base font-bold">Kartu terbaru</h2>

      {loading ? (
        <p className="mt-3 text-sm text-muted">Memuat kartu hewan…</p>
      ) : error ? (
        <div className="mt-3 border border-stamp bg-card p-3">
          <p className="text-sm text-stamp">{error}</p>
          <Button className="mt-3" size="sm" variant="secondary" onClick={loadAnimals}>
            Coba lagi
          </Button>
        </div>
      ) : animals.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Belum ada kartu hewan yang tercatat.</p>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </div>
  )
}
