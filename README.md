# TrackIQ ITS: redesain website

Final project mata kuliah Pemrograman Web ITS, Kelompok 7. Redesain website [trackiqits.com](https://trackiqits.com) milik TrackIQ ITS, divisi telemetri tim riset Wiranala ITS.

> **Mulai dari [plan.md](plan.md).** Isinya pembagian tugas, fakta resmi (kontak, harga, angka sesi), desain, aturan kode, spesifikasi setiap halaman, dan alur kerja Git.

- **Website:** https://alkhalifi-nfs.github.io/fp-pweb-trackiqits-kel7/
- **Mata kuliah:** ER234302 Pemrograman Web (M), Semester Gasal 2026/2027, Kelompok 7
- **Dosen pengampu:** Bintang Nuralamsyah, S.Kom., M.Kom.
- **Mitra:** TrackIQ ITS ([trackiqits.com](https://trackiqits.com))
- **Desain:** Figma "TrackIQ ITS - Revisi UI v2" (tautannya ada di grup tim)
- **Catatan penggunaan AI:** [AI-LOG.md](AI-LOG.md)

Website ini hanya memakai HTML, CSS, dan JavaScript biasa: tanpa framework, tanpa proses build, dan tanpa server sendiri.

## Anggota dan pembagian kerja

| Nama | GitHub | Bagian | File milik |
|---|---|---|---|
| Muhammad Nafis Al Khalifi | [alkhalifi-nfs](https://github.com/alkhalifi-nfs) | Fondasi tampilan (warna, huruf, header, footer, tombol, komponen bersama), Beranda, Produk, pengaturan repo | `css/dasar.css`, `js/menu.js`, `index.html`, `css/beranda.css`, `produk.html`, `css/produk.css`, `README.md` |
| Daniel Dhaniswara | [Danieldd28](https://github.com/Danieldd28) | Cara kerja, Sesi, Detail sesi, Rekor dan bandingkan sesi, Live | `cara-kerja.html`, `css/cara-kerja.css`, `sesi.html`, `sesi-detail.html`, `rekor.html`, `css/sesi.css`, `live.html`, `css/live.css`, `js/data.js`, `js/sesi.js`, `js/sesi-detail.js`, `js/rekor.js`, `js/live.js`, folder `data/` |
| Hafidz Nur Ikhsan Isnaeni (Pisnur) | [CPisnur](https://github.com/CPisnur) | Kontak, Pesan unit, dan gaya formulir | `kontak.html`, `css/kontak.css`, `js/kontak.js`, `pesan.html`, `css/pesan.css`, `js/pesan.js`, `css/formulir.css` |

Setiap anggota menulis, menguji, dan menjelaskan file miliknya sendiri. Aturan lengkapnya ada di [plan.md bagian 2](plan.md#2-pembagian-tugas).

## Menjalankan di komputer sendiri

Data sesi dibaca dengan `fetch()`, jadi halaman harus dibuka lewat server lokal. Bila file dibuka langsung (alamatnya `file://`), data tidak akan termuat.

1. **VS Code:** pasang ekstensi *Live Server*, klik kanan `index.html`, lalu pilih *Open with Live Server*.
2. **Python:** buka terminal di folder ini, jalankan `python -m http.server 8000`, lalu buka http://localhost:8000.

## Status

Semua tahap ditargetkan selesai 8 Desember 2026 sebelum pukul 23.59. Rinciannya ada di [plan.md bagian 3](plan.md#3-tahapan-kerja).

- [x] Tahap 0: repo, plan.md, aset gambar dan data (8 Desember 2026)
- [x] Tahap 1: fondasi tampilan dan GitHub Pages (8 Desember 2026)
- [ ] Tahap 2: semua halaman (Beranda dan Produk selesai 8 Desember 2026)
- [ ] Tahap 3: gabung dan uji silang
- [ ] Tahap 4: cek website online, AI-LOG.md, lalu kumpulkan tugas

## Sumber konten

- Teks, jejak lintasan, dan rekaman RaceBox: website TrackIQ ITS (trackiqits.com).
- Desain, ikon, grafik kecil, dan ilustrasi unit: Figma "TrackIQ ITS - Revisi UI v2" Kelompok 7.
- Huruf Archivo dan Big Shoulders Display dari Google Fonts. Peta dari Google Maps.
