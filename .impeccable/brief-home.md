# Beranda (/) — surface brief

Mode: **Operate**. Scope: shell aplikasi + Beranda; komponen bersama (`Navbar`, `Layout`, `Button`, `Input`, `Select`, `Badge`, `AnimalCard`) ikut memakai dunia ini.

## Audience and job

Pelapor di jalan dengan HP dan waktu terbatas, relawan yang memperbarui status satu tangan, calon adopter yang santai. Beranda harus menjawab dalam beberapa detik: ini apa, ke mana saya menekan, dan berapa hewan yang sedang ditangani.

## Action

Aksi utama: **Lapor hewan terlantar**. Aksi kedua: **Lihat katalog adopsi**.

## Proof and content

Data nyata dari Supabase (seed 6 hewan, 3 siap diadopsi). Tidak ada foto asli — kartu memakai bidang kosong bertanda "foto hewan", bukan gambar stok.

## Chosen direction and memorable moment

Buku Kesehatan Hewan: tumpukan kartu bertanggal, identitas bergaris titik, status sebagai cap karet miring yang menetap dan membawa tanggal. Momen yang diingat: cap status yang jatuh dengan satu ketukan dan tidak pernah hilang, hanya ditimpa cap baru.

## Unresolved

Seed masih 6 hewan (target 10–15). Foto hewan belum tersedia. Halaman `/lapor`, `/hewan`, `/katalog`, `/katalog/:id` masih placeholder.

## Direction contract

THESIS: PawCare adalah tumpukan kartu hewan bertanggal; susunan kartu-grid dengan pil status yang berganti diam-diam ditolak — status adalah cap bertanggal yang menetap di kartu.

OWN-WORLD: kertas kartu gading, tinta hitam untuk data, vermilion cap untuk status, hijau tua untuk status yang tuntas, baris identitas bergaris titik, label kapital slab. Tanpa isi, halaman tetap terbaca sebagai kartu rekam medis.

STORY: Pelapor mengirim laporan dan menerima kartu bernomor; relawan mencap kartu itu maju; calon adopter melihat cap dan tahu sudah berapa lama hewan dirawat.

FIRST VIEWPORT: 390px — strip navigasi; judul "Kartu hewan" dengan hitungan; kartu bertumpuk, masing-masing berisi baris identitas bergaris titik, cap status miring bertanggal di kanan bawah, dan dua aksi di kaki halaman. Aksi utama "Lapor hewan terlantar" menempel di atas tumpukan.

FORM: kartu pilihan (arah grounded nomor 1 dari 7), seed: 8dc9ae45fe3c7e2a.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
