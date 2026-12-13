# Catatan penggunaan AI (AI-LOG)

Sesuai proposal butir I, setiap kode atau isi yang dibuat dengan bantuan AI dicatat di sini dan harus bisa dijelaskan saat ujian lisan.

Beberapa catatan menyebut `plan.md`, yaitu rencana kerja tim yang dipakai selama pengerjaan. File itu dihapus pada 13 Desember 2026 karena pembagian kerja, halaman, dan struktur repo sudah ada di README. Versi terakhirnya masih bisa dilihat di riwayat Git.

## Cara mencatat

Tulis di bagian namamu sendiri supaya tidak bentrok saat digabung. Salin format ini:

```
### Nomor. Judul singkat (tanggal)

- **File atau bagian:**
- **Perintah ke AI (ringkas):**
- **Hasil dari AI:**
```

## Nafis

### 1. Menyiapkan repo dan plan.md (8 Desember 2026)

- **File atau bagian:** `plan.md`, `README.md`, `AI-LOG.md`, `.gitignore`, `.gitattributes`, folder `img/` dan `data/`.
- **Perintah ke AI (ringkas):** membuat repo baru yang dikerjakan bersama, dengan plan.md supaya website yang dibuat setim sejalan dan tidak ada informasi yang salah. Pembagian halaman ditentukan Nafis: Nafis mengerjakan Beranda dan Produk; Daniel mengerjakan Cara kerja, Sesi, Rekor, dan Live; Pisnur mengerjakan Kontak dan Pesan unit.
- **Hasil dari AI:**
  - `plan.md` disusun dari proposal, desain Figma tim, dan konten website trackiqits.com.
  - Rancangan halaman yang tidak ada di Figma (Cara kerja, Sesi, Detail sesi, Rekor, Live, Kontak) adalah usulan AI.
  - AI menambahkan ke bagian Nafis: fondasi tampilan (`css/dasar.css`, header, footer, komponen bersama) dan pengaturan repo, karena komponen bersama dipakai di Beranda dan halaman anggota lain.
  - Aset bersama yang disiapkan dengan bantuan AI:
    - Ikon, grafik kecil, ilustrasi unit, dan jejak GPS diekspor dari Figma tim.
    - Peta lintasan dan rekaman RaceBox sesi #09 dan #10 diambil dari website trackiqits.com.
    - Waktu 0–100 km/j dan kecepatan puncak sesi #10 dihitung AI dari rekaman 10 sampel per detik.
    - `ikon.png` dan `og-image.png` dibuat dengan bantuan AI.

### 2. Fondasi tampilan: dasar.css, header, footer, dan menu (8 Desember 2026)

- **File atau bagian:** `css/dasar.css` bagian 1–8, `js/menu.js`, kerangka `index.html`, serta catatan warna bantu dan header Beranda di `plan.md`.
- **Perintah ke AI (ringkas):** mengerjakan bagian Nafis di plan.md, mulai dari Tahap 1 (fondasi).
- **Hasil dari AI:**
  - Tampilan dibuat mengikuti desain Figma tim, lalu dipecah ke file sesuai plan.md.
  - Kode warna langsung untuk efek sorot diganti variabel baru: `--oranye-terang`, `--sorot-gelap`, `--sorot-terang`, dan `--garis-latar-oranye`.
  - Header dan footer diperiksa di lebar 360, 768, dan 1280 px.

### 3. Komponen bersama di dasar.css (8 Desember 2026)

- **File atau bagian:** `css/dasar.css` bagian 9–18 (label Live, pil, lencana, daftar kotak, harga, struk, kartu Live, tabel banding, alur, daftar kontak, peta rekor, ajakan, kartu produk), serta tabel komponen di `plan.md`.
- **Perintah ke AI (ringkas):** melanjutkan bagian Nafis di plan.md, yaitu komponen bersama untuk Tahap 2.
- **Hasil dari AI:**
  - Gaya komponen dibuat mengikuti desain Figma tim. Gaya yang hanya dipakai satu halaman ditaruh di CSS halaman itu.
  - Posisi label peta rekor yang tadinya ditulis di atribut `style` diganti kelas `peta-label-start`, `peta-label-100`, `peta-label-200`, dan `peta-label-400`.
  - `kartu-produk` ditambahkan ke daftar komponen bersama karena dipakai Beranda dan Produk.
  - Komponen diperiksa bersama halaman Beranda dan Produk (catatan 4 dan 5).

