// ================================================================
// riwayat.js: riwayat pesanan di halaman Pesan unit
//
// Website ini tidak memakai database. Pesanan yang dikirim disimpan di
// localStorage, yaitu tempat penyimpanan kecil milik browser. Isinya
// tetap ada walau halaman ditutup, tetapi hanya di browser ini dan
// tidak dikirim ke server mana pun.
//
// Data disimpan sebagai teks JSON berisi daftar (array) pesanan,
// yang terbaru di depan. Contoh satu pesanan:
//   { id: '1765600000000-0', waktu: '2026-12-13T08:00:00.000Z',
//     unit: 'Unit lengkap', jumlah: 1, total: 7500000,
//     nama: 'Ani', instansi: '', lewat: 'whatsapp' }
// Email dan catatan tidak disimpan karena tidak ditampilkan.
// ================================================================

const KUNCI_RIWAYAT = 'trackiq-riwayat-pesanan';


// ---------- Menyimpan dan membaca data ----------

// Membaca daftar pesanan dari localStorage.
// Bila belum ada, isinya rusak, atau localStorage tidak bisa dipakai,
// hasilnya daftar kosong agar halaman tetap berjalan.
function bacaRiwayat() {
  try {
    const teks = localStorage.getItem(KUNCI_RIWAYAT);
    const daftar = JSON.parse(teks);
    if (Array.isArray(daftar)) {
      return daftar;
    }
  } catch (error) {
    // teks bukan JSON atau localStorage diblokir: anggap kosong
  }
  return [];
}

// Menulis daftar pesanan ke localStorage dalam bentuk teks JSON.
// Hasilnya false bila gagal, misalnya penyimpanan browser penuh.
function simpanRiwayat(daftar) {
  try {
    localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(daftar));
    return true;
  } catch (error) {
    return false;
  }
}

// Menambah satu pesanan di depan daftar, lengkap dengan id dan waktu.
// id = waktu dalam milidetik + panjang daftar, agar dua pesanan yang
// disimpan di milidetik yang sama tetap punya id berbeda.
function tambahPesanan(pesanan) {
  const daftar = bacaRiwayat();
  pesanan.id = Date.now() + '-' + daftar.length;
  pesanan.waktu = new Date().toISOString();
  daftar.unshift(pesanan); // unshift: taruh di depan
  return simpanRiwayat(daftar);
}

// Menghapus satu pesanan berdasarkan id-nya
function hapusPesanan(id) {
  const daftar = bacaRiwayat().filter((pesanan) => pesanan.id !== id);
  simpanRiwayat(daftar);
}

// Menghapus seluruh riwayat pesanan dari browser ini
function hapusSemuaRiwayat() {
  try {
    localStorage.removeItem(KUNCI_RIWAYAT);
  } catch (error) {
    // localStorage tidak bisa dipakai: tidak ada yang perlu dihapus
  }
}
