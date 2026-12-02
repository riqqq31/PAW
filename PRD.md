# PRD — PawCare Prototype (Sprint 2) · Versi A: Online, Data Bersama

> Sumber kebenaran fitur. Kalau ada konflik antara chat AI dan file ini, **file ini menang**.
> Mengikuti dokumen "Rancangan Prototype Website Sprint 2 — Versi A". Turunan dari PID (Kelompok 6 PawPatrols) dan Product Backlog Jira (key: PAW).
> Arah visual & nuansa: `PRODUCT.md` dan `DESIGN.md`. File ini fokus pada **apa yang harus dibangun**.

## 1. Ringkasan Proyek
- **Klien:** PawCare Community (komunitas penyelamat kucing & anjing terlantar)
- **Masalah:** laporan, data hewan, dan proses adopsi tercatat terpisah sehingga laporan mudah terlewat.
- **Tujuan prototype:** mendemonstrasikan alur laporan hewan terlantar → pembaruan status → katalog adopsi → pengajuan adopsi pada website online dengan data bersama, bisa didemokan di dua perangkat.
- **Jenis:** prototype online, backend ringan (default Supabase), **data dummy**. Bukan sistem produksi.

## 2. Persona Pengguna
| Persona | Siapa | Kebutuhan utama | Konteks pakai | Fitur terkait |
|---|---|---|---|---|
| Masyarakat pelapor | Warga yang menemukan hewan terlantar | Melapor cepat dan yakin laporannya tercatat | Di jalan, lewat HP, terburu-buru | US-01 |
| Relawan lapangan | Anggota komunitas yang menangani hewan | Memperbarui status hewan dari lapangan | HP pribadi, layar kecil, satu tangan | US-02 |
| Calon adopter | Orang yang ingin mengadopsi | Melihat hewan siap adopsi dan mengajukan dengan mudah | HP atau laptop, santai | US-06, US-07 |

(Pengurus/admin tidak punya halaman di prototype ini; fitur admin masuk "Di Luar Scope".)

## 3. Sprint 2 — Perencanaan
| Komponen | Isi |
|---|---|
| Sprint Name | Sprint 2 — Prototype Website |
| Sprint Goal | Membangun prototype website online dengan data bersama yang memungkinkan masyarakat melaporkan hewan terlantar, relawan memperbarui status hewan, dan calon adopter melihat katalog serta mengajukan adopsi, dengan alur yang dapat didemonstrasikan pada dua perangkat. |
| Durasi / Tanggal | [isi sesuai jadwal Final Project] |
| Total Story Point | 16 |

| Work Item | Tipe | Terkait | SP | Alasan Estimasi |
|---|---|---|---|---|
| PAW-105 Implementasi form pelaporan hewan | Task | relates to US-01 | 5 | Banyak kolom, unggah foto, validasi, simpan ke backend, konfirmasi |
| PAW-106 Implementasi daftar hewan dan pembaruan status | Task | relates to US-02 | 3 | Daftar, pilihan status, simpan dan tampil waktu pembaruan |
| US-06 Melihat katalog hewan adopsi | User Story | EPIC-03 | 3 | Hanya hewan Siap Diadopsi, ada halaman detail |
| US-07 Mengajukan adopsi hewan | User Story | EPIC-03 | 5 | Form data diri dan alasan, validasi, status awal Menunggu Verifikasi |

Catatan: Sprint 1 hanya sampai rancangan, jadi implementasi US-01/US-02 dibuat sebagai Task baru (PAW-105/106) yang di-"relates to" ke story-nya, bukan membuka ulang story yang sudah Done.

**Kriteria sukses prototype:**
- [ ] Minimal 4 halaman utama bisa dibuka lewat navigasi tanpa error (rencana: 5).
- [ ] Seluruh acceptance criteria US-01, US-02, US-06, US-07 (bagian 4) terpenuhi.
- [ ] Alur interaktif (bagian 5) berjalan penuh di **dua perangkat** dengan data tersinkron, 2 kali percobaan berturut-turut.
- [ ] Semua halaman tampil benar di lebar 375px tanpa geser horizontal.
- [ ] Hasil pengujian terdokumentasi di `TEST_CHECKLIST.md`.
- [ ] Fitur yang belum dibuat dijelaskan jujur sebagai "belum dikembangkan" (bagian 6).

## 4. User Story yang Diimplementasikan

### US-01 — Melaporkan hewan terlantar (EPIC-01) · Task: PAW-105 · 5 SP
Sebagai masyarakat pelapor, saya ingin mengisi form laporan hewan terlantar, agar hewan bisa segera ditangani dan laporan saya tidak terlewat.
- [ ] Pelapor dapat mengisi jenis hewan, lokasi, deskripsi kondisi, dan mengunggah foto.
- [ ] Sistem menolak pengiriman jika kolom wajib belum diisi.
- [ ] Laporan yang terkirim tersimpan dengan status awal "Baru".
- [ ] Sistem menampilkan konfirmasi bahwa laporan berhasil dikirim.

