# TEST CHECKLIST — Prototype PawCare (Versi A)

Perangkat/browser: ______________  Penguji: ______________  Tanggal: ______________
Hasil: ✅ Berhasil · ❌ Gagal · ⏳ Belum diuji. Tulis catatan jika gagal.

## Rencana Pengujian Inti (sesuai rancangan, T-01 sampai T-05)
| ID | Fitur | Skenario | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|
| T-01 | Form adopsi | Kirim dengan kolom wajib kosong | Sistem menolak dan menampilkan pesan | ⏳ | |
| T-02 | Form adopsi | Kirim dengan data lengkap | Pengajuan tersimpan, status "Menunggu Verifikasi" | ⏳ | |
| T-03 | Katalog | Buka katalog | Hanya hewan "Siap Diadopsi" yang tampil (BUG-04) | ⏳ | |
| T-04 | Alur utama | Jalankan seluruh alur interaktif di 2 perangkat | Status dan data berubah sesuai alur | ⏳ | |
| T-05 | Tampilan mobile | Buka di HP | Tidak perlu zoom atau geser horizontal | ⏳ | |

## Pengujian Tambahan — US-01 (form lapor)
| ID | Skenario | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|
| T-06 | Kirim laporan lengkap | Konfirmasi sukses muncul | ⏳ | |
| T-07 | Cek status awal | Hewan baru tampil di `/hewan` dengan status "Baru" | ⏳ | |
| T-08 | Kolom wajib kosong | Ditolak, pesan error muncul (BUG-01) | ⏳ | |
| T-09 | Unggah foto < 1 MB | Foto tersimpan dan tampil | ⏳ | |
| T-10 | Unggah foto > 1 MB | Ditolak dengan pesan jelas | ⏳ | |

## Pengujian Tambahan — US-02 (status hewan)
| ID | Skenario | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|
| T-11 | Ubah status "Baru" → "Dirawat" | Badge berubah langsung (BUG-02) | ⏳ | |
| T-12 | Waktu pembaruan | Waktu ikut berubah | ⏳ | |
| T-13 | Muat ulang halaman | Status tetap tersimpan | ⏳ | |

## Pengujian Tambahan — US-06 (katalog) & umum
| ID | Skenario | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|
| T-14 | Buka detail hewan | Halaman detail tampil | ⏳ | |
| T-15 | Katalog kosong (semua hewan non-Siap) | Pesan "Belum ada hewan…" | ⏳ | |
| T-16 | ID tidak valid (`/katalog/9999`) | "Hewan tidak ditemukan" | ⏳ | |
| T-17 | Koneksi putus saat memuat data | Pesan error tampil, tidak blank | ⏳ | |

## Alur 2 Perangkat (detail T-04)
| Langkah | Perangkat | Hasil yang diharapkan | Hasil |
|---|---|---|---|
| 1. Kirim laporan baru di `/lapor` | A | Konfirmasi tampil | ⏳ |
| 2. Buka `/hewan` | B | Laporan tadi sudah muncul (status Baru) | ⏳ |
| 3. Ubah status ke "Siap Diadopsi" | B | Status berubah | ⏳ |
| 4. Buka `/katalog` | A | Hewan tadi muncul | ⏳ |
| 5. Isi dan kirim form adopsi | A | Pengajuan tersimpan "Menunggu Verifikasi" | ⏳ |

## Bug yang Ditemukan
| No | Deskripsi | Ditemukan di | Penanggung jawab | Status |
|---|---|---|---|---|
| | | | | |