### 4. Halaman Beranda (8 Desember 2026)

- **File atau bagian:** `index.html` (enam bagian Beranda) dan `css/beranda.css`.
- **Perintah ke AI (ringkas):** melanjutkan bagian Nafis di plan.md, yaitu halaman Beranda.
- **Hasil dari AI:**
  - Isi dan susunan Beranda mengikuti frame Beranda di Figma tim, lalu dibuat bagian demi bagian.
  - Label peta rekor memakai kelas dari `dasar.css`, bukan atribut `style`.
  - Beranda diperiksa di lebar 360, 768, dan 1280 px, dan semua gambar termuat.

### 5. Halaman Produk (8 Desember 2026)

- **File atau bagian:** `produk.html` dan `css/produk.css`.
- **Perintah ke AI (ringkas):** melanjutkan bagian Nafis di plan.md, yaitu halaman Produk.
- **Hasil dari AI:**
  - Isi dan susunan Produk mengikuti frame Produk di Figma tim, lalu dibuat bagian demi bagian.
  - Gaya tabel yang hanya dipakai Produk (harga di kepala kolom, baris tombol, dan teks pendek di HP) ditaruh di `produk.css`.
  - Produk diperiksa di lebar 360, 768, dan 1280 px, dan tabelnya muat di layar 360 px.

### 6. README untuk pengumpulan (13 Desember 2026)

- **File atau bagian:** `README.md`.
- **Perintah ke AI (ringkas):** merapikan repo dan melengkapi README untuk pengumpulan: mata kuliah, anggota dan pembagian kerja, halaman situs, dan struktur repo.
- **Hasil dari AI:**
  - README ditulis ulang bagian demi bagian dari plan.md bagian 2, 6, dan 8.
  - Tautan, nama file, pemilik file, dan privasi diperiksa dengan skrip.

### 7. Riwayat pesanan dan penghapusan plan.md (13 Desember 2026)

- **File atau bagian:** `js/riwayat.js`, `css/riwayat.css`, bagian Riwayat pesanan di `pesan.html`, panggilan penyimpanan di `js/pesan.js`, catatan penyimpanan di `pesan.html` dan `produk.html`, `README.md`, dan penghapusan `plan.md`.
- **Perintah ke AI (ringkas):** menambah satu fitur penyimpanan data dengan localStorage, karena website tidak memakai database dan dosen meminta ada fitur penyimpanan data. Fitur yang dipilih adalah riwayat pesanan di halaman Pesan unit. plan.md dihapus karena sudah tidak dibutuhkan.
- **Hasil dari AI:**
  - Pesanan yang lolos pemeriksaan disimpan di `localStorage` dengan kunci `trackiq-riwayat-pesanan`, sebelum WhatsApp atau email dibuka. Email dan catatan tidak ikut disimpan.
  - Riwayat tampil sebagai kartu, dengan tombol Hapus per pesanan dan Hapus semua riwayat yang meminta konfirmasi. Isian pengunjung ditulis dengan `textContent`.
  - Isi `localStorage` yang rusak atau tidak bisa dipakai dianggap kosong, jadi formulir tetap berjalan.
  - Diuji di browser dengan skrip uji: simpan, baca, hapus, isi rusak, penyimpanan penuh, nama berisi tag HTML, kirim lewat formulir, dan muat ulang halaman. Lebar 360 px tanpa geser ke samping.

### 8. PROSES.md (13 Desember 2026)

- **File atau bagian:** `PROSES.md`, dan baris `PROSES.md` di pohon README.
- **Perintah ke AI (ringkas):** membuat PROSES.md berisi persona dan masalahnya, rancangan struktur data, keputusan desain beserta alasannya, serta bug atau kendala beserta cara mengatasinya. Drafnya ditinjau dan direvisi Nafis sebelum dimasukkan.
- **Hasil dari AI:**
  - Dua persona fiktif sesuai fokus website: penonton yang melihat hasil race, dan calon pembeli unit.
  - Struktur data ditulis dari isi `data/sesi.json`, `data/rekaman-XX.json`, dan riwayat pesanan di `localStorage`.
  - Dua keputusan desain (tanpa database, dan riwayat pesanan di `localStorage`) serta dua bug dari pengerjaan riwayat pesanan.

## Daniel

### 1. Fungsi bersama data.js (8 Desember 2026)

