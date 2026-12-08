# Plan proyek: Redesain Website TrackIQ ITS

Kelompok 7 · Pemrograman Web ITS 2026 · versi 8 Desember 2026

Dokumen ini acuan bersama tim. Setiap anggota membacanya sebelum mulai menulis kode, supaya isi, tampilan, dan nama file di semua halaman sama.

**Tiga aturan utama**

1. Kalau kode berbeda dengan plan ini, plan ini yang benar. Perbaiki kodenya, atau ubah plan lewat pull request, lalu kabari tim di grup.
2. Kontak, harga, dan angka sesi hanya disalin dari [4. Fakta resmi](#4-fakta-resmi). Jangan mengetik dari ingatan.
3. Hal yang belum pasti ada di [12. Menunggu konfirmasi](#12-menunggu-konfirmasi). Jangan menebak.

## Daftar isi

1. [Ringkasan proyek](#1-ringkasan-proyek)
2. [Pembagian tugas](#2-pembagian-tugas)
3. [Tahapan kerja](#3-tahapan-kerja)
4. [Fakta resmi](#4-fakta-resmi)
5. [Desain](#5-desain)
6. [Folder dan file](#6-folder-dan-file)
7. [Aturan menulis kode](#7-aturan-menulis-kode)
8. [Spesifikasi halaman](#8-spesifikasi-halaman)
9. [Data sesi](#9-data-sesi)
10. [Alur kerja Git](#10-alur-kerja-git)
11. [Pengujian dan definisi selesai](#11-pengujian-dan-definisi-selesai)
12. [Menunggu konfirmasi](#12-menunggu-konfirmasi)
13. [Penggunaan AI](#13-penggunaan-ai)

## 1. Ringkasan proyek

- **Mitra:** TrackIQ ITS, divisi tim riset Wiranala ITS yang membuat sistem telemetri kendaraan untuk pengujian di Sirkuit ITS, Surabaya.
- **Yang dibuat:** redesain website [trackiqits.com](https://trackiqits.com) mengikuti desain Figma tim, ditambah halaman Kontak, Produk, dan Pesan unit.
- **Teknologi:** HTML, CSS, dan JavaScript biasa. Tanpa framework, tanpa proses build, tanpa server sendiri. Data sesi dibaca dari file JSON di folder `data/`.
- **Deploy:** GitHub Pages sebagai tautan percobaan, sesuai proposal bagian H. Website asli trackiqits.com baru diganti setelah disetujui mitra.
- **Masuk tim:** tidak dibuat ulang. Menunya membuka login asli di trackiqits.com, jadi area tim (unggah CSV, pengaturan data publik) tetap berjalan seperti sekarang.

**Target yang diukur** (proposal C4, D3, dan D5):

1. Dari halaman mana pun, pengunjung bisa membuka WhatsApp atau formulir kontak dalam maksimal 2 klik.
2. Formulir menampilkan pesan error di halaman bila isian kosong atau salah.
3. Tautan yang dibagikan menampilkan judul, deskripsi, dan gambar pratinjau.
4. Semua halaman rapi di HP 360 px tanpa geser ke samping, dan terbuka lewat HTTPS.
5. Halaman Live berubah tanpa memuat ulang dan menampilkan "Data tertunda" bila data berhenti.

**Di luar ruang lingkup** (proposal D4): perangkat keras modul dan cara modul mengirim data, pembayaran online, aplikasi mobile, dan akun media sosial. Formulir tidak menyimpan data.

## 2. Pembagian tugas

| Anggota | Bagian | File milik |
|---|---|---|
| **Nafis** | Fondasi tampilan (warna, huruf, header, footer, tombol, komponen bersama), Beranda, Produk, pengaturan repo | `css/dasar.css`, `js/menu.js`, `index.html`, `css/beranda.css`, `produk.html`, `css/produk.css`, `README.md` |
| **Daniel** | Cara kerja, Sesi, Detail sesi, Rekor dan bandingkan sesi, Live | `cara-kerja.html`, `css/cara-kerja.css`, `sesi.html`, `sesi-detail.html`, `rekor.html`, `css/sesi.css`, `live.html`, `css/live.css`, `js/data.js`, `js/sesi.js`, `js/sesi-detail.js`, `js/rekor.js`, `js/live.js`, folder `data/` |
| **Pisnur** | Kontak, Pesan unit, dan gaya formulir | `kontak.html`, `css/kontak.css`, `js/kontak.js`, `pesan.html`, `css/pesan.css`, `js/pesan.js`, `css/formulir.css` |

- Setiap anggota menulis, menguji, dan menjelaskan file miliknya sendiri saat ujian lisan.
- Jangan mengubah file milik anggota lain. Kalau butuh perubahan, bilang ke pemiliknya di grup supaya dia yang mengubahnya.
- Tag `<head>` (judul, meta description, Open Graph) di setiap halaman ditulis pemilik halaman itu dengan templat di [bagian 7](#7-aturan-menulis-kode).
- Pengaturan repo (mengundang anggota, GitHub Pages) hanya bisa dilakukan pemilik repo, yaitu Nafis.
- Tidak ada review wajib. Setiap anggota memeriksa sendiri pull request-nya, lalu langsung me-merge-nya ([bagian 10](#setiap-mengerjakan-bagian-baru)).

## 3. Tahapan kerja

| Tahap | Pekerjaan | Siapa | Perkiraan lama | Target tanggal |
|---|---|---|---|---|
| 0. Persiapan | Repo, plan.md, aset gambar dan data | Nafis | selesai | 8 Desember 2026 |
| 1. Fondasi | `css/dasar.css` bagian dasar (warna, huruf, tata letak, tombol, header, footer, judul halaman), `js/menu.js`, kerangka `index.html`, menyalakan GitHub Pages | Nafis | 2 hari | |
| 1. Fondasi (bersamaan) | Struktur HTML halaman sendiri dan logika JavaScript. Tampilan belum perlu rapi | Daniel, Pisnur | 2 hari | |
| 2. Halaman | Nafis menyelesaikan komponen bersama lebih dulu, lalu Beranda dan Produk. Daniel dan Pisnur menata dan melengkapi halamannya | Semua | ±1 minggu | |
| 3. Gabung dan uji | Uji silang halaman anggota lain ([bagian 11](#11-pengujian-dan-definisi-selesai)), lalu perbaikan | Semua | 2–3 hari | |
| 4. Selesai | Cek website online, lengkapi AI-LOG.md, latihan menjelaskan kode | Semua | 1–2 hari | |

- Target tanggal diisi bersama di rapat pertama. Patokan dari proposal bagian G: demo awal ke mitra di Minggu 14, uji akhir dan serah terima di Minggu 16.
- Selama Tahap 1 header dan footer belum ada. Tulis dulu `<!-- header -->` dan `<!-- footer -->` sebagai penanda, lalu salin dari `index.html` setelah Tahap 1 selesai.
- Urutan komponen bersama di Tahap 2: struk, lencana, kartu Live, tabel banding, alur, daftar kontak, harga, peta rekor, ajakan. Sambil menunggu, tata dulu bagian halaman yang tidak memakai komponen itu.

## 4. Fakta resmi

Salin dari tabel di bawah. Di dalam atribut HTML, tanda `&` pada alamat ditulis `&amp;`.

### Identitas dan kontak

| Data | Teks | Tautan |
|---|---|---|
| Nama | TrackIQ ITS | |
| Keterangan | TrackIQ ITS adalah divisi tim riset Wiranala ITS. Kami membuat sistem telemetri kendaraan untuk pengujian di Sirkuit ITS. | |
| Alamat | Sirkuit ITS, Jl. Teknik Kimia, Keputih, Surabaya | |
| Baris kedua alamat | STP Otomotif, Institut Teknologi Sepuluh Nopember | |
| WhatsApp | 0881-3373-340 ([lihat bagian 12](#12-menunggu-konfirmasi)) | `https://wa.me/628813373340?text=Halo%20TrackIQ%20ITS` |
| Email | trackiq.stp@gmail.com | `mailto:trackiq.stp@gmail.com` |
| Instagram | @trackiq.its | `https://www.instagram.com/trackiq.its/` |
| Masuk tim | Masuk tim | `https://trackiqits.com/login/` |
| Peta (iframe) | Judul iframe: Peta lokasi Sirkuit ITS di Google Maps | `https://maps.google.com/maps?q=-7.2782898,112.8&z=16&output=embed` |
| Tautan peta | Buka di Google Maps → | `https://www.google.com/maps/search/?api=1&query=Sirkuit%20ITS&query_place_id=ChIJ3-bBBwD71y0RYE_ixpcKxY0` |
| Baris bawah footer | TrackIQ ITS, divisi tim riset Wiranala ITS. Redesain oleh Kelompok 7, Pemrograman Web ITS 2026. | |

### Unit dan harga

Varian dan harga masih **contoh**, setara kisaran pasar di Indonesia ([bagian 12](#12-menunggu-konfirmasi)).

| Kode `?unit=` | Nama | Harga | Satuan | Isi |
|---|---|---|---|---|
| `logger` | Unit logger | Rp 4.900.000 | per unit | GPS 10 Hz, RPM, MicroSD. Tanpa modem 4G. Untuk latihan dan pengujian harian, dianalisis setelah run. |
| `lengkap` | Unit lengkap, berlabel "Paling lengkap" | Rp 7.500.000 | per unit | GPS 10 Hz, RPM, MicroSD, dan modem 4G. Kirim data tiap 100 ms ke halaman Live. |
| `paket2` | Paket 2 unit | Rp 13.500.000 | per paket | Dua unit lengkap, untuk tim yang memantau dua kendaraan sekaligus. |

- Di dekat setiap harga tulis "Varian dan harga contoh, setara kisaran pasar di Indonesia." Di ringkasan Pesan unit tulis "Harga contoh, belum final."
- Gambar unit masih ilustrasi dari Figma. Beri keterangan "Ilustrasi. Foto produk menyusul."
- Pembayaran tidak dilakukan di website.

### Hasil sesi

Angka lengkap ada di `data/sesi.json`. Halaman Sesi, Detail sesi, Rekor, dan Live membaca file itu. Hanya struk rekor di Beranda yang ditulis langsung di HTML.

| Ukuran | Sesi #09 | Sesi #10 |
|---|---|---|
| Tanggal | 31 Oktober 2026 | belum diketahui, tulis "Tanggal menyusul" |
| Jenis dan sumber data | Drag 400 m, RaceBox | Drag 400 m, RaceBox |
| 60 ft dari diam | 2,565 s | 2,959 s |
| 100 m dari diam | 6,616 s | 7,675 s |
| 200 m dari diam | 10,314 s | 11,674 s |
| 400 m dari diam | 17,78 s | 19,524 s |
| 0–100 km/j | 8,27 s | 12,16 s |
| Kecepatan puncak | 111,2 km/j | 104,7 km/j |

- Semua rekor lintasan saat ini dipegang Sesi #09.
- Struk rekor di Beranda menampilkan kecepatan puncak 111,2 km/j, 60 ft 2,56 s, 400 m 17,78 s, dan 0–100 km/j 8,27 s.
- 0–100 km/j Sesi #09 dihitung TrackIQ dari data RaceBox. 0–100 km/j dan kecepatan puncak Sesi #10 dihitung dari rekaman 10 sampel per detik.
- Rekaman MicroSD di modul tetap jadi acuan hasil resmi.

### Cara menulis

- Angka memakai koma desimal. Waktu ditulis 2 angka di belakang koma dan kecepatan 1 angka, dibulatkan dengan `toFixed()` seperti website lama (2,565 tampil 2,56).
- Satuan: `s`, `m`, dan `km/j` (bukan km/h). Contoh: 17,78 s; 111,2 km/j.
- Nama sesi selalu dua digit: Sesi #09.
- Tanggal: 31 Oktober 2026.
- Nama menu dan tombol: Beranda, Produk, Cara kerja, Sesi, Rekor, Live, Kontak, Masuk tim, Pesan unit.
- Teks diketik dengan huruf besar hanya di awal kalimat. Judul tampil kapital karena CSS (`text-transform: uppercase`), bukan karena diketik kapital.
- Pengunjung disapa "kamu".

## 5. Desain

- **Sumber:** Figma tim "TrackIQ ITS - Revisi UI v2". Tautannya ada di grup tim dan sengaja tidak ditaruh di repo publik.
- Figma menggambar **Beranda, Produk, dan Pesan unit** untuk desktop 1280 px dan HP 360 px, termasuk keadaan error formulir. Halaman lain memakai warna, huruf, dan komponen yang sama, mengikuti [bagian 8](#8-spesifikasi-halaman).

### Warna

Ditulis sebagai variabel di `:root` dalam `css/dasar.css`, dengan nama yang sama dengan Figma.

| Variabel | Kode | Dipakai untuk |
|---|---|---|
| `--aspal-900` | `#1d1f23` | latar gelap, teks utama, tombol bawaan |
| `--aspal-800` | `#25282d` | kartu dan panel di latar gelap, kolom yang disorot di tabel |
| `--aspal-700` | `#30343a` | kotak ikon alur, pil redup, garis atas footer |
| `--aspal-600` | `#454a52` | garis di latar gelap |
| `--oranye` | `#ff5a1f` | warna utama: latar oranye, tombol oranye, lencana |
| `--oranye-tua` | `#b93807` | nomor langkah "Cara memesan" |
| `--hijau-live` | `#3bd27f` | titik Live |
| `--redup-gelap` | `#a9adb5` | teks redup di latar gelap |
| `--redup-terang` | `#5e636b` | teks redup di latar terang |
| `--marka` | `#fbfbf9` | kartu, struk, isian formulir |
| `--beton-300` | `#c2c5be` | garis di latar terang |
| `--beton-200` | `#dddfd9` | latar beton |
| `--beton-100` | `#eeefeb` | latar terang dan latar halaman |
| `--putih` | `#ffffff` | teks di latar gelap |
| `--merah` | `#b42318` | pesan error, tepi isian yang salah |
| `--merah-muda` | `#fce8e5` | latar kotak ringkasan error |

Selain itu ada empat warna bantu yang tidak ada di Figma, untuk efek sorot (hover) dan garis tipis:

| Variabel | Kode | Dipakai untuk |
|---|---|---|
| `--oranye-terang` | `#ff7a4a` | tombol oranye saat disorot |
| `--sorot-gelap` | `rgba(29, 31, 35, 0.08)` | tombol bergaris saat disorot |
| `--sorot-terang` | `rgba(255, 255, 255, 0.1)` | tombol bergaris terang saat disorot |
| `--garis-latar-oranye` | `rgba(29, 31, 35, 0.25)` | garis di latar oranye |

### Huruf

- **Teks:** Archivo (tebal 400, 500, 600, 700), ukuran dasar 16 px dengan tinggi baris 26 px.
- **Judul dan angka besar:** Big Shoulders Display, kapital. Judul tebal 800, `h3` tebal 700, `.angka-l` tebal 900.
- Keduanya dimuat dari Google Fonts lewat templat `<head>` di [bagian 7](#7-aturan-menulis-kode).

| Gaya di Figma | Elemen atau kelas | HP | Desktop (mulai 1024 px) |
|---|---|---|---|
| Display/XL | `h1` | 64/60 | 88/80 |
| Display/L | `h2` | 44/40 | 64/60 |
| Display/M | `.judul-sedang` | 44/40 | 44/44 |
| Display/S | `h3` | 32/34 | 32/34 |
| Title/M | `.judul-teks` (Archivo tebal 700) | 18/26 | 18/26 |
| Body/L | `.pengantar` | 16/26 | 20/30 |
| Body/S | `.catatan` | 14/22 | 14/22 |
| Label/S | `.label-kecil` (tebal 500) | 13/18 | 13/18 |
| Numeral/L | `.angka-l` | 44/44 | 64/60 |
| Numeral/M | `.angka-m` | 44/44 | 44/44 |
| Numeral/S | `.angka-s` | 32/32 | 32/32 |

Angka "64/60" artinya ukuran huruf 64 px dan tinggi baris 60 px.

### Tata letak

- **Mobile first.** Gaya ditulis untuk HP dulu. Batas lebar: 600 px (tablet) dan 1024 px (desktop).
- **`.wadah`:** isi paling lebar 1152 px di tengah layar. Jarak isi ke tepi layar (`--tepi`) 16 px di HP, 32 px mulai 600 px, dan 64 px mulai 1024 px.
- **`.bagian`:** jarak atas dan bawah 56 px di HP, 96 px di desktop. **`.bagian-sambung`** dipakai untuk bagian tepat setelah judul halaman, jarak atasnya 24 px di HP dan 48 px di desktop.
- **Kelas latar:** `latar-oranye`, `latar-gelap`, `latar-beton`, dan `latar-terang`. Kelas ini juga mengatur variabel `--warna-redup`, `--warna-aksen`, `--warna-garis`, dan `--warna-fokus`, jadi komponen yang sama otomatis cocok di latar mana pun.
- Footer selalu `latar-gelap`.

### Komponen bersama

Ditulis Nafis di `css/dasar.css`. Pakai kelas ini, jangan membuat versi sendiri.

| Kelas | Bentuk | Dipakai di |
|---|---|---|
| `tombol`, `tombol-oranye`, `tombol-garis`, `tombol-garis-terang`, `tombol-kecil`, `tombol-penuh` | Tombol tinggi 52 px (kecil 44 px), sudut 6 px, garis 2 px. Warna bawaan gelap | Semua |
| `deretan-tombol` | Tombol bertumpuk di HP, berjajar mulai 600 px | Semua |
| `judul-halaman` | Bagian pembuka halaman selain Beranda: `h1` dan `.pengantar` | Semua kecuali Beranda |
| `kepala-bagian` | Judul bagian dengan pengantar atau tombol di kanannya (desktop) | Banyak |
| `pengantar`, `catatan`, `tersembunyi` | Paragraf pembuka, teks kecil, teks khusus pembaca layar | Semua |
| `label-live`, `titik-live` | Tulisan "Live" dengan titik hijau | Menu, kartu Live |
| `pil`, `pil-redup` | Label kecil bersudut bulat | Kartu Live |
| `lencana` | Label oranye, misalnya "Sesi #09" | Beranda, Sesi, Detail sesi, Rekor |
| `kartu-live`, `statistik` | Kartu gelap: label Live, kecepatan besar, grafik, statistik Jarak, Waktu, dan 60 ft | Beranda, Live |
| `struk` | Kartu putih bergerigi di atas dan bawah (`img/gerigi.svg`). Setiap `struk-baris` berisi nama ukuran di kiri dan angka di kanan | Beranda, Sesi, Detail sesi, Rekor |
| `tabel-banding` | Tabel perbandingan, kolom pilihan disorot | Produk, Rekor |
| `alur` | Langkah berurutan dengan ikon di dalam kotak | Beranda, Cara kerja |
| `daftar-kotak` | Daftar dengan kotak kecil berwarna aksen di depan setiap baris | Beranda, Produk, Detail sesi |
| `harga` | "Rp" kecil, angka besar, lalu satuan | Beranda, Produk, Pesan unit |
| `daftar-kontak` | Daftar WhatsApp, email, Instagram, dan alamat | Beranda, Produk, Pesan unit, Kontak |
| `peta-rekor` | Jejak GPS dengan label Start, 100 m, 200 m, dan 400 m. Posisi label lewat kelas `peta-label-start`, `peta-label-100`, `peta-label-200`, dan `peta-label-400` | Beranda, Rekor |
| `ajakan` | Bagian oranye penutup: judul, pengantar, dan tombol | Beranda, Produk, Cara kerja |
| `kartu-produk` | Kartu unit: ilustrasi di atas, lalu nama, harga, poin isi, dan tombol di dasar kartu | Beranda, Produk |

- Gaya formulir (`isian`, `pesan-error`, `ringkasan-galat`, `pesan-berhasil`) ditulis Pisnur di `css/formulir.css`.
- Isian yang salah diberi atribut `aria-invalid="true"` oleh JavaScript. CSS memberi tepi merah lewat selector `[aria-invalid="true"]`.

## 6. Folder dan file

```
fp-pweb-trackiqits-kel7/
├── index.html            Beranda                                  Nafis
├── produk.html           Produk                                   Nafis
├── cara-kerja.html       Cara kerja                               Daniel
├── sesi.html             Daftar sesi                              Daniel
├── sesi-detail.html      Detail satu sesi                         Daniel
├── rekor.html            Rekor dan bandingkan sesi                Daniel
├── live.html             Live                                     Daniel
├── kontak.html           Kontak                                   Pisnur
├── pesan.html            Pesan unit                               Pisnur
├── css/
│   ├── dasar.css         warna, huruf, header, footer, komponen   Nafis
│   ├── beranda.css                                                Nafis
│   ├── produk.css                                                 Nafis
│   ├── cara-kerja.css                                             Daniel
│   ├── sesi.css          Sesi, Detail sesi, dan Rekor             Daniel
│   ├── live.css                                                   Daniel
│   ├── formulir.css      isian formulir Kontak dan Pesan unit     Pisnur
│   ├── kontak.css                                                 Pisnur
│   └── pesan.css                                                  Pisnur
├── js/
│   ├── menu.js           tombol menu di HP, semua halaman         Nafis
│   ├── data.js           fungsi bersama untuk data sesi           Daniel
│   ├── sesi.js                                                    Daniel
│   ├── sesi-detail.js                                             Daniel
│   ├── rekor.js                                                   Daniel
│   ├── live.js                                                    Daniel
│   ├── kontak.js                                                  Pisnur
│   └── pesan.js                                                   Pisnur
├── data/                 sesi.json, rekaman-09.json, rekaman-10.json   Daniel
├── img/                  aset bersama, sudah tersedia            semua boleh menambah
├── plan.md               dokumen ini                             diubah lewat PR
├── README.md                                                     Nafis
└── AI-LOG.md             catatan penggunaan AI                   tiap anggota di bagiannya
```

### CSS dan script tiap halaman

Script dimuat di akhir `<body>`, sesuai urutan di tabel.

| Halaman | CSS | Script |
|---|---|---|
| `index.html` | `dasar.css`, `beranda.css` | `menu.js` |
| `produk.html` | `dasar.css`, `produk.css` | `menu.js` |
| `cara-kerja.html` | `dasar.css`, `cara-kerja.css` | `menu.js` |
| `sesi.html` | `dasar.css`, `sesi.css` | `menu.js`, `data.js`, `sesi.js` |
| `sesi-detail.html` | `dasar.css`, `sesi.css` | `menu.js`, `data.js`, `sesi-detail.js` |
| `rekor.html` | `dasar.css`, `sesi.css` | `menu.js`, `data.js`, `rekor.js` |
| `live.html` | `dasar.css`, `live.css` | `menu.js`, `data.js`, `live.js` |
| `kontak.html` | `dasar.css`, `formulir.css`, `kontak.css` | `menu.js`, `kontak.js` |
| `pesan.html` | `dasar.css`, `formulir.css`, `pesan.css` | `menu.js`, `pesan.js` |

### Aset di `img/`

| File | Dipakai di |
|---|---|
| `ikon.png` | ikon tab browser, semua halaman |
| `og-image.png` | gambar pratinjau tautan (`og:image`), semua halaman |
| `gerigi.svg` | tepi bergerigi struk |
| `kurva-kecepatan.svg` | grafik di kartu Live Beranda |
| `jejak-hero.svg` | hiasan hero Beranda |
| `jejak-rekor.svg` | peta rekor di Beranda dan Rekor |
| `jejak-lokasi.svg` | bagian lokasi di Pesan unit |
| `lintasan.svg` | peta di halaman Live (695 × 142, koordinatnya sama dengan data rekaman) |
| `ikon-sensor.svg`, `ikon-microsd.svg`, `ikon-4g.svg`, `ikon-web.svg` | alur di Beranda dan Cara kerja |
| `grafik-kecepatan.svg`, `grafik-posisi.svg`, `grafik-waktu.svg`, `grafik-rpm.svg`, `grafik-jarak.svg` | "Yang direkam tiap run" di Beranda dan "Isi setiap sampel data" di Cara kerja |
| `ilustrasi-logger.svg`, `ilustrasi-lengkap.svg`, `ilustrasi-paket-2.svg` | kartu unit di Beranda dan Produk |
| `ilustrasi-modul.svg` | judul halaman Pesan unit |
| `ikon-ada.svg`, `ikon-tidak-ada.svg` | tabel banding di Produk |
| `ikon-kesalahan.svg` | ringkasan error formulir Pesan unit |

## 7. Aturan menulis kode

### Umum

- Nama kelas, id, variabel, fungsi, dan komentar memakai bahasa Indonesia. Contoh: `.kartu-live`, `#formulir-kontak`, `tampilkanRingkasan()`.
- Indentasi 2 spasi. File disimpan dengan encoding UTF-8.
- Kode harus sederhana dan bisa kamu jelaskan sendiri saat ujian lisan. Tanpa framework dan tanpa library.

### HTML

Templat `<head>`. Salin, lalu ganti bagian yang ditandai `…`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>… · TrackIQ ITS</title>
  <meta name="description" content="…">
  <meta name="theme-color" content="#1d1f23">

  <!-- Pratinjau saat tautan dibagikan (Open Graph) -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TrackIQ ITS">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="… · TrackIQ ITS">
  <meta property="og:description" content="…">
  <meta property="og:url" content="https://alkhalifi-nfs.github.io/fp-pweb-trackiqits-kel7/….html">
  <meta property="og:image" content="https://alkhalifi-nfs.github.io/fp-pweb-trackiqits-kel7/img/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Logo TrackIQ ITS dan jejak lintasan Sirkuit ITS">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="img/ikon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Big+Shoulders+Display:wght@700;800;900&display=swap">
  <link rel="stylesheet" href="css/dasar.css">
  <link rel="stylesheet" href="css/….css">
</head>
```

- `og:description` sama dengan meta description. `og:url` Beranda adalah `https://alkhalifi-nfs.github.io/fp-pweb-trackiqits-kel7/`.
- **Header dan footer sama persis di semua halaman.** Salin dari `index.html`. Yang berbeda hanya `aria-current="page"` pada menu halaman yang sedang dibuka.
- **Beranda punya header oranye.** Caranya lewat `<body class="halaman-beranda">`, dengan `theme-color` `#ff5a1f`. Halaman lain memakai `<body>` tanpa kelas dan `theme-color` `#1d1f23` dari templat, jadi jangan ikut menyalin kelas itu.
- **Header:** logo teks "TrackIQ ITS" ke `index.html`, menu (Produk, Cara kerja, Sesi, Rekor, Live dengan titik hijau, Kontak), tautan Masuk tim, dan tombol Pesan unit. Di HP, menu dibuka dengan tombol menu (`js/menu.js`), dan Masuk tim ada di dalam menu.
- **Footer:** logo dan keterangan TrackIQ ITS; daftar Halaman (Beranda, Produk, Cara kerja, Sesi, Rekor, Live, Pesan unit, Masuk tim); Kontak (WhatsApp, email, Instagram); Lokasi (alamat); lalu baris bawah footer dari [bagian 4](#4-fakta-resmi).
- Satu `<h1>` per halaman. Urutan judul tidak melompat (`h1`, lalu `h2`, lalu `h3`).
- Pakai elemen yang sesuai: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`. `<button>` untuk aksi di halaman, `<a>` untuk pindah halaman.
- Setiap `<img>` punya `alt` (tulis `alt=""` bila gambar hanya hiasan), `width`, dan `height`.
- Setiap isian formulir punya `<label>`.

### CSS

- Tulis untuk HP dulu. Aturan layar lebar ditaruh tepat di bawah komponennya, di dalam `@media (min-width: 600px)` atau `@media (min-width: 1024px)`.
- Warna, huruf, dan jarak tepi selalu memakai variabel dari `dasar.css`, misalnya `var(--oranye)`. Jangan menulis kode warna langsung.
- Gaya ditulis lewat kelas, bukan lewat id atau atribut `style`.
- Tulis gaya hanya di file CSS milikmu. Jangan memakai nama kelas yang sudah ada di `dasar.css` untuk hal lain.
- Butuh komponen bersama baru atau perubahan di `dasar.css`? Bicarakan dengan Nafis, karena perubahannya ikut ke semua halaman.

### JavaScript

- Script biasa di akhir `<body>` (tanpa `type="module"`).
- Pakai `const` dan `let`, tanpa `var`. Ambil elemen dengan `document.querySelector`. Tambah aksi dengan `addEventListener`, tanpa `onclick` di HTML.
- Ubah teks dengan `textContent`. `innerHTML` hanya untuk menyusun daftar dari data milik sendiri (`data/*.json`), tidak pernah dari isian pengunjung.
- Data JSON dibaca dengan `fetch`, jadi halaman dibuka lewat server lokal ([bagian 11](#11-pengujian-dan-definisi-selesai)).
- Website tidak menyimpan apa pun: tanpa `localStorage`, tanpa cookie, dan tidak mengirim data ke server.
- Tulis komentar singkat di atas setiap fungsi tentang apa yang dikerjakannya.

## 8. Spesifikasi halaman

Kolom "Latar" berisi kelas latar bagian itu. Teks lengkap Beranda, Produk, dan Pesan unit ada di Figma. Halaman lain belum ada di Figma, jadi rancangan di bawah adalah usulan tim yang langsung dipakai tanpa menunggu persetujuan ([bagian 12](#12-menunggu-konfirmasi)).

### Beranda · `index.html` · Nafis

- **Judul tab:** TrackIQ ITS · Telemetri kendaraan langsung di Sirkuit ITS
- **Acuan:** Figma, frame Beranda.

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Hero | oranye | `h1` "Lihat tiap detik run, langsung dari Sirkuit ITS", pengantar, tombol Pesan unit (`pesan.html`) dan Buka Live (`live.html`). Contoh kartu Live: Putar ulang Sesi #09, 86 km/j, grafik `kurva-kecepatan.svg`, Jarak 85 m, Waktu 6,0 s, 60 ft 2,56 s. Hiasan `jejak-hero.svg` |
| 2 | Dari sensor ke layar HP | gelap | Alur 4 langkah berikon: Sensor, MicroSD, Jaringan 4G, Halaman web. Lalu "Yang direkam tiap run": Kecepatan, Posisi, Waktu, RPM, dan Jarak, masing-masing dengan `grafik-*.svg` |
| 3 | Rekor lintasan sejauh ini | beton | Pengantar, tombol Lihat semua sesi (`sesi.html`) dan Bandingkan sesi (`rekor.html`), struk rekor Sesi #09, peta `jejak-rekor.svg` |
| 4 | Satu sistem, dua cara pakai | gelap | Untuk penonton: 3 poin, tombol Buka Live, kartu Live kecil. Untuk anggota tim: 4 poin dan tombol Masuk tim ke login asli |
| 5 | Pilih unit untuk kendaraanmu | terang | Tiga kartu unit dengan ilustrasi, harga, poin isi, dan tombol ke `pesan.html?unit=…`. Tombol Lihat semua produk |
| 6 | Tanya dulu sebelum memesan | oranye | Tombol "Chat WhatsApp 0881-3373-340", email, dan Instagram |

- Kartu Live di Beranda hanya contoh tampilan dengan angka tetap, bukan data berjalan.
- Angka struk rekor harus sama dengan [bagian 4](#4-fakta-resmi).

### Produk · `produk.html` · Nafis

- **Judul tab:** Produk · TrackIQ ITS
- **Acuan:** Figma, frame Produk.

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | beton | `h1` Produk, pengantar, catatan harga contoh |
| 2 | Daftar unit | terang | Unit lengkap sebagai unggulan: label "Paling lengkap", ilustrasi, 3 poin, harga, tombol Pesan unit lengkap dan Bandingkan unit (ke `#banding`). Di bawahnya Unit logger dan Paket 2 unit. Keterangan "Ilustrasi. Foto produk menyusul." |
| 3 | Bandingkan unit (`id="banding"`) | gelap | Tabel tiga kolom: Logger, Lengkap (disorot), 2 unit. Baris: harga, GPS 10 Hz, RPM dan jarak, rekaman MicroSD, waktu 60 ft / 400 m / 0–100 km/j, modem 4G (Logger tidak punya), jumlah unit (1, 1, 2), dan tombol pesan. Catatan "Sensor dan modul sesuai situs TrackIQ ITS. Varian dan harga contoh." |
| 4 | Cara memesan | terang | 3 langkah: Pilih unit, Kirim pesanan, Tunggu balasan tim |
| 5 | Tanya dulu sebelum memesan | oranye | Sama dengan Beranda |

- Di HP, tabel memakai label pendek (Logger, Lengkap, 2 unit) supaya muat di 360 px.

### Pesan unit · `pesan.html` · Pisnur

- **Judul tab:** Pesan unit · TrackIQ ITS
- **Acuan:** Figma, frame Pesan unit, termasuk keadaan error.

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | gelap | `h1` Pesan unit, pengantar yang menyebut "Pembayaran tidak dilakukan di website", ilustrasi `ilustrasi-modul.svg` |
| 2 | Formulir | terang | Pilih unit: 3 pilihan radio dengan harga, bawaannya Unit lengkap. Jumlah 1–10 dengan tombol − dan +. Data pemesan: Nama lengkap dan Email (wajib), Tim atau instansi dan Catatan untuk tim (opsional). Ringkasan pesan: unit, harga, jumlah, perkiraan total, "Harga contoh, belum final.", langkah "Setelah kamu kirim", tombol Kirim lewat WhatsApp dan Kirim lewat email. Kotak "Belum yakin pilih yang mana?" dengan tombol Chat WhatsApp |
| 3 | Datang atau hubungi langsung | beton | Peta `jejak-lokasi.svg` dan daftar kontak (lokasi, WhatsApp, email, Instagram) |

Perilaku `js/pesan.js`:

1. `pesan.html?unit=logger` (atau `lengkap`, `paket2`) memilih unit dari alamat. Tombol di Beranda dan Produk memakai alamat ini.
2. Ringkasan dan perkiraan total (harga × jumlah) diperbarui setiap kali unit atau jumlah berubah. Rupiah ditulis dengan `toLocaleString('id-ID')`.
3. Saat dikirim dan ada isian salah, muncul kotak "Ada N isian yang perlu diperbaiki" (dengan `ikon-kesalahan.svg`) berisi tautan ke setiap isian yang salah. Pesan error juga tampil di bawah isiannya, dan isian diberi `aria-invalid="true"`.
4. Bila semua benar, pesan disusun lalu dibuka di WhatsApp atau email, sesuai tombol yang ditekan (`event.submitter.value`). Subjek email: "Pesanan (nama unit) dari website".

| Isian | Bila kosong | Bila salah |
|---|---|---|
| Nama lengkap | Isi nama lengkap agar tim tahu siapa yang memesan. | Kurang dari 2 huruf: Nama minimal 2 huruf. |
| Email | Isi email agar tim bisa membalas. Contoh: nama@email.com | Tidak berbentuk teks@teks.teks: Alamat email belum lengkap. Contoh: nama@email.com |

Isi pesan yang disusun (baris instansi dan catatan hanya muncul bila diisi):

```
Halo TrackIQ ITS, saya ingin memesan.

Unit: Unit lengkap
Jumlah: 1
Perkiraan total: Rp 7.500.000

Nama: …
Email: …
Tim atau instansi: …

Catatan: …
```

### Kontak · `kontak.html` · Pisnur

- **Judul tab:** Kontak · TrackIQ ITS
- **Acuan:** belum ada di Figma. Pakai komponen bersama dan gaya formulir yang sama dengan Pesan unit.

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | beton | `h1` Kontak, pengantar: untuk sponsor, kerja sama, kunjungan ke Sirkuit ITS, atau pertanyaan tentang data |
| 2 | Kontak langsung dan lokasi | beton | Kiri: daftar kontak (WhatsApp, Email, Instagram, Alamat) dan tombol Chat di WhatsApp. Kanan: "Lokasi Sirkuit ITS" dengan peta Google Maps (`iframe` dengan `title` dan `loading="lazy"`) dan tautan Buka di Google Maps |
| 3 | Kirim pesan | terang | Formulir: Nama, Email untuk balasan, Keperluan, dan Pesan. Dua tombol kirim (WhatsApp dan email). Catatan "Data tidak disimpan di website. Isian dirangkai jadi pesan untuk tim TrackIQ ITS." |

Aturan isian `js/kontak.js` (semua wajib):

| Isian | Aturan |
|---|---|
| Nama | minimal 2 huruf |
| Email untuk balasan | berbentuk teks@teks.teks |
| Keperluan | pilih salah satu: Sponsor atau kerja sama; Kunjungan ke Sirkuit ITS; Pertanyaan tentang data atau sesi; Lainnya |
| Pesan | minimal 10 karakter |

- Pesan error tampil di bawah isian, fokus pindah ke isian salah yang pertama, dan error hilang begitu isian diperbaiki.
- Isi pesan: "Halo TrackIQ ITS, saya (nama).", keperluan, isi pesan, dan email untuk balasan. Subjek email: "Pesan dari website: (keperluan)".
- Setelah pesan dibuka, tampilkan keterangan berhasil di elemen `role="status"`.

### Cara kerja · `cara-kerja.html` · Daniel

- **Judul tab:** Cara kerja · TrackIQ ITS
- **Acuan:** belum ada di Figma.

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | beton | `h1` Cara kerja, pengantar |
| 2 | Empat tahap dalam sepersepuluh detik | gelap | Alur T1 Sensor membaca, T2 Modul menyimpan, T3 4G mengirim, T4 Web menampilkan, dengan ikon yang sama seperti di Beranda |
| 3 | Isi setiap sampel data | terang | Waktu GPS, Posisi, Kecepatan, RPM, serta Jarak dan waktu run, masing-masing dengan `grafik-*.svg` |
| 4 | Ukuran di lintasan drag | beton | Daftar istilah: 60 ft (18,288 m pertama), 100 m dan 200 m, 400 m, 0–100 km/j, Kecepatan puncak |
| 5 | Kalau sinyal 4G putus | oranye | Penjelasan "Data tertunda" dan data susulan. Tombol Coba simulasinya di Live dan Lihat hasil sesi |

- Isi teknis harus sama dengan proposal: GPS 10 Hz, sensor RPM, kamera onboard, modul ESP32-S3, kartu MicroSD, kirim tiap 100 ms lewat 4G, dan rekaman MicroSD sebagai acuan hasil resmi.

### Sesi · `sesi.html` · Daniel

- **Judul tab:** Sesi · TrackIQ ITS

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | beton | `h1` Sesi, pengantar |
| 2 | Daftar sesi | beton | Satu struk per sesi dari `data/sesi.json`, yang terbaru di atas: lencana nama sesi, tanggal, jenis dan sumber data, baris 400 m dari diam dan Kecepatan puncak, tombol Lihat detail (`sesi-detail.html?id=09`) dan Putar ulang (`live.html?sesi=09`). Di bawah daftar: tombol Rekor lintasan dan bandingkan sesi (`rekor.html`) |

### Detail sesi · `sesi-detail.html?id=09` · Daniel

- **Judul tab:** Detail sesi · TrackIQ ITS, lalu diganti JavaScript menjadi nama sesinya, misalnya Sesi #09 · TrackIQ ITS.

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | beton | Tautan "← Semua sesi", `h1` nama sesi, info (jenis · tanggal · Data sumber), tombol Putar ulang di Live dan Bandingkan sesi (`rekor.html?a=09#judul-banding`) |
| 2 | Hasil resmi | beton | Struk berisi 6 ukuran ([bagian 9](#9-data-sesi)) dan catatan sesi. Angka terbaik dari semua sesi diberi label "Rekor lintasan". Di sebelahnya penjelasan arti ukuran dan tombol Cara data direkam (`cara-kerja.html`) |

- Bila `id` tidak ada di data, tampilkan "Sesi tidak ditemukan" dan tautan ke daftar sesi.

### Rekor · `rekor.html` · Daniel

- **Judul tab:** Rekor lintasan · TrackIQ ITS

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | beton | `h1` Rekor lintasan, pengantar |
| 2 | Daftar rekor | beton | Struk "Rekor lintasan": 6 ukuran, nilai terbaik, nama sesi pemegang rekor (tautan ke detail) dan tanggalnya. Di sebelahnya "Lintasan drag 400 m" dengan peta `jejak-rekor.svg` |
| 3 | Bandingkan dua sesi (`id="judul-banding"`) | gelap | Pilihan Sesi A dan Sesi B, tabel 6 ukuran untuk kedua sesi, nilai yang lebih baik ditandai, dan selisihnya ditulis di bawah nama ukuran. `rekor.html?a=10` memilih Sesi A |

- Rekor dan selisih dihitung dari angka lengkap sebelum dibulatkan. Untuk waktu, lebih kecil lebih baik. Untuk kecepatan puncak, lebih besar lebih baik.
- Tabel harus muat di 360 px tanpa geser ke samping.

### Live · `live.html?sesi=09` · Daniel

Fitur khas proyek (proposal D3).

- **Judul tab:** Live · TrackIQ ITS

| Urutan | Bagian | Latar | Isi |
|---|---|---|---|
| 1 | Judul halaman | gelap | `h1` Live, keterangan sesi yang sedang diputar |
| 2 | Data langsung | gelap | Kiri: kartu Live (nama sesi, kecepatan km/j, grafik kecepatan, Jarak, Waktu, 60 ft), kotak status data, tombol Jeda, Ulangi dari start, dan Simulasikan sinyal putus. Kanan: Posisi di lintasan (peta `lintasan.svg` dengan titik kendaraan, jejak, dan garis kemajuan sampai 400 m), Menara waktu (60 ft, 100 m, 200 m, 400 m), dan Putar sesi lain |

Perilaku `js/live.js`:

1. Baca `?sesi=` dari alamat (bawaannya `09`), muat `data/sesi.json`, lalu file rekaman sesi itu.
2. Modul 4G belum mengirim data langsung ke website ini, jadi halaman memutar ulang rekaman asli dengan kecepatan nyata: `setInterval` setiap `1000 / hz` milidetik (100 ms) mengambil satu sampel. Tulis keterangan ini di halaman supaya penonton tidak salah paham.
3. Setiap sampel memperbarui angka (`textContent`), titik dan jejak di peta, serta grafik (`setAttribute`) tanpa memuat ulang halaman.
4. Waktu run = (urutan sampel − `mulai`) ÷ `hz`.
5. Menara waktu: saat jarak melewati 18,288 m (60 ft), 100 m, 200 m, dan 400 m, waktunya dihitung dengan interpolasi linear di antara dua sampel.
6. Status data: `setInterval` 250 ms memeriksa sudah berapa lama sejak sampel terakhir. Lebih dari 1 detik, status berubah menjadi "Data tertunda". Status lainnya: "Sinyal stabil", dijeda, dan selesai.
7. Tombol Simulasikan sinyal putus (`aria-pressed`) menahan sampel. Saat sinyal pulih, sampel yang tertahan dimasukkan sekaligus (data susulan), seperti modul 4G asli.
8. Putar sesi lain: satu tombol untuk setiap sesi di `data/sesi.json`, menuju `live.html?sesi=XX`.

- Angka di Live dihitung dari rekaman. Hasil resmi tetap yang ada di halaman Sesi.

## 9. Data sesi

Folder `data/` dipegang Daniel. Angkanya berasal dari rekaman RaceBox asli milik mitra (website trackiqits.com). Jangan diubah tanpa konfirmasi mitra.

`data/sesi.json` berisi daftar sesi, yang terbaru di atas. Contoh satu sesi:

```json
{
  "id": "09",
  "nama": "Sesi #09",
  "jenis": "Drag 400 m",
  "tanggal": "2026-10-31",
  "sumber": "RaceBox",
  "catatan": "Waktu 0–100 km/j dihitung oleh TrackIQ dari data RaceBox.",
  "rekaman": "data/rekaman-09.json",
  "hasil": {
    "waktu60ft": 2.565, "waktu100m": 6.616, "waktu200m": 10.314,
    "waktu400m": 17.78, "nolKeSeratus": 8.27, "kecepatanPuncak": 111.2
  }
}
```

- `tanggal` bernilai `null` bila belum diketahui. Website menulis "Tanggal menyusul".

Enam ukuran yang ditampilkan, sesuai urutan ini:

| Kunci | Nama di website | Satuan | Angka di belakang koma | Lebih baik |
|---|---|---|---|---|
| `waktu60ft` | 60 ft dari diam | s | 2 | lebih kecil |
| `waktu100m` | 100 m dari diam | s | 2 | lebih kecil |
| `waktu200m` | 200 m dari diam | s | 2 | lebih kecil |
| `waktu400m` | 400 m dari diam | s | 2 | lebih kecil |
| `nolKeSeratus` | 0–100 km/j | s | 2 | lebih kecil |
| `kecepatanPuncak` | Kecepatan puncak | km/j | 1 | lebih besar |

`data/rekaman-09.json` dan `data/rekaman-10.json` (masing-masing 210 sampel):

```json
{ "sesi": "09", "hz": 10, "mulai": 9,
  "kolom": ["kecepatan (km/j)", "jarak (m)", "x di peta", "y di peta"],
  "sampel": [[0.2, 0, 568.8, 42.9], ...] }
```

- `hz`: jumlah sampel per detik.
- `mulai`: urutan sampel saat run dimulai (waktu run 0 detik).
- `x` dan `y`: posisi kendaraan di gambar `img/lintasan.svg` (695 × 142).

**Menambah sesi baru:** simpan rekamannya sebagai `data/rekaman-XX.json`, lalu tambahkan datanya di paling atas `data/sesi.json`. Halaman Sesi, Rekor, dan Live ikut berubah sendiri. Struk rekor di Beranda diganti manual bila rekornya berubah.

## 10. Alur kerja Git

Dosen memeriksa riwayat commit setiap anggota, jadi setiap orang meng-commit pekerjaannya sendiri dari akun GitHub-nya sendiri.

### Sekali di awal

1. Terima undangan kolaborator dari email atau dari https://github.com/notifications.
2. Clone repo:

   ```
   git clone https://github.com/alkhalifi-nfs/fp-pweb-trackiqits-kel7.git
   cd fp-pweb-trackiqits-kel7
   ```

3. Atur nama dan email. Email harus sama dengan email akun GitHub-mu. Kalau berbeda, commit-mu tidak tercatat di profilmu.

   ```
   git config user.name "Nama Kamu"
   git config user.email "email-akun-github-kamu"
   ```

### Setiap mengerjakan bagian baru

1. Ambil versi terbaru: `git switch main`, lalu `git pull`.
2. Buat cabang dengan format `nama/bagian`, misalnya `git switch -c daniel/live`.
3. Kerjakan sedikit demi sedikit. Setiap bagian kecil yang sudah jalan, commit dengan format di [Pesan commit](#pesan-commit):

   ```
   git add live.html js/live.js
   git commit -m "feat(live): tambah menara waktu"
   ```

4. Kirim cabang ke GitHub: `git push -u origin daniel/live`.
5. Periksa sendiri dengan [daftar periksa](#daftar-periksa-sebelum-membuka-pr) di bagian 11.
6. Buka pull request (PR) ke `main` di GitHub. Tulis apa yang dibuat, cara mengujinya, dan penjelasan singkat kodenya, lalu lampirkan tangkapan layar HP dan desktop.
7. Langsung gabungkan sendiri dengan **Create a merge commit**, tanpa menunggu review. Pilihan *Squash and merge* dan *Rebase and merge* sudah dimatikan, supaya setiap commit tetap terlihat di riwayat.
8. Cabang di GitHub terhapus otomatis setelah merge. Di komputermu, jalankan `git switch main` dan `git pull`, lalu hapus cabang lama, misalnya `git branch -d daniel/live`.

### Pesan commit

Pesan commit memakai format [Conventional Commits](https://www.conventionalcommits.org/) dengan ringkasan berbahasa Indonesia:

```
tipe(bagian): ringkasan singkat

Penjelasan alasan perubahan (boleh dilewati kalau sudah jelas).
```

| Tipe | Dipakai saat | Contoh |
|---|---|---|
| `feat` | menambah halaman, bagian, atau fitur | `feat(live): tambah menara waktu` |
| `fix` | memperbaiki tampilan atau perilaku yang salah | `fix(kontak): perbaiki validasi email` |
| `style` | merapikan penulisan kode saja, hasil di layar tidak berubah | `style(sesi): rapikan indentasi tabel` |
| `refactor` | menata ulang kode tanpa mengubah hasilnya | `refactor(data): satukan fungsi format angka` |
| `docs` | plan.md, README, AI-LOG | `docs(plan): isi target tanggal tiap tahap` |
| `chore` | pengaturan repo dan gambar | `chore(img): ganti ilustrasi unit logger` |

- `bagian` diisi nama halaman (`beranda`, `produk`, `cara-kerja`, `sesi`, `rekor`, `live`, `kontak`, `pesan`) atau area lain (`dasar`, `formulir`, `data`, `img`, `plan`, `readme`, `ai-log`).
- Ringkasan diawali kata kerja perintah berhuruf kecil, misalnya tambah, ubah, perbaiki, hapus, atau rapikan, tanpa titik di akhir. Jangan pakai bentuk seperti "menambahkan" atau "sudah ditambah".
- Baris pertama usahakan paling panjang 50 karakter, maksimal 72.
- Penjelasan ditulis setelah satu baris kosong dan berisi alasan perubahan, bukan ulangan ringkasan. Cara cepatnya pakai dua `-m`:

  ```
  git commit -m "fix(live): hentikan interval saat ganti sesi" -m "Interval sesi sebelumnya masih jalan, jadi angkanya dobel."
  ```

- Perubahan CSS yang mengubah tampilan termasuk `feat` atau `fix`, bukan `style`.
- Judul PR memakai format yang sama.

### Aturan commit

- Satu commit untuk satu perubahan. Jangan gabung pekerjaan Live dan Rekor dalam satu commit.
- Commit sering dan kecil. Jangan menumpuk semua pekerjaan dalam satu commit di akhir.
- Commit hanya kode yang kamu pahami. Kode dari AI boleh dipakai, asal dicatat di AI-LOG.md ([bagian 13](#13-penggunaan-ai)).
- Jangan pernah `git push --force` ke `main`.
- Kalau terjadi konflik, jangan hapus kode orang lain. Tanya pemilik filenya dan selesaikan bersama.

## 11. Pengujian dan definisi selesai

### Menjalankan di komputer

Data dibaca dengan `fetch()`, jadi halaman harus dibuka lewat server lokal, bukan dengan klik dua kali file (`file://`):

- **VS Code:** pasang ekstensi Live Server, klik kanan `index.html`, lalu pilih Open with Live Server.
- **Python:** jalankan `python -m http.server 8000` di folder repo, lalu buka http://localhost:8000.

### Daftar periksa sebelum membuka PR

- [ ] Rapi di lebar 360 px dan 1280 px. Tidak ada geser ke samping dari 320 sampai 1440 px (DevTools, lalu Toggle device toolbar).
- [ ] Tidak ada error di tab Console.
- [ ] Header dan footer sama dengan `index.html`, dan menu halaman ini diberi `aria-current="page"`.
- [ ] `<title>`, meta description, tag Open Graph, dan `alt` gambar lengkap.
- [ ] Teks, kontak, harga, dan angka sama dengan [bagian 4](#4-fakta-resmi).
- [ ] Semua tautan dan tombol berfungsi. Bisa dipakai dengan keyboard (Tab dan Enter), dan garis fokus terlihat.
- [ ] Untuk formulir: pesan error muncul untuk isian kosong dan salah, lalu hilang setelah diperbaiki.
- [ ] Bantuan AI sudah dicatat di AI-LOG.md, dan kamu bisa menjelaskan kodenya.

### Uji bersama

- **Tahap 3:** setiap anggota mencoba halaman anggota lain di HP masing-masing, lalu mencatat temuannya sebagai komentar PR atau Issue di GitHub.
- **Tahap 4:** cek website online di GitHub Pages, lalu bagikan tautannya di WhatsApp untuk memastikan gambar pratinjau muncul.

## 12. Menunggu konfirmasi

| Hal | Yang dipakai sementara | Konfirmasi ke |
|---|---|---|
| Nomor WhatsApp | 0881-3373-340 dari proposal (Lampiran 1). Figma menulis 0881-3373-3340, jangan dipakai sebelum dikonfirmasi | Mitra |
| Varian dan harga unit | Harga contoh di [bagian 4](#4-fakta-resmi) | Tim dan mitra |
| Foto produk | Ilustrasi dari Figma | Mitra |
| Tanggal Sesi #10 | "Tanggal menyusul" (`tanggal: null`) | Mitra |
| Rancangan halaman yang tidak ada di Figma | Cara kerja, Sesi, Detail sesi, Rekor, Live, dan Kontak di [bagian 8](#8-spesifikasi-halaman) | Tim |

Setelah ada kepastian, ubah plan ini dulu lewat PR, lalu ubah semua file yang memakainya. Contohnya nomor WhatsApp ada di footer semua halaman, bagian ajakan Beranda dan Produk, Kontak, Pesan unit, `js/kontak.js`, dan `js/pesan.js`.

## 13. Penggunaan AI

Proposal butir I: AI boleh dipakai, tetapi yang dinilai adalah pemahaman kita. Setiap kode dari AI wajib dicatat di `AI-LOG.md` dan harus bisa dijelaskan saat ujian lisan.

- Tulis catatanmu di bagian namamu sendiri di AI-LOG.md: bagian yang dikerjakan, perintah ke AI, hasilnya, dan perubahan yang kamu buat.
- Sebelum kode digabung ke `main`, tulis penjelasan singkat kodenya di deskripsi PR. Penjelasan ini sekaligus bahan ujian lisan.
- Repo ini publik. Jangan menaruh NRP, email pribadi, atau nomor HP anggota di repo, dan jangan menempelkannya ke AI.
