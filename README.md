# Urutan Pakai Dokumen (Versi A — Online, Data Bersama)

Baca `WORKFLOW.md` untuk alur lengkap. Ringkasnya:

1. Taruh semua file di root repo.
2. Satu orang: buat project Supabase, jalankan `supabase/schema.sql` lalu `supabase/seed.sql`, bagikan URL & anon key lewat chat pribadi (jangan commit; simpan di `.env.local`).
3. Scaffold Vite + React + Tailwind + Router + `@supabase/supabase-js`, kunci versi.
4. Satu orang: `npx impeccable install`, lalu `/impeccable init` (jawab berdua). Commit `PRODUCT.md`, `DESIGN.md`, folder skill. Partner `git pull`.
5. Tulis `src/lib/api.js`, komponen dasar, routing, deploy awal.
6. Kerjakan per page sesuai `TASKS.md`.

## Prompt Pembuka Tiap Sesi AI (sama untuk berdua)

> Baca AGENTS.md, PRD.md, PAGES.md, DATA_MODEL.md, PRODUCT.md, dan DESIGN.md. Tugasku: [tugas dari TASKS.md]. Ringkas dulu rencanamu (maks 5 baris), lalu kerjakan hanya file milikku.

## Prompt untuk Menulis `api.js` (Fase 0)

> Baca AGENTS.md dan DATA_MODEL.md. Tulis `src/lib/constants.js` dan `src/lib/api.js` memakai `@supabase/supabase-js` dengan fungsi: getAnimals, getReadyAnimals, getAnimal, submitReport (insert laporan lalu hewan berstatus Baru), updateAnimalStatus (set status dan updated_at), submitAdoption, uploadPhoto (bucket foto-hewan, maks 1 MB). Tiap fungsi melempar error berbahasa Indonesia jika gagal. Jangan menambah fungsi lain.

## Urutan Command per Page
```
/impeccable shape <halaman>
(build dengan prompt pembuka)
/impeccable critique <halaman>
/impeccable audit <halaman>
/impeccable polish <halaman>
```
Selalu sertakan nama halaman. Jangan jalankan tanpa argumen.
