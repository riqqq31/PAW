---
name: PawCare
description: Kartu rekam hewan terlantar — lapor, cap status, adopsi.
colors:
  forest: "#2E5B45"
  stamp: "#A3311F"
  paper: "#E9E4DA"
  card: "#FCFAF4"
  strip: "#F4F0E6"
  ink: "#1D1B17"
  muted: "#6B6459"
  rule: "#BDB5A4"
typography:
  display:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.card}"
    padding: "10px 16px"
    rounded: "{rounded.none}"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "rgba(46, 91, 69, 0.9)"
    textColor: "{colors.card}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    padding: "10px 16px"
    rounded: "{rounded.none}"
  animal-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    padding: "12px"
    rounded: "{rounded.none}"
  status-stamp:
    backgroundColor: "{colors.card}"
    textColor: "{colors.stamp}"
    padding: "4px 10px"
    rounded: "{rounded.none}"
---

# Design System: PawCare

## Overview

**Creative North Star: "Buku Kesehatan Hewan"**

PawCare terlihat seperti buku kesehatan hewan di klinik: tumpukan kartu rekam bertanggal di atas meja, bukan deretan kartu aplikasi. Setiap laporan warga menjadi satu kartu bernomor; setiap perubahan status menjadi cap karet yang menempel dan membawa tanggalnya sendiri. Data dibaca sebagai isian formulir — label kapital kecil, garis titik, angka tabular — sehingga pelapor, relawan, dan calon adopter membaca benda yang sama.

Permukaannya kertas: bidang gading, tinta hitam, dan satu warna cap. Tidak ada bayangan, tidak ada sudut membulat, tidak ada gradien. Kedalaman datang dari lapisan tonal (kepala kartu yang lebih gelap, garis pemisah) dan dari cap yang duduk miring di atas kertas, bukan dari efek.

Karakter yang ditolak: kartu aplikasi bersudut lembut dengan foto besar dan pil status berwarna. Status di sini bukan pil; ia cap bertanggal yang tidak pernah hilang, hanya ditimpa cap baru.

**Key Characteristics:**
- Kartu bernomor dengan kepala strip dan isian bergaris titik.
- Cap status miring −2°, bertanggal, satu per kartu.
- Bidang gading rata tanpa bayangan dan tanpa radius.
- Slab serif untuk judul, sans humanis untuk data, kapital ber-tracking untuk label.
- Aksi utama hijau tua selebar kolom; aksi kedua bergaris.

## Colors

Palet cetak: kertas gading, tinta besi, satu merah cap, satu hijau validasi.

### Primary
- **Forest Validation** (`{colors.forest}`): aksi utama, tautan, fokus, dan cap status yang sudah tuntas. Satu-satunya warna yang boleh memenuhi bidang lebar.

### Secondary
- **Vermilion Stamp** (`{colors.stamp}`): cap "Baru", galat validasi, dan pesan gagal. Dipakai sebagai tinta cap, bukan sebagai latar bidang besar.

### Neutral
- **Ivory Desk** (`{colors.paper}`): bidang halaman dan bilah navigasi.
- **Record Stock** (`{colors.card}`): permukaan kartu, isian, dan tombol sekunder.
- **Header Tint** (`{colors.strip}`): kepala kartu dan bidang angka ringkasan.
- **Iron Ink** (`{colors.ink}`): teks utama dan garis judul 2px.
- **Faded Carbon** (`{colors.muted}`): label, keterangan, dan teks sekunder.
- **Ruled Line** (`{colors.rule}`): garis 1px, garis titik isian, dan batas bidang.

### Named Rules
**The One Ink Rule.** Merah cap hanya untuk keadaan yang menuntut perhatian: status baru dan galat. Jangan memakainya untuk dekorasi atau untuk status yang sudah tuntas.

**The Dated Stamp Rule.** Warna status tidak pernah berdiri sendiri; teks status dan tanggalnya selalu ikut tercetak. Kalau salah satu hilang, capnya bukan cap.

## Typography

**Display Font:** Bitter (dengan Georgia, serif)
**Body Font:** Public Sans (dengan system-ui, sans-serif)
**Label Font:** Public Sans, kapital ber-tracking

**Character:** Slab serif yang tenang untuk judul dan cap, berpasangan dengan sans netral yang rapat untuk isian. Judul terasa tercetak; data terasa dibaca cepat.

### Hierarchy
- **Display** (700, 24px/1.1, −0.01em): judul halaman dan angka ringkasan.
- **Title** (700, 16px/1.3): subjudul bagian seperti "Kartu terbaru".
- **Body** (400–500, 14px/1.55): paragraf pengantar dan isian kartu; kolom baca dibatasi `max-w-prose` (65–75ch).
- **Small** (400, 12px/1.5): deskripsi kartu, lokasi, dan tautan "Lihat detail".
- **Label** (600, 9–10px, 0.10–0.18em, kapital): label isian, kepala kartu, dan teks tombol.

### Named Rules
**The Serial Rule.** Nomor kartu dan tanggal memakai angka tabular. Nomor adalah identitas yang dikutip relawan di percakapan; jangan biarkan lebarnya melompat.

