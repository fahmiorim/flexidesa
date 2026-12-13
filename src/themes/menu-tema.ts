/**
 * Menu navigasi khas tiap tema.
 *
 * Desa yang belum mengubah menu publiknya (masih kosong atau masih sama
 * dengan menu bawaan template) mendapat menu yang mengikuti karakter tema:
 * nama, pengelompokan, dan urutannya berbeda. Menu yang sudah disusun admin
 * desa selalu dihormati dan tidak diganti.
 */

export type TautanMenuTema = { href: string; label: string };
export type GrupMenuTema = { label: string; children: TautanMenuTema[] };
export type ItemMenuTema = TautanMenuTema | GrupMenuTema;

const t = (href: string, label: string): TautanMenuTema => ({ href, label });
const g = (label: string, children: TautanMenuTema[]): GrupMenuTema => ({ label, children });

// Rute yang dipakai bersama; label boleh berbeda per tema.
const R = {
  beranda: "/",
  profil: "/profil",
  sejarah: "/sejarah",
  visiMisi: "/visi-misi",
  wilayah: "/wilayah",
  potensi: "/potensi",
  pemerintahan: "/pemerintahan",
  layanan: "/layanan",
  surat: "/layanan/surat",
  kontak: "/kontak",
  informasi: "/informasi",
  berita: "/berita",
  pengumuman: "/pengumuman",
  agenda: "/agenda",
  statistik: "/statistik",
  pembangunan: "/pembangunan",
  apbdes: "/transparansi/apbdes",
  laporan: "/transparansi/laporan-keuangan",
  idm: "/desa/status-des",
  galeri: "/galeri",
} as const;

/** Rute yang wajib bisa dicapai dari menu tema mana pun. */
export const RUTE_MENU_WAJIB: readonly string[] = Object.values(R);

