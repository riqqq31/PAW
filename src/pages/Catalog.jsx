import { useCallback, useEffect, useState } from 'react'
import AnimalCard from '../components/AnimalCard.jsx'
import Button from '../components/Button.jsx'
import { getReadyAnimals } from '../lib/api.js'

export default function Catalog() {
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAnimals = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getReadyAnimals()
      setAnimals(data)
    } catch (err) {
      setError(err.message || 'Katalog gagal dimuat.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAnimals()
  }, [loadAnimals])

  return (
    <div>
      <div className="border-b-2 border-ink pb-2">
        <h1 className="font-display text-2xl font-bold tracking-tight">Katalog adopsi</h1>
      </div>

      <p className="mt-3 max-w-prose text-sm text-muted">
        Hanya hewan yang sudah berstatus Siap Diadopsi. Buka detail untuk mengenal hewan dan
        mengajukan adopsi.
      </p>

      {loading ? (
        <p className="mt-4 text-sm text-muted">Memuat katalog adopsi…</p>
      ) : error ? (
        <div className="mt-4 border border-stamp bg-card p-3">
          <p className="text-sm text-stamp">{error}</p>
          <Button className="mt-3" size="sm" variant="secondary" onClick={loadAnimals}>
            Coba lagi
          </Button>
        </div>
      ) : animals.length === 0 ? (
        <div className="mt-4 border border-rule bg-card p-4">
          <p className="text-sm text-muted">Belum ada hewan yang tersedia untuk diadopsi.</p>
        </div>
      ) : (
        <>
          <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-muted">
            {animals.length} hewan siap diadopsi
          </p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {animals.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