- **File atau bagian:** `js/data.js`.
- **Perintah ke AI (ringkas):** mengerjakan bagian Daniel di plan.md. Kode tidak boleh berisi komentar (permintaan Daniel, menggantikan aturan komentar di plan.md).
- **Hasil dari AI:**
  - Satu file untuk fungsi yang dipakai banyak halaman: memuat `sesi.json`, memformat angka dan tanggal, mencari rekor, menghitung waktu lewat menara dengan interpolasi linear, dan menampilkan pesan galat.
  - Hasil interpolasi diuji dengan skrip sementara terhadap rekaman sesi #09 dan #10. Selisihnya dari angka resmi paling besar 0,03 detik.

### 2. Halaman Cara kerja (8 Desember 2026)

- **File atau bagian:** `cara-kerja.html`, `css/cara-kerja.css`.
- **Perintah ke AI (ringkas):** membuat halaman Cara kerja sesuai rancangan di plan.md.
- **Hasil dari AI:**
  - Header, footer, dan kepala halaman dibuat dari `produk.html` lewat skrip sementara supaya sama persis di semua halaman.
  - Isi: alur empat tahap, contoh grafik sampel, daftar istilah, dan ajakan di akhir.
  - Tampilan diperiksa di lebar 360 dan 1280 px.

### 3. Halaman Sesi dan Detail sesi (8 Desember 2026)

- **File atau bagian:** `sesi.html`, `sesi-detail.html`, `css/sesi.css`, `js/sesi.js`, `js/sesi-detail.js`.
- **Perintah ke AI (ringkas):** membuat daftar sesi dan halaman detail yang membaca `data/sesi.json`.
- **Hasil dari AI:**
  - Daftar sesi dan detail diisi lewat JavaScript. Detail memakai parameter `?id=` dan menampilkan pesan bila sesi tidak ditemukan.
  - Rekor ditandai dari hasil `cariRekor`, bukan ditulis tangan.

### 4. Halaman Rekor dan banding sesi (8 Desember 2026)

- **File atau bagian:** `rekor.html`, `js/rekor.js`, `css/sesi.css`.
- **Perintah ke AI (ringkas):** membuat halaman rekor lintasan dan tabel banding dua sesi.
- **Hasil dari AI:**
  - Rekor dihitung dari semua sesi. Tabel banding menandai nilai lebih baik dan menulis selisihnya.
  - Pilihan sesi A bisa diisi dari `?a=` di tautan halaman detail.

### 5. Halaman Live (8 Desember 2026)

- **File atau bagian:** `live.html`, `css/live.css`, `js/live.js`.
- **Perintah ke AI (ringkas):** membuat halaman Live yang memutar ulang rekaman RaceBox dengan kecepatan nyata, karena modul 4G belum mengirim data langsung.
- **Hasil dari AI:**
  - Rekaman diputar 10 sampel per detik: kecepatan, grafik, jejak di peta, kemajuan, dan menara waktu 60 ft, 100 m, 200 m, 400 m.
  - Tombol jeda, ulang dari start, dan simulasi sinyal putus. Status berubah antara stabil, tertunda, jeda, dan selesai.
  - Diperiksa di lebar 360 dan 1280 px dengan Chromium headless.

## Pisnur

### 1. Halaman Pesan unit dan Kontak (8 Desember 2026)

- **File atau bagian:** `pesan.html`, `css/pesan.css`, `js/pesan.js`, `kontak.html`, `css/kontak.css`, `js/kontak.js`, dan `css/formulir.css`.
- **Perintah ke AI (ringkas):** mengerjakan bagian Pisnur di plan.md: halaman Pesan unit dan Kontak, dengan formulir yang tidak menyimpan data dan hanya menyusun pesan untuk WhatsApp atau email.
- **Hasil dari AI:**
  - Isi dan susunan mengikuti desain Figma tim dan rancangan di plan.md, lalu dipecah ke file sesuai plan.md. Gaya isian dipisah ke `formulir.css`.
  - Atribut `style` untuk posisi label peta diganti kelas `peta-lokasi-100`, `peta-lokasi-200`, `peta-lokasi-400`.
  - Ringkasan kesalahan Pesan unit diberi ikon `ikon-kesalahan.svg`. Tombol jumlah dimatikan di batas 1 dan 10.
  - Keterangan berhasil ditulis dengan `textContent` dan elemen baru, bukan `innerHTML`.
  - Diuji di Chromium: lebar 320 sampai 1440 px tanpa geser ke samping, validasi isian kosong dan salah, pesan error hilang setelah diperbaiki, dan isi pesan WhatsApp sesuai plan.md.
