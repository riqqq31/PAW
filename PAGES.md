# PAGES — Peta Halaman & Alur

| Route | Halaman | File | User Story | Pengguna |
|---|---|---|---|---|
| `/` | Beranda | `pages/Home.jsx` | — (pintu masuk) | Semua |
| `/lapor` | Lapor Hewan Terlantar | `pages/Report.jsx` | US-01 | Masyarakat pelapor |
| `/hewan` | Daftar Hewan & Status | `pages/Animals.jsx` | US-02 | Relawan |
| `/katalog` | Katalog Adopsi | `pages/Catalog.jsx` | US-06 | Calon adopter |
| `/katalog/:id` | Detail Hewan + Form Pengajuan | `pages/AnimalDetail.jsx` | US-06, US-07 | Calon adopter |

Navbar (semua halaman): Beranda · Lapor · Daftar Hewan · Katalog Adopsi. Di HP berupa menu hamburger atau bottom bar (ikuti `DESIGN.md`).

## Detail per Halaman

### `/` Beranda
- Hero singkat: apa itu PawCare + 2 tombol aksi ("Laporkan Hewan", "Lihat Hewan untuk Diadopsi")
- Ringkasan angka sederhana dari data: total laporan, jumlah hewan siap diadopsi
- Banner kecil: "Prototype dengan data simulasi"

### `/lapor` (US-01)
- Field: Jenis hewan* (Kucing/Anjing), Lokasi ditemukan*, Deskripsi kondisi*, Foto (opsional, maks 1 MB, diunggah lewat `uploadPhoto`), Nama pelapor*, Kontak pelapor*
- Validasi kolom wajib, pesan error di bawah field
- Submit → `submitReport()` (insert laporan + hewan, status **Baru**) → tampil konfirmasi (kartu sukses + tombol "Lapor lagi" / "Lihat daftar hewan")

### `/hewan` (US-02)
- Daftar semua hewan/laporan (kartu di HP, tabel di desktop), memuat data `hewan` beserta lokasi dari `laporan`
- Tiap item: foto/ikon, jenis, lokasi, badge status, waktu pembaruan terakhir
- Dropdown ubah status (Baru, Dalam Penanganan, Dirawat, Siap Diadopsi) → langsung tersimpan + waktu pembaruan berubah
- Data dimuat saat halaman dibuka dan tersedia tombol "Muat ulang" (agar laporan dari perangkat lain muncul)
- Filter status (opsional, hanya jika sudah sesuai `DESIGN.md`)

### `/katalog` (US-06)
- Grid kartu hewan **hanya** berstatus Siap Diadopsi: foto, jenis, usia, deskripsi singkat, tombol "Lihat Detail"
- Kosong → pesan "Belum ada hewan yang tersedia untuk diadopsi."

### `/katalog/:id` (US-06 + US-07)
- Detail hewan (foto, jenis, usia, deskripsi lengkap, lokasi ditemukan)
- Form pengajuan: Nama lengkap*, Email/No. HP*, Alamat*, Alasan adopsi*
- Submit → simpan dengan status **Menunggu Verifikasi** → konfirmasi
- ID tidak ada / hewan belum siap diadopsi → tampilkan "Hewan tidak ditemukan" + link kembali ke katalog

## Semua halaman
Wajib punya state **loading** dan **error** untuk pemanggilan data.

## Alur End-to-End (demo 2 perangkat)
HP A `/lapor` (kirim) → HP B `/hewan` (laporan muncul, ubah ke Siap Diadopsi) → HP A `/katalog` (hewan muncul) → `/katalog/:id` (ajukan adopsi)
