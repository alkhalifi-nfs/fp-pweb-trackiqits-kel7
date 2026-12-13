# TrackIQ ITS: redesain website

Final project mata kuliah Pemrograman Web ITS, Kelompok 7. Redesain website [trackiqits.com](https://trackiqits.com) milik TrackIQ ITS, divisi telemetri tim riset Wiranala ITS.

> **Mulai dari [plan.md](plan.md).** Isinya pembagian tugas, fakta resmi (kontak, harga, angka sesi), desain, aturan kode, spesifikasi setiap halaman, dan alur kerja Git.

- **Website:** https://alkhalifi-nfs.github.io/fp-pweb-trackiqits-kel7/
- **Mata kuliah:** ER234302 Pemrograman Web (M), Semester Gasal 2026/2027, Kelompok 7
- **Dosen pengampu:** Bintang Nuralamsyah, S.Kom., M.Kom.
- **Mitra:** TrackIQ ITS ([trackiqits.com](https://trackiqits.com))
- **Desain:** Figma "TrackIQ ITS - Revisi UI v2" (tautannya ada di grup tim)
- **Catatan penggunaan AI:** [AI-LOG.md](AI-LOG.md)

## Anggota dan pembagian kerja

| Nama | GitHub | Bagian | File milik |
|---|---|---|---|
| Muhammad Nafis Al Khalifi | [alkhalifi-nfs](https://github.com/alkhalifi-nfs) | Fondasi tampilan (warna, huruf, header, footer, tombol, komponen bersama), Beranda, Produk, pengaturan repo | `css/dasar.css`, `js/menu.js`, `index.html`, `css/beranda.css`, `produk.html`, `css/produk.css`, `README.md` |
| Daniel Dhaniswara | [Danieldd28](https://github.com/Danieldd28) | Cara kerja, Sesi, Detail sesi, Rekor dan bandingkan sesi, Live | `cara-kerja.html`, `css/cara-kerja.css`, `sesi.html`, `sesi-detail.html`, `rekor.html`, `css/sesi.css`, `live.html`, `css/live.css`, `js/data.js`, `js/sesi.js`, `js/sesi-detail.js`, `js/rekor.js`, `js/live.js`, folder `data/` |
| Hafidz Nur Ikhsan Isnaeni (Pisnur) | [CPisnur](https://github.com/CPisnur) | Kontak, Pesan unit, dan gaya formulir | `kontak.html`, `css/kontak.css`, `js/kontak.js`, `pesan.html`, `css/pesan.css`, `js/pesan.js`, `css/formulir.css` |

Setiap anggota menulis, menguji, dan menjelaskan file miliknya sendiri. Aturan lengkapnya ada di [plan.md bagian 2](plan.md#2-pembagian-tugas).

## Halaman situs

Situs punya sembilan halaman. Semuanya memakai header, footer, dan gaya dasar yang sama dari `css/dasar.css` dan `js/menu.js`. Rincian setiap halaman ada di [plan.md bagian 8](plan.md#8-spesifikasi-halaman).

| Halaman | File | Isi | Pembuat |
|---|---|---|---|
| Beranda | `index.html` | Pengenalan TrackIQ ITS, alur data dari sensor ke layar HP, rekor lintasan sejauh ini, dua cara pakai, dan pilihan unit | Nafis |
| Produk | `produk.html` | Daftar unit, tabel perbandingan unit, dan cara memesan | Nafis |
| Pesan unit | `pesan.html` | Formulir pemesanan unit, atau datang dan menghubungi langsung | Hafidz |
| Kontak | `kontak.html` | Kontak langsung, lokasi di peta, dan formulir kirim pesan | Hafidz |
| Cara kerja | `cara-kerja.html` | Empat tahap data dalam sepersepuluh detik, isi setiap sampel data, ukuran di lintasan drag, dan yang terjadi saat sinyal 4G putus | Daniel |
| Sesi | `sesi.html` | Daftar sesi rekaman, yang terbaru di atas | Daniel |
| Detail sesi | `sesi-detail.html` | Hasil resmi satu sesi: enam ukuran dan catatan sesi. Sesinya dipilih lewat alamat, misalnya `sesi-detail.html?id=09` | Daniel |
| Rekor | `rekor.html` | Rekor lintasan untuk enam ukuran, dan perbandingan dua sesi | Daniel |
| Live | `live.html` | Memutar ulang rekaman sesi seperti data langsung, lengkap dengan simulasi sinyal 4G putus. Sesinya dipilih lewat alamat, misalnya `live.html?sesi=09` | Daniel |

## Struktur repo

```
fp-pweb-trackiqits-kel7/
├── index.html            Beranda                                 Nafis
├── produk.html           Produk                                  Nafis
├── cara-kerja.html       Cara kerja                              Daniel
├── sesi.html             Daftar sesi                             Daniel
├── sesi-detail.html      Detail satu sesi                        Daniel
├── rekor.html            Rekor dan bandingkan sesi               Daniel
├── live.html             Live                                    Daniel
├── kontak.html           Kontak                                  Hafidz
├── pesan.html            Pesan unit                              Hafidz
├── css/
│   ├── dasar.css         warna, huruf, header, footer, komponen  Nafis
│   ├── beranda.css       gaya Beranda                            Nafis
│   ├── produk.css        gaya Produk                             Nafis
│   ├── cara-kerja.css    gaya Cara kerja                         Daniel
│   ├── sesi.css          gaya Sesi, Detail sesi, dan Rekor       Daniel
│   ├── live.css          gaya Live                               Daniel
│   ├── formulir.css      isian formulir Kontak dan Pesan unit    Hafidz
│   ├── kontak.css        gaya Kontak                             Hafidz
│   └── pesan.css         gaya Pesan unit                         Hafidz
├── js/
│   ├── menu.js           tombol menu di HP, semua halaman        Nafis
│   ├── data.js           fungsi bersama untuk data sesi          Daniel
│   ├── sesi.js           isi daftar sesi                         Daniel
│   ├── sesi-detail.js    isi detail satu sesi                    Daniel
│   ├── rekor.js          rekor dan bandingkan dua sesi           Daniel
│   ├── live.js           memutar ulang rekaman di Live           Daniel
│   ├── kontak.js         periksa dan kirim formulir Kontak       Hafidz
│   └── pesan.js          formulir Pesan unit dan total harga     Hafidz
├── data/
│   ├── sesi.json         daftar sesi dan hasil resminya          Daniel
│   ├── rekaman-09.json   rekaman RaceBox Sesi #09                Daniel
│   └── rekaman-10.json   rekaman RaceBox Sesi #10                Daniel
├── img/                  gambar, ikon, ilustrasi, dan grafik     semua anggota
├── plan.md               rencana dan aturan tim, ubah lewat PR   semua anggota
├── README.md             halaman ini                             Nafis
├── AI-LOG.md             catatan penggunaan AI                   tiap anggota
├── .gitattributes        akhir baris LF untuk semua file         Nafis
└── .gitignore            file yang tidak ikut ke Git             Nafis
```

Rincian CSS dan script yang dimuat tiap halaman, serta daftar aset di `img/`, ada di [plan.md bagian 6](plan.md#6-folder-dan-file).

## Teknologi

- HTML, CSS, dan JavaScript biasa: tanpa framework, tanpa proses build, dan tanpa server sendiri.
- Tampilan dibuat untuk layar HP lebih dulu (lebar 360 px), lalu menyesuaikan diri di layar mulai 600 px dan 1024 px.
- Data sesi dibaca dari file JSON di folder `data/` dengan `fetch()`.
- Formulir Kontak dan Pesan unit diperiksa langsung di browser. Bila isiannya benar, pesannya dibuka di WhatsApp atau aplikasi email. Website tidak menyimpan data apa pun.
- Situs dipasang di GitHub Pages dari cabang `main`. Menu Masuk tim membuka halaman login asli di trackiqits.com, jadi area tim tidak dibuat ulang.

## Menjalankan di komputer sendiri

Data sesi dibaca dengan `fetch()`, jadi halaman harus dibuka lewat server lokal. Bila file dibuka langsung (alamatnya `file://`), data tidak akan termuat.

1. **VS Code:** pasang ekstensi *Live Server*, klik kanan `index.html`, lalu pilih *Open with Live Server*.
2. **Python:** buka terminal di folder ini, jalankan `python -m http.server 8000`, lalu buka http://localhost:8000.

## Alur kerja Git

Dosen memeriksa riwayat commit setiap anggota, jadi setiap orang meng-commit pekerjaannya sendiri dari akun GitHub-nya sendiri.

1. Ambil `main` terbaru, lalu buat cabang dengan format `nama/bagian`, misalnya `daniel/live`.
2. Commit sedikit demi sedikit, satu commit untuk satu perubahan. Pesannya memakai format Conventional Commits berbahasa Indonesia, misalnya `feat(live): tambah menara waktu`.
3. Kirim cabang ke GitHub, buka pull request ke `main`, periksa sendiri, lalu gabungkan dengan *Create a merge commit*. Cabangnya terhapus otomatis setelah digabung.

Aturan lengkapnya, termasuk contoh pesan commit dan larangan `git push --force` ke `main`, ada di [plan.md bagian 10](plan.md#10-alur-kerja-git).

## Penggunaan AI

AI boleh dipakai, tetapi yang dinilai adalah pemahaman kami. Setiap kode atau isi yang dibuat dengan bantuan AI dicatat di [AI-LOG.md](AI-LOG.md): file yang dikerjakan, alat AI, perintah ke AI, hasilnya, dan yang kami ubah atau periksa. Setiap anggota harus bisa menjelaskan kodenya sendiri saat ujian lisan. Aturannya ada di [plan.md bagian 13](plan.md#13-penggunaan-ai).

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
