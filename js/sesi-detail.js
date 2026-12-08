const idSesi = new URLSearchParams(location.search).get('id');
const judulSesi = document.querySelector('#nama-sesi');
const infoSesi = document.querySelector('#info-sesi');
const tombolSesi = document.querySelector('#tombol-sesi');
const bagianHasil = document.querySelector('#bagian-hasil');

function tampilkanSesi(sesi, daftarSesi) {
  document.title = `${sesi.nama} · TrackIQ ITS`;
  judulSesi.textContent = sesi.nama;
  infoSesi.textContent = `${sesi.jenis} · ${formatTanggal(sesi.tanggal)} · Data ${sesi.sumber}`;
  document.querySelector('#lencana-sesi').textContent = sesi.nama;
  document.querySelector('#tanggal-sesi').textContent = formatTanggal(sesi.tanggal);
  document.querySelector('#sumber-sesi').textContent = `${sesi.jenis} · Data ${sesi.sumber}`;
  document.querySelector('#catatan-sesi').textContent = sesi.catatan;
  document.querySelector('#hasil-sesi').innerHTML = DAFTAR_UKURAN
    .map((ukuran) => {
      const rekor = cariRekor(daftarSesi, ukuran) === sesi ? 'Rekor lintasan' : '';
      return htmlBarisStruk(ukuran.nama, rekor, sesi.hasil[ukuran.kunci], ukuran);
    })
    .join('');
  document.querySelector('#tautan-putar').href = `live.html?sesi=${sesi.id}`;
  document.querySelector('#tautan-banding').href = `rekor.html?a=${sesi.id}#judul-banding`;
  tombolSesi.hidden = false;
  bagianHasil.hidden = false;
}

function tampilkanTidakDitemukan() {
  judulSesi.textContent = 'Sesi tidak ditemukan';
  infoSesi.innerHTML = '<a href="sesi.html">Lihat daftar semua sesi</a>';
}

muatSesi()
  .then((daftarSesi) => {
    const sesi = daftarSesi.find((kandidat) => kandidat.id === idSesi);
    if (!sesi) return tampilkanTidakDitemukan();
    tampilkanSesi(sesi, daftarSesi);
  })
  .catch(() => tampilkanGalatData(infoSesi));
