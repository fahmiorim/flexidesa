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

type ResepTema = {
  pemerintahan: TataPemerintahan;
  layanan: TataLayanan;
  pengumuman: TataPengumuman;
};

const RESEP: Record<string, ResepTema> = {
  arunika: { pemerintahan: "samping", layanan: "kisi", pengumuman: "kartu" },
  balai: { pemerintahan: "direktori", layanan: "daftar", pengumuman: "kolom" },
  bening: { pemerintahan: "potret", layanan: "loket", pengumuman: "linimasa" },
  cakrawala: { pemerintahan: "direktori", layanan: "tabel", pengumuman: "papan" },
  gotong: { pemerintahan: "papan", layanan: "loket", pengumuman: "papan" },
  kenanga: { pemerintahan: "samping", layanan: "kisi", pengumuman: "linimasa" },
  keraton: { pemerintahan: "koran", layanan: "ubin", pengumuman: "kolom" },
  lumbung: { pemerintahan: "bagan", layanan: "ubin", pengumuman: "kartu" },
  pesisir: { pemerintahan: "bagan", layanan: "loket", pengumuman: "linimasa" },
  praja: { pemerintahan: "direktori", layanan: "tabel", pengumuman: "kolom" },
  rimba: { pemerintahan: "potret", layanan: "ubin", pengumuman: "kartu" },
  sawah: { pemerintahan: "bagan", layanan: "ubin", pengumuman: "linimasa" },
  senja: { pemerintahan: "potret", layanan: "kisi", pengumuman: "kartu" },
  terang: { pemerintahan: "papan", layanan: "daftar", pengumuman: "papan" },
  warta: { pemerintahan: "koran", layanan: "tabel", pengumuman: "kolom" },
  wastra: { pemerintahan: "potret", layanan: "ubin", pengumuman: "kolom" },
};

const BAWAAN: ResepTema = { pemerintahan: "samping", layanan: "kisi", pengumuman: "kartu" };

/** Resep tata letak halaman bawaan untuk tema; tema tak dikenal memakai resep bawaan. */
export function resepTata(slug: string | null | undefined): ResepTema {
  return (slug && RESEP[slug]) || BAWAAN;
}

/** Daftar slug yang punya resep (untuk tes). */
export const SLUG_BERESEP = Object.keys(RESEP);
