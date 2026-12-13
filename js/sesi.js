const wadahDaftarSesi = document.querySelector('#daftar-sesi');
const UKURAN_RINGKAS = [DAFTAR_UKURAN[3], DAFTAR_UKURAN[5]];

function htmlKartuSesi(sesi) {
  const barisRingkas = UKURAN_RINGKAS
    .map((ukuran) => htmlBarisStruk(ukuran.nama, '', sesi.hasil[ukuran.kunci], ukuran))
    .join('');
  return `<article class="struk">
    <div class="struk-kepala">
      <p class="struk-merek">TrackIQ ITS</p>
      <h2 class="lencana">${sesi.nama}</h2>
    </div>
    <p class="struk-info"><b>${formatTanggal(sesi.tanggal)}</b> <span class="catatan">${sesi.jenis} · Data ${sesi.sumber}</span></p>
    <dl>${barisRingkas}</dl>
    <div class="deretan-tombol">
      <a class="tombol tombol-kecil" href="sesi-detail.html?id=${sesi.id}">Lihat detail</a>
      <a class="tombol tombol-kecil tombol-garis" href="live.html?sesi=${sesi.id}">Putar ulang</a>
    </div>
  </article>`;
}

muatSesi()
  .then((daftarSesi) => {
    wadahDaftarSesi.innerHTML = daftarSesi.map(htmlKartuSesi).join('');
  })
  .catch(() => tampilkanGalatData(wadahDaftarSesi));
