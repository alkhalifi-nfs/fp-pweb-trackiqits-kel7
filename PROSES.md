# Proses pengerjaan

Dokumen ini mencatat untuk siapa website ini dibuat, data apa yang dipakai, keputusan desain yang kami ambil, dan kendala yang kami temui selama pengerjaan.

## 1. Persona dan masalahnya

Website ini punya dua fokus: melihat hasil race dan menjual produk TrackIQ ITS. Persona di bawah ini fiktif dan mewakili dua fokus itu.

### Raka, penonton race

- **Siapa:** mahasiswa yang menonton uji drag di Sirkuit ITS dan mengikuti run lewat HP.
- **Yang ingin dilakukan:** mengikuti kecepatan, jarak, dan waktu kendaraan saat run berlangsung, melihat hasil setiap sesi dan rekor terbaiknya, lalu membagikan hasilnya ke teman.
- **Masalahnya:**
  1. Angka harus terbaca jelas di layar HP yang sempit, tanpa perlu menggeser layar ke samping.
  2. Raka ingin tahu sesi mana yang tercepat tanpa menghitung sendiri.
  3. Tautan yang ia bagikan di WhatsApp tampil polos tanpa gambar pratinjau.
- **Yang kami buat:** halaman Live dengan angka besar yang rapi di layar 360 px, halaman Sesi dan Detail sesi, halaman Rekor yang menunjukkan rekor enam ukuran dan bisa membandingkan dua sesi, serta judul, deskripsi, dan gambar pratinjau (Open Graph) di kesembilan halaman.

### Fajar, ketua tim balap mahasiswa

- **Siapa:** ketua tim kendaraan dari kampus lain yang ingin memasang alat telemetri di kendaraannya.
- **Yang ingin dilakukan:** memahami cara kerja alat, membandingkan unit dan harganya, lalu memesan atau bertanya ke tim TrackIQ ITS.
- **Masalahnya:**
  1. Website lama tidak punya halaman produk dan daftar harga, jadi Fajar harus bertanya dulu untuk tahu pilihan unitnya.
  2. Kontak di website lama hanya email dan Instagram di footer. Tidak ada WhatsApp atau peta lokasi Sirkuit ITS.
- **Yang kami buat:** halaman Cara kerja; halaman Produk berisi daftar unit, harga, dan tabel perbandingan; halaman Pesan unit untuk memilih unit dan jumlah, menghitung total harga otomatis, mengirim pesanan lewat WhatsApp atau email, dan menyimpan riwayat pesanan; serta halaman Kontak dengan tombol WhatsApp dan peta lokasi.

## 2. Struktur data

