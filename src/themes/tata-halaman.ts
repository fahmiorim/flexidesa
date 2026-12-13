/**
 * Resep tata letak halaman bawaan per tema.
 *
 * Halaman bersama (Pemerintahan, Layanan, …) tetap memakai satu sumber data
 * dan satu markup, tetapi susunannya ditentukan resep ini lewat atribut
 * `data-tata`. CSS di `globals.css` membaca atribut itu untuk mengatur urutan
 * bagian, kolom, dan bentuk kartu, sehingga tiap tema tidak lagi tampil
 * dengan susunan yang sama.
 */

export const TATA_PEMERINTAHAN = [
  "samping",
  "direktori",
  "bagan",
  "koran",
  "papan",
  "potret",
] as const;
export type TataPemerintahan = (typeof TATA_PEMERINTAHAN)[number];

export const TATA_LAYANAN = ["kisi", "daftar", "tabel", "loket", "ubin"] as const;
export type TataLayanan = (typeof TATA_LAYANAN)[number];

export const TATA_PENGUMUMAN = ["kartu", "papan", "kolom", "linimasa"] as const;
export type TataPengumuman = (typeof TATA_PENGUMUMAN)[number];

export const TATA_AGENDA = ["kalender", "jadwal", "papan", "linimasa", "kartu"] as const;
export type TataAgenda = (typeof TATA_AGENDA)[number];

export const TATA_KONTAK = ["kartu", "buku", "peta", "loket"] as const;
export type TataKontak = (typeof TATA_KONTAK)[number];

export const TATA_APBDES = ["laporan", "dasbor", "buku", "infografis"] as const;
export type TataApbdes = (typeof TATA_APBDES)[number];

export const TATA_LAPORAN = ["laporan", "neraca", "grafik", "lembar"] as const;
export type TataLaporan = (typeof TATA_LAPORAN)[number];

export const TATA_POTENSI = ["katalog", "etalase", "mozaik", "daftar"] as const;
export type TataPotensi = (typeof TATA_POTENSI)[number];

export const TATA_SEJARAH = ["naskah", "linimasa", "album", "kronik", "prasasti"] as const;
export type TataSejarah = (typeof TATA_SEJARAH)[number];

export const TATA_VISI_MISI = ["panggung", "piagam", "kolom", "tangga", "papan"] as const;
export type TataVisiMisi = (typeof TATA_VISI_MISI)[number];

export const TATA_WILAYAH = ["atlas", "lembar", "panel", "ringkas"] as const;
export type TataWilayah = (typeof TATA_WILAYAH)[number];

export const TATA_INFORMASI = ["portal", "papan", "koran", "indeks"] as const;
export type TataInformasi = (typeof TATA_INFORMASI)[number];

export const TATA_PEMBANGUNAN = ["kartu", "daftar", "laporan", "galeri"] as const;
export type TataPembangunan = (typeof TATA_PEMBANGUNAN)[number];

export const TATA_STATUS_IDM = ["dasbor", "rapor", "papan", "pita"] as const;
export type TataStatusIdm = (typeof TATA_STATUS_IDM)[number];

/** Halaman detail: berita, pengumuman, agenda, pembangunan, perangkat, halaman statis, album galeri. */
export const TATA_DETAIL = ["artikel", "koran", "fokus", "kartu"] as const;
export type TataDetail = (typeof TATA_DETAIL)[number];

type ResepTema = {
  pemerintahan: TataPemerintahan;
  layanan: TataLayanan;
  pengumuman: TataPengumuman;
  agenda: TataAgenda;
  kontak: TataKontak;
  apbdes: TataApbdes;
  laporan: TataLaporan;
  potensi: TataPotensi;
  sejarah: TataSejarah;
  visiMisi: TataVisiMisi;
  wilayah: TataWilayah;
  informasi: TataInformasi;
  pembangunan: TataPembangunan;
  statusIdm: TataStatusIdm;
  detail: TataDetail;
};

