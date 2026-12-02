# DATA MODEL (Versi A — online, data bersama)

Backend default: **Supabase** (Postgres + Storage). Pilihan final backend dikunci kelompok di awal Sprint (lihat `PRD.md` bagian 9). Jika berubah ke Firebase, dokumen ini dan `supabase/` diganti, tetapi **nama field dan alur tidak berubah**.

Rancangan sesuai draft: **3 tabel** — `laporan`, `hewan`, `pengajuan`. Skema lengkap: `supabase/schema.sql`. Data awal: `supabase/seed.sql`.

## Konstanta (`src/lib/constants.js`)
```js
export const STATUS = {
  NEW: "Baru",
  IN_HANDLING: "Dalam Penanganan",
  IN_CARE: "Dirawat",
  READY: "Siap Diadopsi",
};
export const SPECIES = ["Kucing", "Anjing"];
export const ADOPTION_STATUS = { PENDING: "Menunggu Verifikasi" };
```

## Tabel `laporan` (data dari pelapor)
| Kolom | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `id` | bigint | otomatis | |
| `jenis_hewan` | text | ya | Kucing / Anjing |
| `lokasi` | text | ya | |
| `deskripsi` | text | ya | Kondisi hewan |
| `foto_url` | text | tidak | URL dari Storage bucket `foto-hewan` |
| `nama_pelapor` | text | ya | |
| `kontak_pelapor` | text | ya | |
| `created_at` | timestamptz | otomatis | |

## Tabel `hewan` (yang dikelola relawan & tampil di katalog)
| Kolom | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `id` | bigint | otomatis | |
| `laporan_id` | bigint | tidak | FK ke `laporan.id` |
| `jenis` | text | ya | Kucing / Anjing |
| `nama` | text | tidak | |
| `usia` | text | tidak | Default "Belum diketahui" |
| `deskripsi` | text | ya | |
| `foto_url` | text | tidak | |
| `status` | text | ya | Baru / Dalam Penanganan / Dirawat / Siap Diadopsi |
| `created_at`, `updated_at` | timestamptz | otomatis | `updated_at` diisi ulang tiap ganti status |

## Tabel `pengajuan`
| Kolom | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `id` | bigint | otomatis | |
| `hewan_id` | bigint | ya | FK ke `hewan.id` |
| `nama_lengkap`, `kontak`, `alamat`, `alasan` | text | ya | |
| `status` | text | otomatis | Awal: "Menunggu Verifikasi" |
| `created_at` | timestamptz | otomatis | |

## Aturan
- Kirim laporan (US-01) = **insert `laporan`** lalu **insert `hewan`** (menyalin jenis, deskripsi, foto; `laporan_id` terisi; status "Baru"). Dua langkah ini dibungkus satu fungsi `submitReport()` di `src/lib/api.js`.
- Ubah status (US-02) = update `hewan.status` + `hewan.updated_at = now()`.
- Katalog (US-06) = `hewan` dengan `status = 'Siap Diadopsi'`.
- Pengajuan (US-07) = insert `pengajuan` (status awal "Menunggu Verifikasi"). Status hewan tidak berubah (verifikasi admin = US-08, belum dikembangkan).
- Dilarang menambah tabel/kolom tanpa mengubah dokumen ini dan memberi tahu partner (batas: 3 tabel).
- Semua data di prototype adalah **DUMMY**. Policy akses longgar hanya untuk prototype.
