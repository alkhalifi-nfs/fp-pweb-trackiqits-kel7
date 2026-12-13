const JARAK_FINIS = 400;
const BATAS_TERTUNDA_MS = 1000;
const LEBAR_GRAFIK = 376;
const TINGGI_GRAFIK = 120;
const DASAR_GRAFIK = 130;
const AMBANG_MENARA = [
  { jarak: 18.288, kunci: '60ft' },
  { jarak: 100, kunci: '100m' },
  { jarak: 200, kunci: '200m' },
  { jarak: 400, kunci: '400m' }
];

const tampilan = {
  kecepatan: document.querySelector('#kecepatan'),
  jarak: document.querySelector('#jarak'),
  waktu: document.querySelector('#waktu'),
  waktu60ft: document.querySelector('#waktu-60ft'),
  grafik: document.querySelector('#jalur-grafik'),
  jejak: document.querySelector('#jejak'),
  titik: document.querySelector('#titik'),
  kemajuan: document.querySelector('#kemajuan'),
  teksKemajuan: document.querySelector('#teks-kemajuan'),
  status: document.querySelector('#status-data'),
  tombolJeda: document.querySelector('#tombol-jeda'),
  tombolUlang: document.querySelector('#tombol-ulang'),
  tombolPutus: document.querySelector('#tombol-putus')
};

const lari = {
  rekaman: null,
  kecepatanMaks: 1,
  jumlahDibuat: 0,
  indeksTampil: -1,
  dijeda: false,
  putus: false,
  terakhirDiterima: 0,
  titikGrafik: [],
  titikJejak: [],
  menaraTercatat: new Set()
};

function ulangiDariStart() {
  lari.jumlahDibuat = 0;
  lari.indeksTampil = -1;
  lari.dijeda = false;
  lari.putus = false;
  lari.terakhirDiterima = Date.now();
  lari.titikGrafik = [];
  lari.titikJejak = [];
  lari.menaraTercatat.clear();
  tampilan.kecepatan.textContent = '0';
  tampilan.jarak.textContent = '0';
  tampilan.waktu.textContent = '0,0';
  tampilan.waktu60ft.textContent = '—';
  AMBANG_MENARA.forEach((ambang) => {
    document.querySelector(`#menara-${ambang.kunci}`).textContent = '—';
  });
  tampilan.grafik.setAttribute('points', '');
  tampilan.jejak.setAttribute('points', '');
  tampilan.titik.setAttribute('cx', -10);
  tampilan.titik.setAttribute('cy', -10);
  tampilan.kemajuan.value = 0;
  tampilan.teksKemajuan.textContent = `0 m dari ${JARAK_FINIS} m`;
  tampilan.tombolJeda.textContent = 'Jeda';
  tampilan.tombolPutus.setAttribute('aria-pressed', 'false');
}

function catatMenara(i) {
  const { sampel } = lari.rekaman;
  AMBANG_MENARA.forEach((ambang) => {
    const sudahLewat = sampel[i][1] >= ambang.jarak && sampel[i - 1][1] < ambang.jarak;
    if (!sudahLewat || lari.menaraTercatat.has(ambang.kunci)) return;
    lari.menaraTercatat.add(ambang.kunci);
    const teks = formatAngka(hitungWaktuLewat(lari.rekaman, i, ambang.jarak), 2);
    document.querySelector(`#menara-${ambang.kunci}`).textContent = teks;
    if (ambang.kunci === '60ft') tampilan.waktu60ft.textContent = teks;
  });
}

function prosesSampel(i) {
  const { sampel } = lari.rekaman;
  const [kecepatan, , x, y] = sampel[i];
  const posisiX = (i / (sampel.length - 1) * LEBAR_GRAFIK).toFixed(1);
  const posisiY = (DASAR_GRAFIK - kecepatan / lari.kecepatanMaks * TINGGI_GRAFIK).toFixed(1);
  lari.titikGrafik.push(`${posisiX},${posisiY}`);
  lari.titikJejak.push(`${x},${y}`);
  if (i > 0) catatMenara(i);
}

