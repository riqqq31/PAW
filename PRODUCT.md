# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Masyarakat pelapor** — warga yang menemukan hewan terlantar di jalan. Melapor cepat lewat HP, sering terburu-buru, butuh keyakinan bahwa laporannya tercatat.
- **Relawan lapangan** — anggota komunitas PawCare yang menangani hewan. Memperbarui status dari HP pribadi, layar kecil, sering dengan satu tangan.
- **Calon adopter** — orang yang ingin mengadopsi. Melihat hewan siap adopsi dan mengajukan dari HP atau laptop.

Pengurus/admin tidak punya halaman pada prototype ini.

## Product Purpose

PawCare menyatukan laporan hewan terlantar, data hewan, dan pengajuan adopsi yang sebelumnya tercatat terpisah. Tujuan prototype: memperagakan alur laporan → pembaruan status → katalog adopsi → pengajuan adopsi pada website online dengan satu sumber data bersama, yang bisa didemokan di dua perangkat.

## Positioning

Satu alur data bersama untuk tiga peran: laporan warga langsung menjadi entri hewan yang dikelola relawan, dan hewan yang berstatus siap diadopsi otomatis muncul di katalog. Sistem pencatatan terpisah tidak bisa menjanjikan rantai ini tanpa penyalinan manual.

## Operating Context

- Prototype akademik (Sprint 2) untuk dipresentasikan, bukan sistem produksi.
- Demo memakai dua perangkat (HP A dan HP B) dengan data yang tersinkron.
- Data awal berasal dari spreadsheet komunitas, diisi sebagai data dummy.
- Bahasa antarmuka: Indonesia. Kode dan nama variabel: Inggris.
- Alur demo: `/lapor` (kirim) → `/hewan` (laporan muncul, ubah ke Siap Diadopsi) → `/katalog` (hewan muncul) → `/katalog/:id` (ajukan adopsi).

## Capabilities and Constraints

- Backend: **Supabase** (dikunci). Postgres + Storage, 3 tabel: `laporan`, `hewan`, `pengajuan`. Tidak boleh menambah tabel/kolom tanpa memperbarui `DATA_MODEL.md` dan memberi tahu partner.
- Stack terkunci: Node 20, Vite, React 18, React Router v6, Tailwind CSS 3, `@supabase/supabase-js`. Tanpa library UI/state tambahan.
- Seluruh akses backend hanya lewat `src/lib/api.js` dengan 7 fungsi: `getAnimals`, `getReadyAnimals`, `getAnimal`, `submitReport`, `updateAnimalStatus`, `submitAdoption`, `uploadPhoto`.
- Status hewan hanya: Baru, Dalam Penanganan, Dirawat, Siap Diadopsi. Status pengajuan awal: Menunggu Verifikasi.
- 5 rute: `/`, `/lapor`, `/hewan`, `/katalog`, `/katalog/:id`.
- Fitur dalam scope: US-01 (lapor), US-02 (ubah status), US-06 (katalog), US-07 (ajukan adopsi).
- Di luar scope dan harus dinyatakan jujur sebagai belum dikembangkan: autentikasi dan pembatasan peran, penugasan relawan, riwayat kesehatan, dashboard kapasitas, verifikasi/pemantauan pengajuan oleh admin, pembayaran, GPS tracking, aplikasi native.
- Unggah foto: hanya gambar, maksimal 1 MB.
- Policy akses backend longgar khusus prototype; hanya data dummy, dilarang memasukkan data pribadi asli.

## Brand Commitments

- Nama produk: **PawCare** (komunitas: PawCare Community). Belum ada logo atau wordmark; nama ditampilkan sebagai teks.
- Bahasa Indonesia untuk seluruh teks antarmuka.
- Nada komunikasi: hangat, ramah, dan tepercaya.

## Evidence on Hand

- Data contoh: `supabase/seed.sql` berisi 6 laporan dan 6 hewan dummy (target 10–15 hewan).
- Tidak ada foto asli, testimoni, studi kasus, atau metrik nyata. Semua angka pada UI adalah data simulasi dan harus disebut sebagai simulasi.

## Product Principles

1. Laporan warga tidak boleh hilang: setiap pengiriman harus berakhir dengan konfirmasi yang jelas atau pesan gagal yang jujur.
2. Satu sumber data: perubahan status di satu perangkat harus menjadi kebenaran bagi perangkat lain saat dimuat ulang.
3. Kejujuran prototype: fitur yang belum ada dinyatakan belum ada, dan data simulasi diberi label.
4. Mobile-first: alur utama harus selesai di layar 375px tanpa geser horizontal.
5. Tiga peran, satu alur: setiap halaman melayani satu pekerjaan yang jelas tanpa menambah fitur di luar `PRD.md`.

## Accessibility & Inclusion

- Tampilan benar pada lebar 375px tanpa zoom atau geser horizontal.
- Setiap pemanggilan data wajib punya state loading dan error berbahasa Indonesia.
- Form wajib punya label, pesan error di bawah field, dan tombol kirim yang nonaktif saat proses berjalan.
