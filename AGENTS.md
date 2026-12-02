# AGENTS.md — Aturan untuk AI Coding Assistant

Kamu membantu membangun **prototype website online PawCare** (Stray Animal Management and Adoption System) dengan data bersama. Baca file ini + `PRD.md`, `PAGES.md`, `DATA_MODEL.md`, `PRODUCT.md`, `DESIGN.md` **sebelum menulis kode apa pun**.

## Prinsip Utama
1. **Ikuti `PRD.md`.** Jangan menambah fitur, halaman, tabel, atau library di luar spesifikasi.
2. **Minimal dan setia.** Implementasikan apa yang diminta, tidak lebih. Jangan refactor, jangan ganti nama, jangan "memperbaiki" file yang bukan tugasmu.
3. **Ikuti `PRODUCT.md` dan `DESIGN.md`** (dibuat lewat `/impeccable init`) untuk audiens, nuansa, warna, font, spacing, dan gaya komponen. Jika saran skill bertentangan dengan `DESIGN.md`, `DESIGN.md` menang.
4. **Hanya sentuh file milik tugas yang sedang dikerjakan** (lihat `TASKS.md`). Perlu mengubah file bersama (`src/lib/*`, `src/components/*`, `supabase/*`)? Berhenti dan tanyakan dulu.
5. **Ini prototype**, bukan produksi. Jangan mengklaim fitur yang belum ada.

## Stack (terkunci)
- Node 20 (`.nvmrc`), Vite + React 18, React Router v6, Tailwind CSS 3
- Backend: **Supabase** (default; ganti hanya jika kelompok memutuskan Firebase) lewat `@supabase/supabase-js`
- **Semua akses backend hanya lewat `src/lib/api.js`.** Halaman dan komponen tidak boleh memanggil Supabase langsung. Ini membuat pergantian backend cukup mengubah satu file.
- Fungsi di `api.js`: `getAnimals()`, `getReadyAnimals()`, `getAnimal(id)`, `submitReport(data)`, `updateAnimalStatus(id, status)`, `submitAdoption(data)`, `uploadPhoto(file)`
- Kunci diambil dari `import.meta.env.VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`, disimpan di `.env.local` (**jangan di-commit**), contoh di `.env.example`
- Tidak ada library UI/state tambahan (tanpa Redux, Axios, component library) kecuali disetujui
- Bahasa UI: Indonesia. Kode & nama variabel: Inggris.

## Struktur Folder
```
src/
  components/   # komponen bersama (Navbar, Button, Input, Badge, AnimalCard, ...)
  pages/        # Home, Report, Animals, Catalog, AnimalDetail
  lib/          # api.js (satu-satunya akses backend), constants.js
supabase/       # schema.sql, seed.sql
.env.example
```

## Konvensi
- Komponen: `PascalCase.jsx`, fungsi & variabel: `camelCase`
- Nilai status hanya dari `src/lib/constants.js`
- Setiap pemanggilan data punya **state loading dan state error** yang ditampilkan dengan pesan Indonesia
- Form: validasi di sisi klien, pesan error di bawah field; tombol kirim nonaktif saat proses berjalan
- Setiap halaman harus tampil benar di lebar 375px
- Data dummy saja; jangan pernah memasukkan data pribadi asli
- Unggah foto maks 1 MB, tipe gambar saja

## Aturan Skill Impeccable
- Skill ada di folder skill repo (mis. `.claude/skills/` atau `.agents/skills/`). **Jangan diedit.**
- `/impeccable init` dan `/impeccable extract` **hanya dijalankan oleh orang yang ditugaskan di `TASKS.md`**, lalu di-commit sebelum yang lain lanjut.
- Command lain (`shape`, `critique`, `audit`, `polish`) **wajib diberi argumen halaman**. Contoh: `/impeccable polish halaman lapor`. Jangan jalankan tanpa argumen ke seluruh project.
- Jika `critique`/`audit`/`polish` menyarankan perubahan di komponen bersama, **jangan langsung ubah**; catat sebagai saran dan tanyakan dulu.
- Jika `DESIGN.md` perlu direvisi, sampaikan usulannya, jangan ubah sendiri.

## Cara Kerja Tiap Sesi
1. Baca dokumen di atas (termasuk `PRODUCT.md` dan `DESIGN.md`).
2. Ringkas dulu apa yang akan kamu buat dan file apa yang akan disentuh (maks 5 baris), lalu kerjakan.
3. Setelah selesai, sebutkan acceptance criteria di `PRD.md` mana yang sudah terpenuhi.
4. Jangan commit/push kecuali diminta.

## Hal yang Dilarang
- Menambah login, tabel baru, atau fitur dari daftar "Di Luar Scope" di `PRD.md`
- Mengubah struktur data di `DATA_MODEL.md` tanpa persetujuan
- Mengganti stack, versi dependency, atau konfigurasi build
- Meng-commit kunci/secret atau file `.env.local`
- Menghapus atau menimpa pekerjaan anggota lain