function perbaruiTampilan() {
  const { sampel, mulai, hz } = lari.rekaman;
  const [kecepatan, jarak, x, y] = sampel[lari.indeksTampil];
  const waktuRun = Math.max(0, (lari.indeksTampil - mulai) / hz);
  tampilan.kecepatan.textContent = Math.round(kecepatan);
  tampilan.jarak.textContent = Math.round(jarak);
  tampilan.waktu.textContent = formatAngka(waktuRun, 1);
  tampilan.grafik.setAttribute('points', lari.titikGrafik.join(' '));
  tampilan.jejak.setAttribute('points', lari.titikJejak.join(' '));
  tampilan.titik.setAttribute('cx', x);
  tampilan.titik.setAttribute('cy', y);
  tampilan.kemajuan.value = jarak;
  tampilan.teksKemajuan.textContent = `${Math.round(jarak)} m dari ${JARAK_FINIS} m`;
}

function terimaSampelTertahan() {
  while (lari.indeksTampil < lari.jumlahDibuat - 1) {
    lari.indeksTampil += 1;
    prosesSampel(lari.indeksTampil);
  }
  lari.terakhirDiterima = Date.now();
  perbaruiTampilan();
}

function buatSampelBerikutnya() {
  const total = lari.rekaman.sampel.length;
  if (lari.dijeda || lari.jumlahDibuat >= total) return;
  lari.jumlahDibuat += 1;
  if (!lari.putus) terimaSampelTertahan();
}

function tentukanKeadaan() {
  if (lari.indeksTampil === lari.rekaman.sampel.length - 1) return ['selesai', 'Selesai'];
  if (lari.dijeda) return ['jeda', 'Dijeda'];
  if (Date.now() - lari.terakhirDiterima > BATAS_TERTUNDA_MS) return ['tertunda', 'Data tertunda'];
  return ['stabil', 'Sinyal stabil'];
}

function periksaStatus() {
  const [keadaan, teks] = tentukanKeadaan();
  if (tampilan.status.dataset.keadaan === keadaan) return;
  tampilan.status.dataset.keadaan = keadaan;
  tampilan.status.textContent = teks;
}

function pasangTombol() {
  tampilan.tombolJeda.addEventListener('click', () => {
    lari.dijeda = !lari.dijeda;
    lari.terakhirDiterima = Date.now();
    tampilan.tombolJeda.textContent = lari.dijeda ? 'Lanjutkan' : 'Jeda';
  });
  tampilan.tombolUlang.addEventListener('click', ulangiDariStart);
  tampilan.tombolPutus.addEventListener('click', () => {
    lari.putus = !lari.putus;
    tampilan.tombolPutus.setAttribute('aria-pressed', lari.putus);
    if (!lari.putus && lari.jumlahDibuat > 0) terimaSampelTertahan();
  });
}

function htmlSesiLain(daftarSesi, sesiAktif) {
  return daftarSesi.map((sesi) => {
    const aktif = sesi === sesiAktif;
    const gaya = aktif ? 'tombol-oranye' : 'tombol-garis-terang';
    return `<a class="tombol tombol-kecil ${gaya}" href="live.html?sesi=${sesi.id}"${aktif ? ' aria-current="true"' : ''}>${sesi.nama}</a>`;
  }).join('');
}

function mulaiPutar(sesi, daftarSesi, rekaman) {
  lari.rekaman = rekaman;
  lari.kecepatanMaks = Math.ceil(Math.max(...rekaman.sampel.map((sampel) => sampel[0])) / 10) * 10;
  document.querySelector('#nama-sesi').textContent = sesi.nama;
  document.querySelector('#keterangan-sesi').textContent = `Memutar ulang ${sesi.nama} · ${sesi.jenis} · ${formatTanggal(sesi.tanggal)}`;
  document.querySelector('#sesi-lain').innerHTML = htmlSesiLain(daftarSesi, sesi);
  ulangiDariStart();
  pasangTombol();
  setInterval(buatSampelBerikutnya, 1000 / rekaman.hz);
  setInterval(periksaStatus, 250);
}

async function muatDanPutar() {
  const daftarSesi = await muatSesi();
  const idDiminta = new URLSearchParams(location.search).get('sesi') || '09';
  const sesi = daftarSesi.find((kandidat) => kandidat.id === idDiminta) || daftarSesi[0];
  const respons = await fetch(sesi.rekaman);
  if (!respons.ok) throw new Error('rekaman gagal dimuat');
  mulaiPutar(sesi, daftarSesi, await respons.json());
}

muatDanPutar().catch(() => tampilkanGalatData(document.querySelector('.live-isi')));
