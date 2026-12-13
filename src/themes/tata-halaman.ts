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
};

/** Resep tata letak halaman bawaan untuk tema; tema tak dikenal memakai resep bawaan. */
export function resepTata(slug: string | null | undefined): ResepTema {
  return (slug && RESEP[slug]) || BAWAAN;
}

/** Daftar slug yang punya resep (untuk tes). */
export const SLUG_BERESEP = Object.keys(RESEP);
