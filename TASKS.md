# TASKS — Pembagian Kerja Sprint 2 (Versi A)

> **Sumber kebenaran assignee = Jira.** Tabel A di bawah disalin dari rancangan Versi A. Tabel B adalah pembagian eksekusi vibe coding untuk **2 orang**. Kalau dua orang yang mengoding berbeda dari Assignee di Tabel A, ubah Assignee di Jira dan di rancangan supaya sama persis (poin 4 "Keputusan yang Perlu Dikunci").

## Tabel A — Sub-task di Jira (dari rancangan)
| Sub-task | Hasil | Assignee |
|---|---|---|
| Finalisasi desain halaman dari wireframe Sprint 1 | Desain 5 halaman (mobile & desktop) | Davina |
| Menyiapkan backend dan struktur tabel (hewan, laporan, pengajuan) | Backend aktif & tabel siap | Neryza |
| Membuat prompt AI dan generate kerangka website | Kerangka website berjalan | Thoriiq |
| Membangun form lapor + daftar hewan/status | Fitur US-01/US-02 versi prototype | Neryza |
| Membangun katalog + detail + form adopsi | Fitur US-06/US-07 versi prototype | Mawar |
| Menyiapkan data awal simulasi (10–15 hewan) dari spreadsheet komunitas | Data contoh siap pakai | Mawar |
| Menyusun skenario dan tabel hasil uji | Tabel pengujian min. 2 fitur | Moriece |
| Memeriksa kesesuaian fitur dengan acceptance criteria | Checklist kesesuaian | Audy |
| Dokumentasi screenshot, update Jira, bahan laporan & PPT | Screenshot & catatan progres | Moriece, Audy |

## Tabel B — Eksekusi vibe coding (2 orang)
**Anggota A:** ________ (backend + US-01 + US-02, setara peran Neryza di Tabel A)
**Anggota B:** ________ (US-06 + US-07 + data awal, setara peran Mawar di Tabel A)

### Fase 0 — Bareng (di `main`, selesai sebelum Fase 1)
| Pekerjaan | Hasil | File |
|---|---|---|
| Putuskan backend (default Supabase) | Keputusan tercatat di `PRD.md` bagian 9 | — |
| 👤 A: buat project Supabase, jalankan `supabase/schema.sql`, lalu `seed.sql` (tambah data sampai 10–15 hewan) | Backend + tabel + data awal siap | `supabase/*` |
| 👤 A: bagikan URL & anon key ke B (lewat chat pribadi, bukan commit) | `.env.local` masing-masing | `.env.local`, `.env.example` |
| Scaffold Vite + React + Tailwind + Router + `@supabase/supabase-js`, kunci versi | `npm run dev` jalan | `package.json`, `.nvmrc` |
| `/impeccable install` + `/impeccable init` bareng, commit hasilnya | `PRODUCT.md`, `DESIGN.md`, folder skill | |
| Sesuaikan `tailwind.config.js` dengan `DESIGN.md` | Tema seragam | `tailwind.config.js` |
| `src/lib/constants.js` + `src/lib/api.js` (semua fungsi, uji dengan data seed) | Akses data tunggal | `src/lib/*` |
| Komponen dasar: Navbar, Layout, Button, Input, Select, Badge, AnimalCard | Komponen bersama | `src/components/*` |
| Routing 5 halaman (placeholder) + `Home.jsx` | Navigasi jalan | `src/App.jsx`, `src/pages/Home.jsx` |
| Deploy awal ke Vercel/Netlify dengan environment variable | Link online dapat dibuka dari 2 perangkat | |

### Fase 1 — Paralel (branch masing-masing)
**A — `feature/report-status`:** `Report.jsx` (PAW-105) lalu `Animals.jsx` (PAW-106). Siklus per page di `WORKFLOW.md`. Uji di `TEST_CHECKLIST.md`.
**B — `feature/catalog-adoption`:** `Catalog.jsx` + `AnimalDetail.jsx` (US-06) lalu form pengajuan (US-07). Uji di `TEST_CHECKLIST.md`.

### Fase 2 — Bareng
| Pekerjaan | Hasil |
|---|---|
| Merge dua branch ke `main`, selesaikan konflik | `main` stabil |
| 👤 `/impeccable extract`, commit, lalu yang lain `git pull` | Komponen rapi |
| Uji alur end-to-end di **dua perangkat** lewat link deploy | Hasil di `TEST_CHECKLIST.md` bagian D |
| 👤 `/impeccable audit` + `critique` ke seluruh alur | Daftar perbaikan akhir |
| Siapkan data cadangan, rekaman layar demo, hotspot | Cadangan demo |
| Screenshot, `AI_LOG.md`, bahan laporan & PPT | Bahan BAB IV |

## Git Singkat
```
git checkout -b feature/<nama>
git pull origin main                # sebelum mulai tiap sesi
git add . && git commit -m "feat: ..."
git push origin feature/<nama>      # lalu Pull Request, review silang
```
