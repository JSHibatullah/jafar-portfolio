# Ja'far Shodiq Hibatullah — Portfolio

Website portofolio personal Ja'far Shodiq Hibatullah, mahasiswa Teknologi
Informasi Universitas Gadjah Mada, peneliti muda, dan pengembang produk
teknologi.

## Fitur

- Desain editorial-modern yang responsif.
- Animasi fade-in dan fade-out berbasis viewport.
- Profil, pengalaman, penghargaan, karya, kemampuan, dan sertifikasi.
- Kontak langsung dan CV yang dapat diunduh.
- Dukungan reduced motion untuk aksesibilitas.

## Penghargaan dan tampilan

Bagian Prestasi menampilkan 40 penghargaan, hasil seleksi, serta pendanaan pada
2022–2026 berdasarkan CV pemilik, termasuk periode PF Muda 2026–2027. Data
berada di `app/achievements.ts`; tambahkan entri di sana untuk memperbarui
arsip per tahun dan jumlah capaian secara bersamaan. Peringkat, finalis,
semifinalis, serta pendanaan ditampilkan dengan status masing-masing.

Judul memakai Manrope dan isi memakai DM Sans melalui `next/font`, dengan
font yang disajikan dari aset website. Navigasi tahun dan kartu prestasi
dapat digunakan tanpa JavaScript. Tampilan menyesuaikan layar ponsel,
tablet, dan desktop, dengan fokus keyboard dan dukungan reduced motion.

Header tetap terlihat saat halaman digulir, dengan blur dan latar transparan
yang menyesuaikan kontras setelah melewati bagian atas halaman. Bagian HKI
memuat lima hak cipta dan satu paten, berdasarkan CV serta konfirmasi terbaru
pemilik pada 18 Desember 2026. Datanya berada di
`app/intellectual-property.ts`. Nomor pencatatan baru tidak ditampilkan
tanpa data dari pemilik.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

## Validasi

```bash
npm test
npm run build:pages
```

Deployment publik dilakukan otomatis melalui GitHub Pages dari branch `main`.
