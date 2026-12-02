import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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

  return (
    <div className="space-y-12">
      <section className="rounded-3xl bg-white px-5 py-10 shadow-sm sm:px-10 sm:py-14">
        <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          Prototype dengan data simulasi
        </p>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          Bantu hewan terlantar menemukan rumah yang aman.
        </h1>
        <p className="mt-3 max-w-xl text-base text-ink/70">
          PawCare menghubungkan masyarakat pelapor, relawan lapangan, dan calon adopter dalam
          satu alur: lapor, pantau status, lalu adopsi.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button as={Link} to="/lapor">
            Laporkan Hewan
          </Button>
          <Button as={Link} to="/katalog" variant="secondary">
            Lihat Hewan untuk Diadopsi
          </Button>
        </div>
      </section>

      <section aria-labelledby="ringkasan-data">
        <h2 id="ringkasan-data" className="text-lg font-bold text-ink">
          Ringkasan data
        </h2>

        {loading ? (
          <p className="mt-3 text-sm text-ink/60">Memuat data…</p>
        ) : error ? (
          <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-700">{error}</p>
            <Button className="mt-3" size="sm" variant="secondary" onClick={loadAnimals}>
              Coba lagi
            </Button>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-ink/10 bg-white p-4">
              <p className="text-3xl font-extrabold text-brand-700">{animals.length}</p>
              <p className="mt-1 text-sm text-ink/70">Hewan terdata</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white p-4">
              <p className="text-3xl font-extrabold text-brand-700">{readyCount}</p>
              <p className="mt-1 text-sm text-ink/70">Siap diadopsi</p>
            </div>
          </div>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: 'Lapor cepat',
            body: 'Isi kondisi hewan terlantar dan unggah foto lewat HP.',
          },
          {
            title: 'Status transparan',
            body: 'Relawan memperbarui penanganan dari Baru sampai Siap Diadopsi.',
          },
          {
            title: 'Ajukan adopsi',
            body: 'Pilih hewan dari katalog lalu kirim data pengajuan adopsi.',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-ink/10 bg-white p-4">
            <h3 className="text-sm font-bold text-ink">{item.title}</h3>
            <p className="mt-1 text-sm text-ink/70">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
