import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import Select from '../components/Select.jsx'
import Textarea from '../components/Textarea.jsx'
import { submitReport, uploadPhoto } from '../lib/api.js'
import { SPECIES } from '../lib/constants.js'

const EMPTY_FORM = {
  jenisHewan: '',
  lokasi: '',
  deskripsi: '',
  namaPelapor: '',
  kontakPelapor: '',
}

const MAX_PHOTO_SIZE = 1024 * 1024

function validate(form) {
  const errors = {}

  if (!form.jenisHewan) errors.jenisHewan = 'Pilih jenis hewan.'
  if (!form.lokasi.trim()) errors.lokasi = 'Lokasi ditemukan wajib diisi.'
  if (!form.deskripsi.trim()) errors.deskripsi = 'Jelaskan kondisi hewan.'
  if (!form.namaPelapor.trim()) errors.namaPelapor = 'Nama pelapor wajib diisi.'
  if (!form.kontakPelapor.trim()) errors.kontakPelapor = 'Kontak pelapor wajib diisi.'

  return errors
}

export default function Report() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [photo, setPhoto] = useState(null)
  const [photoKey, setPhotoKey] = useState(0)
  const [errors, setErrors] = useState({})
  const [photoError, setPhotoError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const fileRef = useRef(null)

  function updateField(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: '' }))
    }
  }

  function handlePhoto(event) {
    const file = event.target.files?.[0] ?? null
    setPhotoError('')

    if (!file) {
      setPhoto(null)
      return
    }

    if (!file.type.startsWith('image/')) {
      setPhoto(null)
      if (fileRef.current) fileRef.current.value = ''
      setPhotoError('Berkas harus berupa gambar (JPG, PNG, atau WEBP).')
      return
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setPhoto(null)
      if (fileRef.current) fileRef.current.value = ''
      setPhotoError('Ukuran foto maksimal 1 MB.')
      return
    }

    setPhoto(file)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setSubmitError('')

    if (Object.keys(nextErrors).length > 0 || photoError) return

    setSubmitting(true)
    try {
      const fotoUrl = photo ? await uploadPhoto(photo) : null
      await submitReport({
        jenisHewan: form.jenisHewan,
        lokasi: form.lokasi.trim(),
        deskripsi: form.deskripsi.trim(),
        namaPelapor: form.namaPelapor.trim(),
        kontakPelapor: form.kontakPelapor.trim(),
        fotoUrl,
      })
      setForm(EMPTY_FORM)
      setPhoto(null)
      setPhotoKey((key) => key + 1)
      setSuccess(true)
    } catch (err) {
      setSubmitError(err.message || 'Laporan gagal dikirim. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-2xl font-bold tracking-tight">Laporan terkirim</h1>

        <div className="mt-4 border border-forest bg-card p-4">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-forest">
            Kartu baru dicetak
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Laporanmu sudah tercatat dengan status <strong>Baru</strong>. Relawan akan menangani
            hewan ini dan memperbarui statusnya di daftar hewan.
          </p>
          <p className="mt-3 text-xs text-muted">
            Prototype dengan data simulasi. Jangan memasukkan data pribadi asli.
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button type="button" onClick={() => setSuccess(false)}>
            Lapor lagi
          </Button>
          <Button as={Link} to="/hewan" variant="secondary">
            Lihat daftar hewan
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="border-b-2 border-ink pb-2">
        <h1 className="font-display text-2xl font-bold tracking-tight">Lapor hewan terlantar</h1>
      </div>
      <p className="mt-3 text-sm text-muted">
        Isi kondisi apa adanya. Laporan langsung masuk ke daftar hewan dengan status Baru.
      </p>

      <form className="mt-5 space-y-4" noValidate onSubmit={handleSubmit}>
        <Select
          id="jenis-hewan"
          label="Jenis hewan"
          placeholder="Pilih jenis"
          options={SPECIES}
          value={form.jenisHewan}
          error={errors.jenisHewan}
          onChange={updateField('jenisHewan')}
        />

        <Input
          id="lokasi"
          label="Lokasi ditemukan"
          placeholder="Contoh: Depan minimarket Lippo Cikarang"
          value={form.lokasi}
          error={errors.lokasi}
          onChange={updateField('lokasi')}
        />

        <Textarea
          id="deskripsi"
          label="Deskripsi kondisi"
          placeholder="Contoh: Kucing kurus, luka kecil di kaki belakang, tidak berani didekati."
          value={form.deskripsi}
          error={errors.deskripsi}
          onChange={updateField('deskripsi')}
        />

        <div>
          <span className="mb-1 block font-display text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
            Foto (opsional)
          </span>
          <input
            id="foto"
            key={photoKey}
            ref={fileRef}
            type="file"
            accept="image/*"
            aria-invalid={photoError ? 'true' : undefined}
            aria-describedby={photoError ? 'foto-error' : 'foto-hint'}
            className="peer sr-only"
            onChange={handlePhoto}
          />
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="foto"
              className="cursor-pointer border border-rule bg-card px-3 py-2 font-display text-[10px] font-bold uppercase tracking-[0.1em] text-ink hover:bg-strip peer-focus-visible:ring-2 peer-focus-visible:ring-forest peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-paper"
            >
              Pilih foto
            </label>
            <span className="text-xs text-muted">
              {photo ? photo.name : 'Belum ada foto dipilih.'}
            </span>
          </div>
          {photoError ? (
            <p id="foto-error" role="alert" className="mt-1 text-xs text-stamp">
              {photoError}
            </p>
          ) : (
            <p id="foto-hint" className="mt-1 text-xs text-muted">
              Maksimal 1 MB, tipe gambar.
            </p>
          )}
        </div>

        <Input
          id="nama-pelapor"
          label="Nama pelapor"
          placeholder="Nama kamu"
          value={form.namaPelapor}
          error={errors.namaPelapor}
          onChange={updateField('namaPelapor')}
        />

        <Input
          id="kontak-pelapor"
          label="Kontak pelapor"
          placeholder="Nomor HP atau email"
          hint="Prototype dengan data simulasi — jangan masukkan data pribadi asli."
          value={form.kontakPelapor}
          error={errors.kontakPelapor}
          onChange={updateField('kontakPelapor')}
        />

        {submitError ? (
          <div role="alert" className="border border-stamp bg-card p-3">
            <p className="text-sm text-stamp">{submitError}</p>
          </div>
        ) : null}

        <Button type="submit" className="w-full sm:w-auto" disabled={submitting}>
          {submitting ? 'Mengirim laporan…' : 'Kirim laporan'}
        </Button>
      </form>
    </div>
  )
}