## Layout

Bidang kerja tunggal selebar `max-w-4xl` (896px) dengan padding 16px, di dalam bilah navigasi lengket dan footer bergaris. Beranda menyusun: judul + tanggal pembaruan, paragraf pengantar, dua aksi, strip angka tiga kolom, lalu tumpukan kartu. Kartu satu kolom di 375px dan dua kolom mulai `sm` (640px). Jarak antar-kartu 12px, jarak antar-bagian 24–28px, dan lebih banyak ruang di atas judul bagian daripada di bawahnya.

Kartu mengisi tinggi barisnya; baris cap dan tautan selalu menempel di kaki kartu. Tidak ada gulir horizontal di 375px.

## Elevation & Depth

Rata sepenuhnya. Tidak ada `box-shadow` di sistem ini. Kedalaman dibaca dari urutan tonal — kepala kartu `strip` di atas badan `card`, bidang `paper` di belakang keduanya — dan dari garis 1px serta garis titik. Cap status memberi satu-satunya "ketinggian" ilusi lewat rotasi, bukan lewat bayangan.

## Shapes

Sudut mati di semua elemen: tombol, kartu, isian, pilihan, dan cap memakai radius 0. Bentuknya persegi panjang cetak. Satu-satunya penyimpangan bentuk adalah rotasi −2° pada cap status; tidak ada elemen lain yang boleh miring. Garis bingkai 1px untuk kartu dan isian, 2px untuk cap dan garis judul.

## Components

### Buttons
- **Shape:** persegi panjang, radius 0.
- **Primary:** latar `forest`, teks `card`, padding 10px 16px, teks 14px semibold kapital ber-tracking 0.08em.
- **Secondary:** latar `card`, teks `ink`, bingkai 1px `rule`, padding sama.
- **Hover / Focus:** hover menggeser latar ke `forest/90` (primary) atau `strip` (secondary) dengan transisi 150ms; fokus memakai ring 2px `forest` dengan offset 2px di atas `paper`.
- **Disabled:** opasitas 50% dan kursor terlarang; tidak ada perubahan warna.

### Cards / Containers
- **Corner Style:** radius 0.
- **Background:** badan `card`; kepala `strip`.
- **Border:** 1px `rule` penuh.
- **Internal Padding:** 12px; kepala kartu 6px 12px.
- **Header:** kiri label kapital "Kartu hewan" 9px, kanan nomor seri `No. 00X` 12px Bitter.
- **Identity grid:** dua kolom `64px 1fr`, baris bergaris titik `rule`, label 9px kapital, nilai 12px.

### Status Stamp (signature)
- **Shape:** kotak radius 0, bingkai 2px, rotasi −2°.
- **Content:** status kapital 10px Bitter 700 ber-tracking 0.12em, lalu tanggal 8px Public Sans di bawahnya.
- **Color assignment:** `stamp` untuk Baru, `ink` untuk Dalam Penanganan, `muted` untuk Dirawat, `forest` untuk Siap Diadopsi.
- **Date source:** `updated_at` hewan, diformat `id-ID` (`1 Des 2026`), kapital.
- **Behavior:** statis; tidak ada animasi masuk. Satu kartu satu cap.

### Inputs / Fields
- **Style:** latar `card`, bingkai 1px `rule`, radius 0, padding 10px 12px, teks 14px.
- **Label:** Public Sans 10px kapital 0.14em `muted`, di atas field.
- **Focus:** ring 2px `forest`, offset 2px.
- **Error:** bingkai `stamp`, pesan 12px `stamp` di bawah field dengan `role="alert"`.

### Navigation
- **Style:** bilah lengket di atas, latar `paper` 95% dengan blur, garis bawah 1px `rule`; wordmark "PawCare" Bitter 18px.
- **Links:** 11px semibold kapital 0.1em `muted`; aktif `ink` dengan garis bawah `forest` 2px.
- **Mobile:** di bawah `sm`, tautan dilipat menjadi tombol "Menu" bergaris yang membuka daftar vertikal.

## Do's and Don'ts

### Do:
- **Do** cetak tanggal di bawah setiap cap status, diambil dari `updated_at`.
- **Do** pertahankan kepala kartu strip dan nomor seri `No. 00X` di setiap kartu.
- **Do** pakai radius 0, garis 1px, dan latar tonal untuk memisahkan bidang.
- **Do** biarkan lokasi membungkus penuh; jangan potong dengan elipsis.
- **Do** pakai `tabular-nums` untuk nomor, tanggal, dan angka ringkasan.

### Don't:
- **Don't** menambah `box-shadow`, gradien, atau sudut membulat.
- **Don't** mengganti cap dengan pil status berwarna atau badge tanpa tanggal.
- **Don't** memakai merah cap untuk status yang sudah tuntas atau untuk hiasan.
- **Don't** membuat pola kartu ikon + judul + teks; kartu di sini adalah rekam, bukan kontainer generik.
- **Don't** menaruh kicker atau label kecil di atas judul halaman; judul berdiri sendiri.
