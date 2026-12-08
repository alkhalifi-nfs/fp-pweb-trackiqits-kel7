const pilihA = document.querySelector('#pilih-a');
const pilihB = document.querySelector('#pilih-b');

function htmlBarisRekor(daftarSesi, ukuran) {
  const pemegang = cariRekor(daftarSesi, ukuran);
  const keterangan = `<a href="sesi-detail.html?id=${pemegang.id}">${pemegang.nama}</a>, ${formatTanggal(pemegang.tanggal)}`;
  return htmlBarisStruk(ukuran.nama, keterangan, pemegang.hasil[ukuran.kunci], ukuran);
}

function htmlSelisih(ukuran, sesiA, sesiB) {
  const nilaiA = sesiA.hasil[ukuran.kunci];
  const nilaiB = sesiB.hasil[ukuran.kunci];
  if (nilaiA === nilaiB) return 'Sama';
  const pemenang = lebihBaik(ukuran, nilaiA, nilaiB) ? sesiA : sesiB;
  const selisih = formatAngka(Math.abs(nilaiA - nilaiB), ukuran.desimal);
  return `${pemenang.nama} unggul ${selisih} ${ukuran.satuan}`;
}

function htmlSelNilai(ukuran, nilai, pembanding) {
  const unggul = lebihBaik(ukuran, nilai, pembanding);
  const penanda = unggul ? '<span class="tersembunyi"> (lebih baik)</span>' : '';
  return `<td class="angka-tabel${unggul ? ' lebih-baik' : ''}">${formatAngka(nilai, ukuran.desimal)} ${ukuran.satuan}${penanda}</td>`;
}

function htmlBarisBanding(ukuran, sesiA, sesiB) {
  const nilaiA = sesiA.hasil[ukuran.kunci];
  const nilaiB = sesiB.hasil[ukuran.kunci];
  return `<tr>
    <th scope="row">${ukuran.nama}<span class="catatan">${htmlSelisih(ukuran, sesiA, sesiB)}</span></th>
    ${htmlSelNilai(ukuran, nilaiA, nilaiB)}
    ${htmlSelNilai(ukuran, nilaiB, nilaiA)}
  </tr>`;
}

function tampilkanBanding(daftarSesi) {
  const sesiA = daftarSesi.find((sesi) => sesi.id === pilihA.value);
  const sesiB = daftarSesi.find((sesi) => sesi.id === pilihB.value);
  document.querySelector('#kepala-a').textContent = sesiA.nama;
  document.querySelector('#kepala-b').textContent = sesiB.nama;
  document.querySelector('#isi-banding').innerHTML = DAFTAR_UKURAN
    .map((ukuran) => htmlBarisBanding(ukuran, sesiA, sesiB))
    .join('');
}

function siapkanPilihan(daftarSesi) {
  const opsi = daftarSesi.map((sesi) => `<option value="${sesi.id}">${sesi.nama}</option>`).join('');
  pilihA.innerHTML = opsi;
  pilihB.innerHTML = opsi;
  const sesiA = daftarSesi.find((sesi) => sesi.id === new URLSearchParams(location.search).get('a')) || daftarSesi[0];
  const sesiB = daftarSesi.find((sesi) => sesi !== sesiA) || sesiA;
  pilihA.value = sesiA.id;
  pilihB.value = sesiB.id;
  [pilihA, pilihB].forEach((pilih) => pilih.addEventListener('change', () => tampilkanBanding(daftarSesi)));
}

muatSesi()
  .then((daftarSesi) => {
    document.querySelector('#daftar-rekor').innerHTML = DAFTAR_UKURAN
      .map((ukuran) => htmlBarisRekor(daftarSesi, ukuran))
      .join('');
    siapkanPilihan(daftarSesi);
    tampilkanBanding(daftarSesi);
  })
  .catch(() => tampilkanGalatData(document.querySelector('#daftar-rekor')));
