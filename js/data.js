const DAFTAR_UKURAN = [
  { kunci: 'waktu60ft', nama: '60 ft dari diam', satuan: 's', desimal: 2, lebihKecil: true },
  { kunci: 'waktu100m', nama: '100 m dari diam', satuan: 's', desimal: 2, lebihKecil: true },
  { kunci: 'waktu200m', nama: '200 m dari diam', satuan: 's', desimal: 2, lebihKecil: true },
  { kunci: 'waktu400m', nama: '400 m dari diam', satuan: 's', desimal: 2, lebihKecil: true },
  { kunci: 'nolKeSeratus', nama: '0–100 km/j', satuan: 's', desimal: 2, lebihKecil: true },
  { kunci: 'kecepatanPuncak', nama: 'Kecepatan puncak', satuan: 'km/j', desimal: 1, lebihKecil: false }
];

const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
  'Agustus', 'September', 'Oktober', 'November', 'Desember'];

async function muatSesi() {
  const respons = await fetch('data/sesi.json');
  if (!respons.ok) throw new Error('data/sesi.json gagal dimuat');
  return respons.json();
}

function formatAngka(nilai, desimal) {
  return nilai.toFixed(desimal).replace('.', ',');
}

function formatTanggal(tanggal) {
  if (!tanggal) return 'Tanggal menyusul';
  const [tahun, bulan, hari] = tanggal.split('-').map(Number);
  return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

function lebihBaik(ukuran, a, b) {
  return ukuran.lebihKecil ? a < b : a > b;
}

function cariRekor(daftarSesi, ukuran) {
  return daftarSesi.reduce((terbaik, sesi) =>
    lebihBaik(ukuran, sesi.hasil[ukuran.kunci], terbaik.hasil[ukuran.kunci]) ? sesi : terbaik);
}

function htmlBarisStruk(nama, keterangan, nilai, ukuran) {
  return `<div class="struk-baris">
    <dt>${nama}${keterangan ? ` <span class="catatan">${keterangan}</span>` : ''}</dt>
    <dd class="struk-nilai"><b class="angka-l">${formatAngka(nilai, ukuran.desimal)}</b> <span class="struk-satuan">${ukuran.satuan}</span></dd>
  </div>`;
}

function hitungWaktuLewat(rekaman, i, jarakTarget) {
  const jarakSebelum = rekaman.sampel[i - 1][1];
  const jarakSesudah = rekaman.sampel[i][1];
  const pecahan = (jarakTarget - jarakSebelum) / (jarakSesudah - jarakSebelum);
  return (i - 1 + pecahan - rekaman.mulai) / rekaman.hz;
}

function tampilkanGalatData(elemen) {
  elemen.innerHTML = '<p class="catatan">Data sesi gagal dimuat. Buka halaman ini lewat server lokal atau GitHub Pages, lalu muat ulang.</p>';
}
