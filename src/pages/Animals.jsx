import { useCallback, useEffect, useState } from 'react'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import { getAnimals, updateAnimalStatus } from '../lib/api.js'
import { STATUS } from '../lib/constants.js'

const STATUS_OPTIONS = [STATUS.NEW, STATUS.IN_HANDLING, STATUS.IN_CARE, STATUS.READY]

function serial(id) {
  return String(id).padStart(3, '0')
}

function formatDateTime(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

function formatDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

function animalLabel(animal) {
  return animal.nama ? `${animal.jenis} · ${animal.nama}` : animal.jenis
}

export default function Animals() {
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingId, setSavingId] = useState(null)
  const [rowError, setRowError] = useState('')

  const loadAnimals = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAnimals()
      setAnimals(data)
    } catch (err) {
      setError(err.message || 'Data hewan gagal dimuat.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAnimals()
  }, [loadAnimals])

  async function changeStatus(animal, status) {
    if (status === animal.status) return

    setSavingId(animal.id)
    setRowError('')
    try {
      await updateAnimalStatus(animal.id, status)
      const now = new Date().toISOString()
      setAnimals((current) =>
        current.map((item) =>
          item.id === animal.id ? { ...item, status, updated_at: now } : item,
        ),
      )
    } catch (err) {
      setRowError(err.message || 'Status gagal diperbarui. Coba lagi.')
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-2">
        <h1 className="font-display text-2xl font-bold tracking-tight">Daftar hewan</h1>
        <Button variant="secondary" size="sm" onClick={loadAnimals} disabled={loading}>
          {loading ? 'Memuat…' : 'Muat ulang'}
        </Button>
      </div>

      <p className="mt-3 max-w-prose text-sm text-muted">
        Semua laporan warga dan status terakhirnya. Ubah status di kolom kanan; waktu pembaruan
        ikut berubah.
      </p>

      {rowError ? (
        <div role="alert" className="mt-3 border border-stamp bg-card p-3">
          <p className="text-sm text-stamp">{rowError}</p>
        </div>
      ) : null}

      {loading ? (
        <p className="mt-4 text-sm text-muted">Memuat daftar hewan…</p>
      ) : error ? (
        <div className="mt-4 border border-stamp bg-card p-3">
          <p className="text-sm text-stamp">{error}</p>
          <Button className="mt-3" size="sm" variant="secondary" onClick={loadAnimals}>
            Coba lagi
          </Button>
        </div>
      ) : animals.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Belum ada hewan yang tercatat.</p>
      ) : (
        <>
          <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-muted">
            {animals.length} hewan tercatat
          </p>

          <div className="mt-2 grid gap-3 md:hidden">
            {animals.map((animal) => (
              <article key={animal.id} className="flex flex-col border border-rule bg-card">
                <div className="flex items-center justify-between border-b border-rule bg-strip px-3 py-1.5">
                  <span className="font-display text-xs font-bold text-ink">
                    No. {serial(animal.id)}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                    {formatDateTime(animal.updated_at)}
                  </span>
                </div>

                <div className="p-3">
                  <div className="flex gap-3">
                    <div className="h-14 w-14 shrink-0 border border-rule bg-strip">
                      {animal.foto_url ? (
                        <img
                          src={animal.foto_url}
                          alt={`Foto ${animalLabel(animal)}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center text-center font-display text-[7px] uppercase tracking-[0.1em] text-muted">
                          foto
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{animalLabel(animal)}</p>
                      <p className="mt-1 text-xs text-muted">
                        {animal.laporan?.lokasi ?? 'Lokasi tidak tercatat'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                    <Badge date={formatDate(animal.updated_at)}>{animal.status}</Badge>
                    <select
                      aria-label={`Ubah status ${animalLabel(animal)}`}
                      value={animal.status}
                      disabled={savingId === animal.id}
                      onChange={(event) => changeStatus(animal, event.target.value)}
                      className="border border-rule bg-card px-2 py-1.5 text-[11px] text-ink disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  {savingId === animal.id ? (
                    <p className="mt-2 text-[11px] text-muted">Menyimpan status…</p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-3 hidden overflow-x-auto border border-rule bg-card md:block">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-strip text-left">
                  {['No', 'Hewan', 'Lokasi', 'Status', 'Ubah status'].map((heading) => (
                    <th
                      key={heading}
                      className="border-b border-rule px-3 py-2 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-muted"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {animals.map((animal) => (
                  <tr key={animal.id} className="border-b border-rule last:border-b-0 align-top">
                    <td className="w-12 px-3 py-2.5 font-display text-xs tabular-nums text-muted">
                      {serial(animal.id)}
                    </td>
                    <td className="w-52 px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 shrink-0 border border-rule bg-strip">
                          {animal.foto_url ? (
                            <img
                              src={animal.foto_url}
                              alt={`Foto ${animalLabel(animal)}`}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="flex h-full items-center justify-center font-display text-[6px] uppercase tracking-[0.08em] text-muted">
                              foto
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="block whitespace-nowrap font-medium">
                            {animalLabel(animal)}
                          </span>
                          <span className="mt-0.5 block whitespace-nowrap text-[10px] tabular-nums text-muted">
                            Diperbarui {formatDateTime(animal.updated_at)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs">
                      {animal.laporan?.lokasi ?? 'Tidak tercatat'}
                    </td>
                    <td className="w-40 whitespace-nowrap px-3 py-2.5">
                      <Badge>{animal.status}</Badge>
                    </td>
                    <td className="px-3 py-2.5">
                      <select
                        aria-label={`Ubah status ${animalLabel(animal)}`}
                        value={animal.status}
                        disabled={savingId === animal.id}
                        onChange={(event) => changeStatus(animal, event.target.value)}
                        className="w-full max-w-[13rem] border border-rule bg-card px-2 py-1.5 text-[11px] text-ink disabled:opacity-50"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      {savingId === animal.id ? (
                        <span className="mt-1 block text-[10px] text-muted">Menyimpan…</span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
