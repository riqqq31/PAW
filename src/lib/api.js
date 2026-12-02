import { createClient } from '@supabase/supabase-js'
import { ADOPTION_STATUS, STATUS } from './constants'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

const MAX_PHOTO_SIZE = 1024 * 1024
const PHOTO_BUCKET = 'foto-hewan'

function getClient() {
  if (!supabase) {
    throw new Error(
      'Konfigurasi backend belum lengkap. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di .env.local.',
    )
  }
  return supabase
}

export async function getAnimals() {
  const { data, error } = await getClient()
    .from('hewan')
    .select('*, laporan(lokasi)')
    .order('updated_at', { ascending: false })

  if (error) {
    throw new Error('Gagal memuat daftar hewan. Periksa koneksi lalu coba lagi.')
  }
  return data ?? []
}

export async function getReadyAnimals() {
  const { data, error } = await getClient()
    .from('hewan')
    .select('*, laporan(lokasi)')
    .eq('status', STATUS.READY)
    .order('updated_at', { ascending: false })

  if (error) {
    throw new Error('Gagal memuat katalog adopsi. Periksa koneksi lalu coba lagi.')
  }
  return data ?? []
}

export async function getAnimal(id) {
  const { data, error } = await getClient()
    .from('hewan')
    .select('*, laporan(lokasi)')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    throw new Error('Gagal memuat detail hewan. Periksa koneksi lalu coba lagi.')
  }
  return data
}

export async function submitReport(data) {
  const client = getClient()

  const { data: laporan, error: laporanError } = await client
    .from('laporan')
    .insert({
      jenis_hewan: data.jenisHewan,
      lokasi: data.lokasi,
      deskripsi: data.deskripsi,
      foto_url: data.fotoUrl ?? null,
      nama_pelapor: data.namaPelapor,
      kontak_pelapor: data.kontakPelapor,
    })
    .select('id')
    .single()

  if (laporanError) {
    throw new Error('Laporan gagal dikirim. Periksa koneksi lalu coba lagi.')
  }

  const { error: hewanError } = await client.from('hewan').insert({
    laporan_id: laporan.id,
    jenis: data.jenisHewan,
    deskripsi: data.deskripsi,
    foto_url: data.fotoUrl ?? null,
    status: STATUS.NEW,
  })

  if (hewanError) {
    throw new Error(
      'Laporan tersimpan, tetapi data hewan gagal dibuat. Hubungi relawan agar data dicek.',
    )
  }

  return { id: laporan.id }
}

export async function updateAnimalStatus(id, status) {
  const { error } = await getClient()
    .from('hewan')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) {
    throw new Error('Status gagal diperbarui. Periksa koneksi lalu coba lagi.')
  }
}

export async function submitAdoption(data) {
  const { error } = await getClient()
    .from('pengajuan')
    .insert({
      hewan_id: data.hewanId,
      nama_lengkap: data.namaLengkap,
      kontak: data.kontak,
      alamat: data.alamat,
      alasan: data.alasan,
      status: ADOPTION_STATUS.PENDING,
    })

  if (error) {
    throw new Error('Pengajuan adopsi gagal dikirim. Periksa koneksi lalu coba lagi.')
  }
}

export async function uploadPhoto(file) {
  if (!file) {
    return null
  }

  if (!file.type.startsWith('image/')) {
    throw new Error('Berkas harus berupa gambar (JPG, PNG, atau WEBP).')
  }

  if (file.size > MAX_PHOTO_SIZE) {
    throw new Error('Ukuran foto maksimal 1 MB.')
  }

  const client = getClient()
  const extension = file.name.includes('.') ? file.name.split('.').pop().toLowerCase() : 'jpg'
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`

  const { error } = await client.storage.from(PHOTO_BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type,
  })

  if (error) {
    throw new Error('Unggah foto gagal. Coba lagi dengan foto yang lebih kecil.')
  }

  const { data } = client.storage.from(PHOTO_BUCKET).getPublicUrl(path)
  return data.publicUrl
}