Website ini tidak memakai database (alasannya di [bagian 3.1](#31-tanpa-database-data-dari-file-json)). Datanya ada di tiga tempat.

### `data/sesi.json`: daftar sesi

Daftar (array) sesi rekaman, yang terbaru di atas. Dipakai halaman Sesi, Detail sesi, Rekor, dan Live.

| Kolom | Isi | Contoh |
|---|---|---|
| `id` | nomor sesi, dipakai di alamat halaman | `"10"` |
| `nama` | nama yang ditampilkan | `"Sesi #10"` |
| `jenis` | jenis uji | `"Drag 400 m"` |
| `tanggal` | tanggal sesi (tahun-bulan-hari) | `"2026-11-15"` |
| `sumber` | alat perekam | `"RaceBox"` |
| `catatan` | catatan sesi | |
| `rekaman` | file rekaman sesi | `"data/rekaman-10.json"` |
| `hasil` | enam hasil resmi: `waktu60ft`, `waktu100m`, `waktu200m`, `waktu400m`, `nolKeSeratus` (detik), dan `kecepatanPuncak` (km/j) | `"waktu400m": 19.524` |

### `data/rekaman-XX.json`: rekaman satu sesi

```json
{
  "sesi": "09",
  "hz": 10,
  "mulai": 9,
  "kolom": ["kecepatan (km/j)", "jarak (m)", "x di peta", "y di peta"],
  "sampel": [[0.2, 0, 568.8, 42.9], …, [69.3, 446.1, 126.2, 99.1]]
}
```

- `hz`: jumlah sampel per detik, yaitu 10.
- `mulai`: nomor sampel saat kendaraan mulai bergerak. Waktu run dihitung dari sampel ini.
- `sampel`: satu baris per 0,1 detik, berisi empat angka sesuai urutan `kolom`. Rekaman Sesi #09 berisi 210 sampel.

### Riwayat pesanan di `localStorage`

Pesanan yang dikirim dari halaman Pesan unit disimpan di browser pengunjung dengan kunci `trackiq-riwayat-pesanan`. Isinya teks JSON berupa daftar pesanan, yang terbaru di depan:

```json
[
  {
    "id": "1765600000000-0",
    "waktu": "2026-12-13T08:00:00.000Z",
    "unit": "Unit lengkap",
    "jumlah": 1,
    "total": 7500000,
    "nama": "Ani",
    "instansi": "",
    "lewat": "whatsapp"
  }
]
```

Email dan catatan pemesan tidak disimpan karena tidak ditampilkan di riwayat.

## 3. Keputusan desain

### 3.1 Tanpa database: data dari file JSON

**Keputusan:** website tidak memakai database. Data sesi dan rekaman dibaca dari file JSON di folder `data/`. Halaman Live memutar ulang rekaman asli 10 sampel per detik seolah-olah data langsung, lengkap dengan simulasi sinyal putus.

**Alasan:**
- Mitra meminta redesain website yang sudah ada, bukan sistem baru, dan tidak meminta database.
- Mitra sudah punya database sendiri untuk data telemetri. Website ini nantinya cukup dihubungkan ke API database mereka.
- Kami belum tahu bentuk API mereka. Karena itu data dibaca di dua tempat saja: fungsi `muatSesi()` di `js/data.js` untuk daftar sesi, dan `fetch(sesi.rekaman)` di `js/live.js` untuk rekaman. Saat API mitra siap, yang perlu diganti hanya alamat di dua tempat itu, ditambah penyesuaian bila bentuk datanya berbeda.

**Akibatnya:** Live belum menampilkan run yang sedang berlangsung. Untuk demo, rekaman Sesi #09 dan #10 diputar ulang dengan kecepatan aslinya.

### 3.2 Riwayat pesanan di `localStorage`

**Keputusan:** sebagai fitur penyimpanan data, pesanan yang dikirim dari halaman Pesan unit disimpan di `localStorage` browser dan ditampilkan di bagian Riwayat pesanan. Setiap pesanan bisa dihapus sendiri-sendiri, atau semuanya sekaligus.

**Alasan:**
- Dosen meminta setidaknya ada satu fitur penyimpanan data.
- Kami menimbang tiga pilihan: riwayat pesanan, menyimpan isian formulir yang belum dikirim, dan menandai unit favorit di halaman Produk. Riwayat pesanan dipilih karena paling jelas memperlihatkan data yang disimpan, dibaca, dan dihapus.
- `localStorage` tidak butuh server, jadi cocok dengan website statis di GitHub Pages.

**Akibatnya:** riwayat hanya ada di browser yang dipakai saat memesan, dan tidak terkirim ke tim. Pesanan tetap dikirim ke tim lewat WhatsApp atau email seperti sebelumnya.

## 4. Bug dan kendala

### 4.1 Dua pesanan mendapat id yang sama

- **Gejala:** saat diuji, dua pesanan yang disimpan berurutan sangat cepat mendapat id yang sama. Menghapus satu pesanan ikut menghapus yang lain.
- **Penyebab:** id dibuat dari `Date.now()`, yaitu waktu dalam milidetik, dan kedua pesanan disimpan di milidetik yang sama.
- **Cara mengatasi:** id dibuat dari waktu ditambah panjang daftar, misalnya `1765600000000-0`, sehingga tetap berbeda walau waktunya sama.

### 4.2 Data riwayat yang rusak membuat formulir tidak bisa dikirim

- **Gejala:** bila isi `localStorage` berisi item rusak, misalnya `null`, tombol kirim di Pesan unit tidak membuka WhatsApp atau email.
- **Penyebab:** fungsi yang menyusun kartu riwayat membaca `pesanan.waktu` dari `null`, lalu error di tengah proses kirim.
- **Cara mengatasi:** `bacaRiwayat()` hanya mengambil pesanan yang berupa objek dan punya id. Item lain dilewati.
