# WORKFLOW — Alur Lengkap Pengerjaan Prototype (Versi A, 2 orang, vibe coding)

Legenda: 🤝 = berdua · 👤 = satu orang saja · 🅰️/🅱️ = masing-masing

## TAHAP 0 — Persiapan Dokumen 🤝
1. Kunci keputusan di `PRD.md` bagian 9: Versi A, backend (default Supabase), tanggal Sprint 2 (menunggu asdos).
2. Pastikan Jira Sprint 2 (nama, goal, item, SP 16, Assignee) **sama persis** dengan `PRD.md` dan `TASKS.md` Tabel A.
3. Taruh semua dokumen paket ini di repo. Isi nama Anggota A dan B di `TASKS.md`.
4. Sepakati satu tool AI dan satu model. Catat di `AI_LOG.md`.

## TAHAP 1 — Backend & Repo 👤 (Anggota A), lalu 🅱️ ikut
1. Buat project Supabase. Di SQL Editor, jalankan `supabase/schema.sql`, lalu `supabase/seed.sql`. Tambah data sampai 10–15 hewan dari spreadsheet komunitas (data dummy).
2. Cek di Table Editor: 3 tabel terisi, bucket `foto-hewan` ada.
3. Buat repo GitHub (`.gitignore` berisi `.env.local`, `.nvmrc` = `20`). Scaffold Vite + React + Router + Tailwind + `@supabase/supabase-js`. Commit lockfile dan `.env.example`.
4. Kirim URL & anon key ke B lewat chat pribadi. Masing-masing buat `.env.local`.
5. B `git clone`, `npm install`, pastikan `npm run dev` jalan.

## TAHAP 2 — Setup Desain 🤝 (satu orang mengetik)
1. `npx impeccable install` dari root project.
2. `/impeccable init`. Jawab berdua: audiens (pelapor, relawan, adopter), nuansa (hangat, ramah, tepercaya), mobile-first.
3. Periksa `PRODUCT.md` dan `DESIGN.md`; edit bersama bila perlu. Sesuaikan `tailwind.config.js`.
4. Cek folder/hook yang bertambah, commit semuanya, push. Partner `git pull` (restart tool AI bila skill belum muncul).

## TAHAP 3 — Fondasi Kode 🤝
1. Tulis `src/lib/constants.js` dan `src/lib/api.js` (semua fungsi di `AGENTS.md`). Uji dengan membaca data seed di halaman placeholder.
2. Komponen dasar: Layout, Navbar, Button, Input, Select, Badge, AnimalCard.
3. Routing 5 halaman (placeholder) + `Home.jsx`.
4. **Deploy awal ke Vercel/Netlify** dengan environment variable. Buka link dari dua perangkat dan pastikan data seed terbaca di dua-duanya.
5. Merge ke `main`. **Tahap 4 baru boleh mulai setelah ini.**

## TAHAP 4 — Build Per Page 🅰️ + 🅱️ (paralel)
A (`feature/report-status`): `Report` lalu `Animals`
B (`feature/catalog-adoption`): `Catalog`, `AnimalDetail` (detail dulu, form pengajuan belakangan)

Siklus per page:
1. `git pull origin main`, sesi AI baru dengan prompt pembuka dari `README.md`. Pindahkan Work Item Jira ke **In Progress**.
2. `/impeccable shape <halaman>` → setujui rencana.
3. Build sesuai `PRD.md` (acceptance criteria jadi checklist), memakai `api.js` yang sudah ada.
4. Jalankan dan uji manual (termasuk state loading/error).
5. `/impeccable critique <halaman>` → terapkan perbaikan.
6. `/impeccable audit <halaman>` → cek responsif 375px dan aksesibilitas.
7. `/impeccable polish <halaman>` → finishing.
8. Isi bagian tes terkait di `TEST_CHECKLIST.md`, tambahkan baris di `AI_LOG.md`.
9. Commit, push, Pull Request, **review silang oleh partner** (jalankan page, centang acceptance criteria).
10. Merge, Work Item ke **Done**, tempel screenshot di Jira, catat kendala di komentar.

Aturan paralel: hanya edit file milik sendiri; perubahan `api.js`/komponen bersama dikabarkan dulu; tarik `main` secara rutin.

## TAHAP 5 — Integrasi 🤝
1. Merge dua branch ke `main`, selesaikan konflik bareng.
2. 👤 `/impeccable extract`, commit, partner `git pull`.
3. Deploy ulang. Uji **alur 2 perangkat** (`TEST_CHECKLIST.md`, bagian "Alur 2 Perangkat") minimal 2 kali berturut-turut.
4. 👤 `/impeccable audit` dan `critique` ke seluruh alur; eksekusi perbaikan satu per satu.
5. Cek di HP asli.

## TAHAP 6 — Dokumentasi 🤝
1. Screenshot semua halaman (desktop + HP), Scrum Board, Burndown Sprint 2, backlog.
2. Isi `TEST_CHECKLIST.md` penuh, rapikan `AI_LOG.md`.
3. Final Project Report (maks 15 halaman isi, Times New Roman 12, spasi 1,5, justify). BAB IV dari `PAGES.md`, `PRD.md`, `TEST_CHECKLIST.md`, `AI_LOG.md`.
4. PPT 8–12 slide sesuai struktur Praktikum 10.

## TAHAP 7 — Penutupan & Demo 🤝
1. **Siapkan cadangan:** rekaman layar alur lengkap, data cadangan (jalankan ulang `seed.sql` jika data kotor), hotspot sebagai koneksi alternatif.
2. Buka dashboard backend dan link deploy 15 menit sebelum demo (pastikan project aktif).
3. Reset data ke kondisi awal. Pastikan ada hewan berstatus "Baru" untuk ditunjukkan diubah ke "Siap Diadopsi".
4. Complete Sprint 2 di Jira; pekerjaan yang belum selesai kembali ke backlog.
5. Nyatakan jujur di presentasi: data dummy, policy akses prototype longgar, fitur US-03/04/05/08/09/10 belum dikembangkan (`PRD.md` bagian 6).
6. Latihan demo: Jira (backlog, Sprint 1 & 2, board) → website (alur 2 perangkat) → satu user story yang jadi fitur. Semua anggota siap menjawab.

## Checklist Cepat Sebelum Presentasi
- [ ] Link deploy dan backend aktif, dibuka dari 2 perangkat
- [ ] Data sudah di-reset ke seed, ada hewan berstatus "Baru"
- [ ] Rekaman layar cadangan siap
- [ ] Jira Sprint 2 sinkron dengan `PRD.md`
- [ ] Final Report PDF, PPT, link website siap