export const MENU_TEMA: Readonly<Record<string, readonly ItemMenuTema[]>> = {
  arunika: [
    t(R.beranda, "Beranda"),
    g("Tentang Desa", [
      t(R.profil, "Profil Desa"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat Desa"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
    ]),
    g("Layanan Warga", [
      t(R.surat, "Ajukan Surat"),
      t(R.layanan, "Semua Layanan"),
      t(R.kontak, "Pengaduan"),
    ]),
    g("Kabar Desa", [t(R.berita, "Berita"), t(R.pengumuman, "Pengumuman"), t(R.agenda, "Agenda")]),
    g("Data & Anggaran", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
      t(R.informasi, "Informasi Publik"),
    ]),
    t(R.galeri, "Galeri"),
    t(R.kontak, "Hubungi Kami"),
  ],
  balai: [
    t(R.beranda, "Beranda"),
    g("Pemerintahan", [
      t(R.pemerintahan, "Struktur & Perangkat"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.profil, "Profil Desa"),
      t(R.sejarah, "Sejarah"),
      t(R.wilayah, "Wilayah Administratif"),
    ]),
    g("Pelayanan Publik", [
      t(R.layanan, "Standar Pelayanan"),
      t(R.surat, "Permohonan Surat"),
      t(R.kontak, "Pengaduan Masyarakat"),
    ]),
    g("Transparansi", [
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Realisasi Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
    g("Publikasi", [
      t(R.pengumuman, "Maklumat & Pengumuman"),
      t(R.berita, "Siaran Berita"),
      t(R.agenda, "Agenda Dinas"),
      t(R.informasi, "Informasi Publik"),
      t(R.statistik, "Data Statistik"),
      t(R.galeri, "Dokumentasi"),
    ]),
    t(R.potensi, "Potensi"),
    t(R.kontak, "Kontak"),
  ],
  bening: [
    t(R.beranda, "Beranda"),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Desa", [
      t(R.profil, "Profil"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
    ]),
    g("Kabar", [
      t(R.berita, "Berita"),
      t(R.pengumuman, "Pengumuman"),
      t(R.agenda, "Agenda"),
      t(R.informasi, "Informasi"),
    ]),
    g("Data", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.galeri, "Galeri"),
    t(R.kontak, "Kontak"),
  ],
  cakrawala: [
    t(R.beranda, "Dasbor"),
    g("Layanan Surat", [
      t(R.surat, "Ajukan Surat"),
      t(R.layanan, "Katalog Layanan"),
      t(R.kontak, "Pengaduan"),
    ]),
    g("Statistik", [
      t(R.statistik, "Kependudukan"),
      t(R.idm, "Status IDM"),
      t(R.pembangunan, "Progres Pembangunan"),
    ]),
    g("Anggaran", [t(R.apbdes, "APBDes"), t(R.laporan, "Laporan Keuangan")]),
    g("Info Terkini", [
      t(R.pengumuman, "Pengumuman"),
      t(R.agenda, "Agenda"),
      t(R.berita, "Berita"),
      t(R.informasi, "Informasi"),
    ]),
    g("Profil", [
      t(R.profil, "Profil Desa"),
      t(R.pemerintahan, "Pemerintahan"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.sejarah, "Sejarah"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
      t(R.galeri, "Galeri"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  gotong: [
    t(R.beranda, "Beranda"),
    g("Kegiatan", [
      t(R.agenda, "Agenda Warga"),
      t(R.pengumuman, "Pengumuman"),
      t(R.berita, "Kabar Kampung"),
      t(R.galeri, "Foto Kegiatan"),
    ]),
    g("Urusan Warga", [
      t(R.surat, "Urus Surat"),
      t(R.layanan, "Layanan"),
      t(R.statistik, "Data Warga"),
      t(R.kontak, "Lapor & Aduan"),
    ]),
    g("Gotong Royong", [
      t(R.pembangunan, "Pembangunan"),
      t(R.apbdes, "Dana Desa"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.idm, "Status IDM"),
    ]),
    g("Kenali Desa", [
      t(R.profil, "Profil"),
      t(R.pemerintahan, "Perangkat"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
      t(R.informasi, "Informasi"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  kenanga: [
    t(R.beranda, "Beranda"),
    g("Cerita", [
      t(R.berita, "Kabar Terbaru"),
      t(R.agenda, "Agenda"),
      t(R.pengumuman, "Pengumuman"),
    ]),
    t(R.galeri, "Galeri"),
    g("Tentang", [
      t(R.profil, "Profil Desa"),
      t(R.sejarah, "Kisah Desa"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
    ]),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Data", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
      t(R.informasi, "Informasi"),
    ]),
    t(R.kontak, "Sapa Kami"),
  ],
  keraton: [
    t(R.beranda, "Pendapa"),
    g("Babad Desa", [
      t(R.sejarah, "Sejarah"),
      t(R.profil, "Profil Desa"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.wilayah, "Wilayah"),
    ]),
    t(R.pemerintahan, "Pamong Desa"),
    g("Pelayanan", [
      t(R.surat, "Permohonan Surat"),
      t(R.layanan, "Pelayanan Warga"),
      t(R.kontak, "Kontak & Pengaduan"),
    ]),
    g("Pawarta", [
      t(R.berita, "Berita"),
      t(R.pengumuman, "Pengumuman"),
      t(R.agenda, "Agenda"),
      t(R.informasi, "Informasi"),
    ]),
    g("Serat Data", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.potensi, "Potensi"),
    t(R.galeri, "Galeri"),
  ],
  lumbung: [
    t(R.beranda, "Beranda"),
    g("Desa Kami", [
      t(R.profil, "Profil"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat Desa"),
      t(R.wilayah, "Wilayah"),
      t(R.galeri, "Album Warga"),
    ]),
    t(R.potensi, "Hasil Bumi"),
    g("Kabar", [
      t(R.berita, "Berita"),
      t(R.pengumuman, "Pengumuman"),
      t(R.agenda, "Agenda"),
      t(R.informasi, "Informasi"),
    ]),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Dana Desa", [
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.statistik, "Statistik"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  pesisir: [
    t(R.beranda, "Beranda"),
    g("Jelajah", [
      t(R.potensi, "Potensi Bahari"),
      t(R.galeri, "Galeri"),
      t(R.wilayah, "Peta Wilayah"),
    ]),
    g("Kabar Pesisir", [
      t(R.berita, "Berita"),
      t(R.agenda, "Agenda"),
      t(R.pengumuman, "Pengumuman"),
      t(R.informasi, "Informasi"),
    ]),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Desa", [
      t(R.profil, "Profil"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
    ]),
    g("Data", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  praja: [
    t(R.beranda, "Beranda"),
    g("Profil", [
      t(R.profil, "Profil Desa"),
      t(R.sejarah, "Sejarah"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
    ]),
    g("Pemerintahan", [t(R.pemerintahan, "Perangkat Desa"), t(R.visiMisi, "Visi & Misi")]),
    g("Layanan", [
      t(R.layanan, "Layanan Publik"),
      t(R.surat, "Layanan Surat"),
      t(R.kontak, "Pengaduan"),
    ]),
    g("PPID", [
      t(R.informasi, "Informasi Publik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.statistik, "Statistik"),
      t(R.idm, "Status IDM"),
    ]),
    g("Publikasi", [
      t(R.berita, "Berita"),
      t(R.pengumuman, "Pengumuman"),
      t(R.agenda, "Agenda"),
      t(R.galeri, "Galeri"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  rimba: [
    t(R.beranda, "Beranda"),
    g("Jelajah Alam", [
      t(R.potensi, "Potensi Alam"),
      t(R.wilayah, "Wilayah"),
      t(R.galeri, "Galeri"),
    ]),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Kabar", [
      t(R.berita, "Berita"),
      t(R.pengumuman, "Pengumuman"),
      t(R.agenda, "Agenda"),
      t(R.informasi, "Informasi"),
    ]),
    g("Tentang Desa", [
      t(R.profil, "Profil"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
    ]),
    g("Data Desa", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  sawah: [
    t(R.beranda, "Beranda"),
    g("Profil", [
      t(R.profil, "Profil Desa"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
      t(R.wilayah, "Wilayah"),
      t(R.galeri, "Galeri"),
    ]),
    t(R.potensi, "Pertanian & Potensi"),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Kabar Tani", [
      t(R.berita, "Berita"),
      t(R.agenda, "Agenda"),
      t(R.pengumuman, "Pengumuman"),
      t(R.informasi, "Informasi"),
    ]),
    g("Anggaran", [
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.statistik, "Statistik"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.kontak, "Kontak"),
  ],
  senja: [
    t(R.beranda, "Beranda"),
    g("Wisata & Potensi", [
      t(R.potensi, "Potensi"),
      t(R.galeri, "Galeri"),
      t(R.wilayah, "Wilayah"),
    ]),
    t(R.agenda, "Agenda"),
    g("Kabar", [t(R.berita, "Berita"), t(R.pengumuman, "Pengumuman"), t(R.informasi, "Informasi")]),
    g("Layanan", [
      t(R.surat, "Surat"),
      t(R.layanan, "Semua Layanan"),
      t(R.kontak, "Kontak & Pengaduan"),
    ]),
    g("Profil", [
      t(R.profil, "Profil Desa"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
    ]),
    g("Data", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
  ],
  terang: [
    t(R.beranda, "Beranda"),
    t(R.surat, "Urus Surat"),
    g("Layanan", [t(R.layanan, "Semua Layanan"), t(R.kontak, "Kontak & Pengaduan")]),
    t(R.pengumuman, "Pengumuman"),
    g("Desa", [
      t(R.profil, "Profil"),
      t(R.pemerintahan, "Perangkat"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
    ]),
    g("Data", [
      t(R.statistik, "Statistik"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.idm, "Status IDM"),
    ]),
    g("Kabar", [
      t(R.berita, "Berita"),
      t(R.agenda, "Agenda"),
      t(R.informasi, "Informasi"),
      t(R.galeri, "Galeri"),
    ]),
  ],
  warta: [
    t(R.beranda, "Halaman Depan"),
    t(R.berita, "Berita"),
    t(R.pengumuman, "Maklumat"),
    t(R.agenda, "Agenda"),
    g("Rubrik", [
      t(R.informasi, "Informasi"),
      t(R.statistik, "Angka Desa"),
      t(R.pembangunan, "Pembangunan"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.idm, "Status IDM"),
      t(R.galeri, "Foto"),
    ]),
    g("Profil Desa", [
      t(R.profil, "Profil"),
      t(R.sejarah, "Sejarah"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.pemerintahan, "Perangkat"),
      t(R.wilayah, "Wilayah"),
      t(R.potensi, "Potensi"),
    ]),
    g("Layanan", [
      t(R.surat, "Surat"),
      t(R.layanan, "Semua Layanan"),
      t(R.kontak, "Redaksi & Pengaduan"),
    ]),
  ],
  wastra: [
    t(R.beranda, "Beranda"),
    g("Warisan", [
      t(R.sejarah, "Sejarah"),
      t(R.profil, "Profil Desa"),
      t(R.visiMisi, "Visi & Misi"),
      t(R.potensi, "Kriya & Potensi"),
      t(R.wilayah, "Wilayah"),
    ]),
    t(R.galeri, "Galeri"),
    g("Kabar", [
      t(R.berita, "Berita"),
      t(R.agenda, "Agenda"),
      t(R.pengumuman, "Pengumuman"),
      t(R.informasi, "Informasi"),
    ]),
    g("Layanan", [t(R.surat, "Surat"), t(R.layanan, "Semua Layanan"), t(R.kontak, "Pengaduan")]),
    g("Pemerintahan", [
      t(R.pemerintahan, "Perangkat"),
      t(R.apbdes, "APBDes"),
      t(R.laporan, "Laporan Keuangan"),
      t(R.pembangunan, "Pembangunan"),
      t(R.statistik, "Statistik"),
      t(R.idm, "Status IDM"),
    ]),
    t(R.kontak, "Kontak"),
  ],
};

/** Menu khas tema, atau `null` bila tema tidak dikenal. */
export function menuTema(slug: string | null | undefined): readonly ItemMenuTema[] | null {
  if (!slug) return null;
  return MENU_TEMA[slug] ?? null;
}

/**
 * Menu publik yang disemai template tenant (`TENANT_TEMPLATE.menuPublik`).
 * Disalin di sini agar header tidak mengimpor data template; tes menjaga
 * keduanya tetap sama.
 */
export const MENU_PUBLIK_TEMPLATE: readonly TautanMenuTema[] = [
  t("/", "Beranda"),
  t("/profil", "Profil Desa"),
  t("/pemerintahan", "Pemerintahan"),
  t("/layanan", "Layanan"),
  t("/berita", "Berita"),
  t("/agenda", "Agenda"),
  t("/statistik", "Statistik"),
  t("/kontak", "Kontak"),
];

type BarisMenu = { parentId: number | null; nama: string; link: string };

/**
 * Menu desa dianggap "masih bawaan" bila kosong, atau semua barisnya tanpa
 * anak dan pasangan nama–tautannya sama persis dengan menu bawaan template.
 */
export function menuMasihBawaan(
  baris: readonly BarisMenu[],
  bawaan: readonly { href: string; label: string }[],
): boolean {
  if (baris.length === 0) return true;
  if (baris.some((b) => b.parentId !== null)) return false;
  if (baris.length !== bawaan.length) return false;
  const kunci = (nama: string, link: string) => `${nama.trim()}|${link.trim()}`;
  const set = new Set(bawaan.map((b) => kunci(b.label, b.href)));
  return baris.every((b) => set.has(kunci(b.nama, b.link)));
}