### US-02 — Memperbarui status hewan (EPIC-01) · Task: PAW-106 · 3 SP
Sebagai relawan lapangan, saya ingin memperbarui status hewan (Dalam Penanganan, Dirawat, Siap Diadopsi), agar perkembangan setiap hewan mudah dipantau.
- [ ] Relawan dapat memilih status hewan dari daftar yang tersedia.
- [ ] Perubahan status tersimpan beserta waktu pembaruannya.
- [ ] Status terbaru langsung terlihat di daftar hewan (di perangkat lain setelah dimuat ulang).

### US-06 — Melihat katalog hewan adopsi (EPIC-03) · 3 SP
Sebagai calon adopter, saya ingin melihat katalog hewan yang siap diadopsi, agar mudah memilih hewan yang sesuai.
- [ ] Katalog hanya menampilkan hewan berstatus "Siap Diadopsi".
- [ ] Setiap hewan menampilkan foto, jenis, usia, dan deskripsi singkat.
- [ ] Calon adopter dapat membuka halaman detail hewan.
- [ ] Sistem menampilkan informasi jika belum ada hewan yang tersedia.

### US-07 — Mengajukan adopsi hewan (EPIC-03) · 5 SP
Sebagai calon adopter, saya ingin mengajukan adopsi untuk hewan pilihan saya, agar proses adopsi berjalan terstruktur.
- [ ] Calon adopter dapat mengisi form pengajuan (data diri dan alasan adopsi) dari halaman detail hewan.
- [ ] Sistem menolak pengajuan jika data wajib belum lengkap.
- [ ] Pengajuan tersimpan dengan status awal "Menunggu Verifikasi".

## 5. Alur Interaktif Utama (demo 2 perangkat)
1. Di HP A, pelapor mengisi form dan mengirim laporan, status awal "Baru".
2. Di HP B, relawan membuka Daftar Hewan; laporan tadi sudah muncul.
3. Relawan mengubah status menjadi "Siap Diadopsi".
4. Di HP A, calon adopter membuka Katalog; hewan tadi sudah muncul.
5. Calon adopter mengisi form adopsi; pengajuan tersimpan "Menunggu Verifikasi".

## 6. Di Luar Scope / Belum Dikembangkan (pernyataan jujur)
- Autentikasi sungguhan dan pembatasan akses per peran (US-10 baru berupa rancangan di Sprint 1)
- Penugasan relawan (US-03), riwayat kesehatan (US-04), dashboard kapasitas (US-05)
- Verifikasi pengajuan oleh admin (US-08) dan pemantauan status pengajuan (US-09)
- Pembatasan privasi data adopter di level server (policy akses prototype longgar)
- Pembayaran, GPS tracking, aplikasi mobile native

## 7. Risiko Prototype
| No | Risiko | Dampak | Mitigasi |
|---|---|---|---|
| 1 | Setup backend, akses, dan debugging memakan waktu | Sprint molor | Kunci pilihan backend di awal Sprint; batasi **3 tabel** |
| 2 | Ketergantungan pada layanan eksternal dan koneksi saat presentasi | Demo gagal | Siapkan data cadangan dan rekaman layar demo; siapkan hotspot; buka project backend sebelum demo (cek kebijakan free tier terbaru, project bisa saja dijeda jika lama tidak aktif) |
| 3 | Policy akses longgar untuk prototype | Data bisa diubah siapa saja | Hanya data dummy; jangan input data pribadi asli; nyatakan di presentasi |
| 4 | Hasil AI antar anggota berbeda gaya | Tampilan/kode tidak seragam | Ikuti `AGENTS.md`, `DESIGN.md`, komponen bersama |
| 5 | Konflik Git saat merge | Pekerjaan hilang/tertunda | File per anggota, branch per fitur (`TASKS.md`) |
| 6 | Unggahan foto besar | Lambat/gagal | Batasi maks 1 MB dengan pesan jelas |

## 8. Persyaratan Non-Fungsional
- Mobile-friendly (tanpa zoom / geser horizontal di layar HP)
- Tampilan rapi dan konsisten (`DESIGN.md`)
- Bahasa antarmuka: Indonesia
- Minimal 4 halaman, minimal 2 fitur utama, 1 alur interaktif

## 9. Keputusan yang Masih Harus Dikunci Kelompok
| No | Keputusan | Status |
|---|---|---|
| 1 | Versi A, B, atau gabungan | Dokumen ini mengasumsikan **A** |
| 2 | Backend: Supabase atau Firebase | **Final: Supabase** (dikunci saat `impeccable init`) |
| 3 | Tanggal mulai & selesai Sprint 2 | Menunggu instruksi asdos |
| 4 | Jira Sprint 2 (nama, goal, item, SP, assignee) sama persis dengan dokumen ini | Perlu dicek |
