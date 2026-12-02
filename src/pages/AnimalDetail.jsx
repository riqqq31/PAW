import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import Textarea from '../components/Textarea.jsx'
import { getAnimal, submitAdoption } from '../lib/api.js'
import { STATUS } from '../lib/constants.js'

const EMPTY_FORM = {
  namaLengkap: '',
  kontak: '',
  alamat: '',
  alasan: '',
}

function serial(id) {
  return String(id).padStart(3, '0')
}

function formatDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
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

function validate(form) {
  const errors = {}

  if (!form.namaLengkap.trim()) errors.namaLengkap = 'Nama lengkap wajib diisi.'
  if (!form.kontak.trim()) errors.kontak = 'Email atau nomor HP wajib diisi.'
  if (!form.alamat.trim()) errors.alamat = 'Alamat wajib diisi.'
  if (!form.alasan.trim()) errors.alasan = 'Tulis alasan adopsi.'

  return errors
}

export default function AnimalDetail() {
  const { id } = useParams()

  const [animal, setAnimal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const loadAnimal = useCallback(async () => {
    if (!/^\d+$/.test(String(id))) {
      setAnimal(null)
      setError('')
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')
    try {
      const data = await getAnimal(id)
      setAnimal(data)
    } catch (err) {
      setError(err.message || 'Detail hewan gagal dimuat.')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    loadAnimal()
  }, [loadAnimal])

  function updateField(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: '' }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setSubmitError('')

    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await submitAdoption({
        hewanId: animal.id,
        namaLengkap: form.namaLengkap.trim(),
        kontak: form.kontak.trim(),
        alamat: form.alamat.trim(),
        alasan: form.alasan.trim(),
      })
      setForm(EMPTY_FORM)
      setSuccess(true)
    } catch (err) {
      setSubmitError(err.message || 'Pengajuan gagal dikirim. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <p className="text-sm text-muted">Memuat detail hewan…</p>
  }

  if (error) {
    return (
      <div className="border border-stamp bg-card p-3">
        <p className="text-sm text-stamp">{error}</p>
        <Button className="mt-3" size="sm" variant="secondary" onClick={loadAnimal}>
          Coba lagi
        </Button>
      </div>
    )
  }

  if (!animal || animal.status !== STATUS.READY) {
    return (
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-2xl font-bold tracking-tight">Hewan tidak ditemukan</h1>
        <p className="mt-2 text-sm text-muted">
          Hewan ini tidak ada atau belum siap diadopsi. Kembali ke katalog untuk melihat hewan
          yang tersedia.
        </p>
        <Button as={Link} to="/katalog" className="mt-4">
          Kembali ke katalog
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
        <h1 className="font-display text-2xl font-bold tracking-tight">
          {animal.nama ?? animal.jenis}
        </h1>
        <span className="font-display text-xs font-bold tabular-nums text-muted">
          No. {serial(animal.id)}
        </span>
      </div>

      <article className="mt-4 border border-rule bg-card">
        <div className="flex flex-wrap items-center justify-between gap-1 border-b border-rule bg-strip px-3 py-1.5">
          <span className="font-display text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
            Kartu hewan
          </span>
          <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
            Diperbarui {formatDateTime(animal.updated_at)}
          </span>
        </div>

        <div className="p-3">
          <div className="aspect-[16/10] w-full border border-rule bg-strip">
            {animal.foto_url ? (
              <img
                src={animal.foto_url}
                alt={`Foto ${animal.nama ?? animal.jenis}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="flex h-full items-center justify-center font-display text-[10px] uppercase tracking-[0.16em] text-muted">
                foto hewan
              </span>
            )}
          </div>

          <dl className="mt-3 grid grid-cols-[72px_1fr] content-start">
            <dt className="border-b border-dotted border-rule py-1.5 text-[9px] uppercase tracking-[0.1em] text-muted">
              Jenis
            </dt>
            <dd className="border-b border-dotted border-rule py-1.5 pl-2 text-xs">
              {animal.jenis}
            </dd>

            <dt className="border-b border-dotted border-rule py-1.5 text-[9px] uppercase tracking-[0.1em] text-muted">
              Usia
            </dt>
            <dd className="border-b border-dotted border-rule py-1.5 pl-2 text-xs">
              {animal.usia ?? 'Belum diketahui'}
            </dd>

            <dt className="py-1.5 text-[9px] uppercase tracking-[0.1em] text-muted">Lokasi</dt>
            <dd className="break-words py-1.5 pl-2 text-xs leading-snug">
              {animal.laporan?.lokasi ?? 'Tidak tercatat'}
            </dd>
          </dl>

          <p className="mt-3 border-t border-rule pt-3 text-sm leading-relaxed">
            {animal.deskripsi}
          </p>

          <div className="mt-3">
            <Badge date={formatDate(animal.updated_at)}>{animal.status}</Badge>
          </div>
        </div>
      </article>

      <section className="mt-6">
        <h2 className="font-display text-base font-bold">Ajukan adopsi</h2>
        <p className="mt-1 text-sm text-muted">
          Isi data diri dan alasan adopsi. Pengajuan masuk dengan status Menunggu Verifikasi.
        </p>

        {success ? (
          <div className="mt-3 border border-forest bg-card p-4">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-forest">
              Pengajuan terkirim
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Pengajuanmu untuk {animal.nama ?? animal.jenis} tercatat dengan status{' '}
              <strong>Menunggu Verifikasi</strong>. Relawan akan menghubungi lewat kontak yang
              kamu isi.
            </p>
            <p className="mt-3 text-xs text-muted">
              Prototype dengan data simulasi. Jangan memasukkan data pribadi asli.
            </p>
            <Button as={Link} to="/katalog" className="mt-4" variant="secondary">
              Kembali ke katalog
            </Button>
          </div>
        ) : (
          <form className="mt-3 space-y-4" noValidate onSubmit={handleSubmit}>
            <Input
              id="nama-lengkap"
              label="Nama lengkap"
              placeholder="Nama kamu"
              value={form.namaLengkap}
              error={errors.namaLengkap}
              onChange={updateField('namaLengkap')}
            />

            <Input
              id="kontak"
              label="Email / No. HP"
              placeholder="nama@email.com atau 0812…"
              hint="Prototype dengan data simulasi — jangan masukkan data pribadi asli."
              value={form.kontak}
              error={errors.kontak}
              onChange={updateField('kontak')}
            />

            <Input
              id="alamat"
              label="Alamat"
              placeholder="Alamat tempat tinggal"
              value={form.alamat}
              error={errors.alamat}
              onChange={updateField('alamat')}
            />

            <Textarea
              id="alasan"
              label="Alasan adopsi"
              placeholder="Ceritakan kenapa kamu cocok merawat hewan ini."
              value={form.alasan}
              error={errors.alasan}
              onChange={updateField('alasan')}
            />

            {submitError ? (
              <div role="alert" className="border border-stamp bg-card p-3">
                <p className="text-sm text-stamp">{submitError}</p>
              </div>
            ) : null}

            <Button type="submit" className="w-full sm:w-auto" disabled={submitting}>
              {submitting ? 'Mengirim pengajuan…' : 'Kirim pengajuan'}
            </Button>
          </form>
        )}
      </section>

      <p className="mt-6 text-xs text-muted">
        <Link to="/katalog" className="font-semibold text-forest underline underline-offset-4">
          Kembali ke katalog
        </Link>
      </p>
    </div>
  )
}