const RESEP: Record<string, ResepTema> = {
  arunika: {
    pemerintahan: "samping",
    layanan: "kisi",
    pengumuman: "kartu",
    agenda: "kalender",
    kontak: "kartu",
    apbdes: "laporan",
    laporan: "laporan",
    potensi: "katalog",
    sejarah: "naskah",
    visiMisi: "panggung",
    wilayah: "atlas",
    informasi: "portal",
    pembangunan: "kartu",
    statusIdm: "dasbor",
    detail: "artikel",
  },
  balai: {
    pemerintahan: "direktori",
    layanan: "daftar",
    pengumuman: "kolom",
    agenda: "jadwal",
    kontak: "buku",
    apbdes: "buku",
    laporan: "neraca",
    potensi: "daftar",
    sejarah: "kronik",
    visiMisi: "kolom",
    wilayah: "panel",
    informasi: "indeks",
    pembangunan: "laporan",
    statusIdm: "rapor",
    detail: "fokus",
  },
  bening: {
    pemerintahan: "potret",
    layanan: "loket",
    pengumuman: "linimasa",
    agenda: "linimasa",
    kontak: "peta",
    apbdes: "infografis",
    laporan: "grafik",
    potensi: "katalog",
    sejarah: "linimasa",
    visiMisi: "tangga",
    wilayah: "lembar",
    informasi: "papan",
    pembangunan: "galeri",
    statusIdm: "pita",
    detail: "fokus",
  },
  cakrawala: {
    pemerintahan: "direktori",
    layanan: "tabel",
    pengumuman: "papan",
    agenda: "papan",
    kontak: "loket",
    apbdes: "dasbor",
    laporan: "grafik",
    potensi: "daftar",
    sejarah: "linimasa",
    visiMisi: "papan",
    wilayah: "ringkas",
    informasi: "papan",
    pembangunan: "laporan",
    statusIdm: "papan",
    detail: "kartu",
  },
  gotong: {
    pemerintahan: "papan",
    layanan: "loket",
    pengumuman: "papan",
    agenda: "papan",
    kontak: "loket",
    apbdes: "infografis",
    laporan: "lembar",
    potensi: "mozaik",
    sejarah: "album",
    visiMisi: "papan",
    wilayah: "ringkas",
    informasi: "papan",
    pembangunan: "kartu",
    statusIdm: "papan",
    detail: "kartu",
  },
  kenanga: {
    pemerintahan: "samping",
    layanan: "kisi",
    pengumuman: "linimasa",
    agenda: "kartu",
    kontak: "peta",
    apbdes: "infografis",
    laporan: "lembar",
    potensi: "etalase",
    sejarah: "prasasti",
    visiMisi: "piagam",
    wilayah: "lembar",
    informasi: "koran",
    pembangunan: "galeri",
    statusIdm: "pita",
    detail: "koran",
  },
  keraton: {
    pemerintahan: "koran",
    layanan: "ubin",
    pengumuman: "kolom",
    agenda: "jadwal",
    kontak: "buku",
    apbdes: "buku",
    laporan: "neraca",
    potensi: "etalase",
    sejarah: "prasasti",
    visiMisi: "piagam",
    wilayah: "panel",
    informasi: "indeks",
    pembangunan: "daftar",
    statusIdm: "rapor",
    detail: "koran",
  },
  lumbung: {
    pemerintahan: "bagan",
    layanan: "ubin",
    pengumuman: "kartu",
    agenda: "kartu",
    kontak: "peta",
    apbdes: "laporan",
    laporan: "laporan",
    potensi: "mozaik",
    sejarah: "album",
    visiMisi: "tangga",
    wilayah: "atlas",
    informasi: "portal",
    pembangunan: "galeri",
    statusIdm: "pita",
    detail: "artikel",
  },
  pesisir: {
    pemerintahan: "bagan",
    layanan: "loket",
    pengumuman: "linimasa",
    agenda: "linimasa",
    kontak: "peta",
    apbdes: "infografis",
    laporan: "grafik",
    potensi: "mozaik",
    sejarah: "album",
    visiMisi: "kolom",
    wilayah: "lembar",
    informasi: "papan",
    pembangunan: "galeri",
    statusIdm: "pita",
    detail: "kartu",
  },
  praja: {
    pemerintahan: "direktori",
    layanan: "tabel",
    pengumuman: "kolom",
    agenda: "jadwal",
    kontak: "buku",
    apbdes: "buku",
    laporan: "neraca",
    potensi: "daftar",
    sejarah: "kronik",
    visiMisi: "kolom",
    wilayah: "panel",
    informasi: "indeks",
    pembangunan: "laporan",
    statusIdm: "rapor",
    detail: "fokus",
  },
  rimba: {
    pemerintahan: "potret",
    layanan: "ubin",
    pengumuman: "kartu",
    agenda: "kartu",
    kontak: "loket",
    apbdes: "dasbor",
    laporan: "grafik",
    potensi: "etalase",
    sejarah: "album",
    visiMisi: "tangga",
    wilayah: "atlas",
    informasi: "portal",
    pembangunan: "kartu",
    statusIdm: "papan",
    detail: "kartu",
  },
  sawah: {
    pemerintahan: "bagan",
    layanan: "ubin",
    pengumuman: "linimasa",
    agenda: "linimasa",
    kontak: "peta",
    apbdes: "laporan",
    laporan: "laporan",
    potensi: "mozaik",
    sejarah: "linimasa",
    visiMisi: "tangga",
    wilayah: "ringkas",
    informasi: "portal",
    pembangunan: "daftar",
    statusIdm: "pita",
    detail: "artikel",
  },
  senja: {
    pemerintahan: "potret",
    layanan: "kisi",
    pengumuman: "kartu",
    agenda: "kartu",
    kontak: "kartu",
    apbdes: "infografis",
    laporan: "lembar",
    potensi: "etalase",
    sejarah: "prasasti",
    visiMisi: "piagam",
    wilayah: "lembar",
    informasi: "koran",
    pembangunan: "galeri",
    statusIdm: "papan",
    detail: "kartu",
  },
  terang: {
    pemerintahan: "papan",
    layanan: "daftar",
    pengumuman: "papan",
    agenda: "papan",
    kontak: "loket",
    apbdes: "dasbor",
    laporan: "lembar",
    potensi: "daftar",
    sejarah: "linimasa",
    visiMisi: "kolom",
    wilayah: "ringkas",
    informasi: "indeks",
    pembangunan: "daftar",
    statusIdm: "dasbor",
    detail: "fokus",
  },
  warta: {
    pemerintahan: "koran",
    layanan: "tabel",
    pengumuman: "kolom",
    agenda: "jadwal",
    kontak: "buku",
    apbdes: "buku",
    laporan: "neraca",
    potensi: "daftar",
    sejarah: "kronik",
    visiMisi: "kolom",
    wilayah: "panel",
    informasi: "koran",
    pembangunan: "daftar",
    statusIdm: "rapor",
    detail: "koran",
  },
  wastra: {
    pemerintahan: "potret",
    layanan: "ubin",
    pengumuman: "kolom",
    agenda: "kalender",
    kontak: "kartu",
    apbdes: "laporan",
    laporan: "laporan",
    potensi: "katalog",
    sejarah: "prasasti",
    visiMisi: "piagam",
    wilayah: "atlas",
    informasi: "portal",
    pembangunan: "galeri",
    statusIdm: "papan",
    detail: "artikel",
  },
};

const BAWAAN: ResepTema = {
  pemerintahan: "samping",
  layanan: "kisi",
  pengumuman: "kartu",
  agenda: "kalender",
  kontak: "kartu",
  apbdes: "laporan",
  laporan: "laporan",
  potensi: "katalog",
  sejarah: "naskah",
  visiMisi: "panggung",
  wilayah: "atlas",
  informasi: "portal",
  pembangunan: "kartu",
  statusIdm: "dasbor",
  detail: "artikel",
};

/** Resep tata letak halaman bawaan untuk tema; tema tak dikenal memakai resep bawaan. */
export function resepTata(slug: string | null | undefined): ResepTema {
  return (slug && RESEP[slug]) || BAWAAN;
}

/** Daftar slug yang punya resep (untuk tes). */
export const SLUG_BERESEP = Object.keys(RESEP);
