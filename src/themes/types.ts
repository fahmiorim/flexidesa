import type { ReactNode } from "react";

/**
 * Kontrak paket tema situs publik (dikompilasi saat build).
 *
 * Setiap tema di `src/themes/<slug>/<version>/` membawa `manifest.json` dan
 * `layout.tsx`. Desa hanya memilih tema; warna, font, dan perilaku tampilan
 * sepenuhnya ditentukan paket tema dan token katalog, tanpa opsi per desa.
 * Registry (`registry.ts`) adalah satu-satunya
 * pintu masuk dari slug/versi di database — tidak pernah membentuk import path
 * dari input pengguna. Komponen tema menerima data sebagai props dan tidak
 * mengakses database; tenant tetap ditentukan di server sebelum render.
 */

/** Keluarga halaman publik yang wajib disediakan setiap tema terbit. */
export const SURFACE_WAJIB = ["beranda", "profil", "konten", "data", "media", "layanan"] as const;

export type SurfaceKey = (typeof SURFACE_WAJIB)[number];

/**
 * Metadata tampilan bawaan paket tema: nama, kategori, deskripsi, tag, dan
 * token warna/teks. Dibaca langsung dari manifest; tidak ada katalog database
 * atau penyuntingan token dari UI.
 */
export interface ThemeKatalogManifest {
  nama: string;
  kategori: string;
  deskripsi: string;
  tags: string[];
  tokens: Record<string, string>;
  /**
   * Peruntukan khusus tema. Kosong berarti tema cocok untuk sistem informasi
   * desa mana pun; diisi bila identitas tema hanya pas untuk jenis desa tertentu.
   */
  peruntukan?: ThemePeruntukan;
}

/** Label katalog untuk tema yang identitasnya hanya pas bagi jenis desa tertentu. */
export interface ThemePeruntukan {
  /** Label singkat di katalog, mis. "Tema wisata". */
  label: string;
  /** Jenis desa yang paling cocok memakai tema ini. */
  cocokUntuk: string;
}

export interface ThemeManifest {
  slug: string;
  version: string;
  kompatibilitas: string;
  surfaces: SurfaceKey[];
  preview?: string;
  katalog?: ThemeKatalogManifest;
}

export interface ThemeLayoutProps {
  villageId: number;
  villageName: string | null;
  location: string;
  activePath?: string;
  /** Token klasik (warna/font) atau null bila tema tanpa token. */
  tema: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    judulHero: string;
    fontHeading: "serif" | "sans";
    radius: string;
    layout: "klasik" | "modern" | "ringkas";
    style: "terang" | "gelap";
  } | null;
  children: ReactNode;
}

export interface ThemePageProps {
  villageId: number;
  villageName: string | null;
  location: string;
  activePath?: string;
  /**
   * Bagian beranda yang sudah dirender server (akses, sambutan, berita,
   * profil, idm, tautan). Tema boleh menyusun ulang slot ini; data dan
   * field tiap bagian tetap sama karena berasal dari use case yang sama.
   */
  slots?: ThemeBerandaSlots;
  children: ReactNode;
}

/** Kunci bagian beranda yang dapat disusun ulang oleh paket tema. */
export const SLOT_BERANDA = ["akses", "sambutan", "berita", "profil", "idm", "tautan"] as const;

type SlotBerandaKey = (typeof SLOT_BERANDA)[number];

export type ThemeBerandaSlots = Partial<Record<SlotBerandaKey, ReactNode>>;

type ThemePageComponent = (props: ThemePageProps) => ReactNode;

export interface ThemeHeroProps {
  villageId: number;
  villageName: string | null;
  location: string;
  leaderName: string | null;
  leaderRole: string | null;
  leaderPhotoUrl: string | null;
  heroImageUrl: string | null;
  judulHero: string;
  subHero: string;
  ctaUtama: { href: string; label: string };
  ctaSekunder: { href: string; label: string };
  /** Status layanan surat; bila tidak diisi, hero memakai CTA online lama. */
  layananSurat?: InfoLayananSurat;
}

type ThemeHeroComponent = (props: ThemeHeroProps) => ReactNode;

/**
 * Status layanan surat desa untuk CTA adaptif beranda dan hero.
 *
 * `online` benar bila desa punya minimal satu jenis surat aktif yang
 * disediakan di layanan mandiri; sinyal ini dihitung halaman dari
 * `ringkasanLayananSurat`, bukan dari pengaturan tema. `jenisSurat` berisi nama
 * dan lampiran wajib (syarat) jenis surat aktif; `jamLayanan` berasal dari
 * pengaturan desa (string kosong menjadi null).
 */
export interface InfoLayananSurat {
  online: boolean;
  jenisSurat: { nama: string; lampiran: string[] }[];
  jamLayanan: string | null;
}

export interface ThemeBerandaData {
  villageId: number;
  villageName: string | null;
  location: string;
  layananSurat?: InfoLayananSurat;
  tautanKabupaten?: string;
  statistik: { penduduk: number; keluarga: number; dusun: number; wargaTerdata: number };
  idm: {
    tahun: number;
    skor: string | null;
    status: string | null;
    dimensi: { label: string; skor: string }[];
  };
  berita: { id: number; slug: string; judul: string; tanggal: string; gambarUrl: string | null }[];
  pengumuman: {
    id: number;
    nama: string;
    keterangan: string | null;
    href: string;
  }[];
  sambutan: { teks: string; nama: string | null; jabatan: string | null; fotoUrl: string | null };
  profil: {
    teks: string;
    gambarUrl: string | null;
    tautan: { href: string; label: string; deskripsi: string }[];
  };
  galeri: {
    albumSlug: string | null;
    foto: { id: number; url: string; judul: string }[];
  };
  /**
   * Agenda mendatang (opsional). Diisi halaman hanya untuk paket yang
   * menampilkan agenda di beranda; `tanggal` berformat `YYYY-MM-DD`.
   */
  agenda?: {
    id: number;
    judul: string;
    tanggal: string;
    jam: string | null;
    lokasi: string | null;
  }[];
  /** Ringkasan APBDes tahun terakhir (opsional, dalam rupiah). */
  apbdes?: {
    tahun: number;
    pendapatan: number;
    belanja: number;
    realisasiBelanja: number;
  } | null;
}

type ThemeBerandaComponent = (props: ThemeBerandaData) => ReactNode;

export interface ThemeFooterProps {
  villageName: string | null;
  location: string;
  logoUrl: string | null;
  judul: string;
  tagline: string;
  alamat: string | null;
  telepon: string | null;
  email: string | null;
}

type ThemeFooterComponent = (props: ThemeFooterProps) => ReactNode;

export interface ThemeProfilData {
  villageName: string | null;
  location: string;
  heroImageUrl: string | null;
  tentang: {
    teks: string;
    kepalaDesaNama: string | null;
    kepalaDesaJabatan: string | null;
    fotoUrl: string | null;
    fotoAlt: string;
  };
  fakta: { tahunBerdiri: string; penduduk: string; keluarga: string; luasWilayah: string };
  sejarah: { teks: string; fotoUrl: string | null };
  visi: string;
  misi: string[];
  wilayah: {
    kecamatan: string | null;
    kabupaten: string | null;
    provinsi: string | null;
    dusun: string[];
    mapUrl: string | null;
  };
  potensi: { judul: string; ringkasan: string | null; lokasi: string | null }[];
  sarana: { nama: string; keterangan: string | null; lokasi: string | null }[];
  dataUmum: { penduduk: string; keluarga: string; dusun: string };
}

type ThemeProfilComponent = (props: ThemeProfilData) => ReactNode;

export interface ThemeBeritaItem {
  id: number;
  slug: string;
  judul: string;
  ringkasan: string | null;
  kategori: string | null;
  tanggal: string;
  gambarUrl: string | null;
  dibaca: number;
}

export interface ThemeBeritaKategori {
  nama: string;
  slug: string;
  jumlah: number;
}

export interface ThemeBeritaAgenda {
  id: number;
  judul: string;
  keterangan: string | null;
  tanggal: string;
  jam: string | null;
  lokasi: string | null;
}

/** Data halaman Berita Desa untuk renderer native paket. */
export interface ThemeBeritaData {
  villageName: string | null;
  location: string;
  /** Kata kunci pencarian aktif (sudah dibatasi route). */
  query: string;
  /** Slug kategori aktif; string kosong berarti semua kategori. */
  kategori: string;
  /** Jumlah berita pada filter aktif, bukan seluruh arsip. */
  total: number;
  halaman: number;
  jumlahHalaman: number;
  unggulan: ThemeBeritaItem | null;
  daftar: ThemeBeritaItem[];
  kategoriDaftar: ThemeBeritaKategori[];
  populer: ThemeBeritaItem[];
  agenda: ThemeBeritaAgenda[];
}

type ThemeBeritaComponent = (props: ThemeBeritaData) => ReactNode;

export interface ThemeBarisStatistik {
  label: string;
  total: number;
}

export interface ThemeDusunStatistik {
  label: string;
  total: number;
  lakiLaki: number;
  perempuan: number;
  keluarga: number;
}

export interface ThemeWilayahStatistik {
  nama: string;
  pathD: string | null;
}

/** Data halaman Statistik Desa untuk renderer native paket. */
export interface ThemeStatistikData {
  villageName: string | null;
  location: string;
  periode: string;
  penduduk: {
    total: number;
    lakiLaki: number;
    perempuan: number;
    keluarga: number;
    areaGis: number;
  };
  bantuan: { program: number; peserta: number };
  keuangan: {
    tahun: string;
    pendapatan: string;
    belanja: string;
    realisasiBelanja: string;
    tersedia: boolean;
  };
  kelompokUsia: ThemeBarisStatistik[];
  pendidikan: ThemeBarisStatistik[];
  pekerjaan: ThemeBarisStatistik[];
  perDusun: ThemeDusunStatistik[];
  wilayah: ThemeWilayahStatistik[];
  /** Aksi halaman (misalnya tombol cetak) yang tetap disediakan route. */
  aksiCetak?: ReactNode;
}

type ThemeStatistikComponent = (props: ThemeStatistikData) => ReactNode;

export interface ThemeAlbumGaleri {
  id: number;
  slug: string;
  nama: string;
  kategori: string | null;
  jumlahFoto: number;
  sampulUrl: string | null;
  tanggal: string | null;
}

export interface ThemeFotoGaleri {
  id: number;
  url: string | null;
  judul: string;
  albumSlug: string;
  albumNama: string;
}

export interface ThemeVideoGaleri {
  id: number;
  judul: string;
  url: string;
  keterangan: string | null;
  provider: string;
  tanggal: string | null;
}

/** Data halaman Galeri Desa untuk renderer native paket. */
export interface ThemeGaleriData {
  villageName: string | null;
  location: string;
  query: string;
  tipe: "semua" | "foto" | "album" | "video";
  kategori: string;
  heroCoverUrl: string | null;
  album: ThemeAlbumGaleri[];
  kategoriDaftar: { nama: string; jumlah: number }[];
  foto: ThemeFotoGaleri[];
  totalFoto: number;
  video: ThemeVideoGaleri[];
}

type ThemeGaleriComponent = (props: ThemeGaleriData) => ReactNode;

export interface ThemeFotoAlbumGaleri {
  id: number;
  url: string | null;
  judul: string | null;
  keterangan: string | null;
}

/** Data halaman detail album galeri untuk renderer native paket. */
export interface ThemeAlbumDetailData {
  villageName: string | null;
  location: string;
  album: {
    slug: string;
    nama: string;
    keterangan: string | null;
    kategori: string | null;
    sampulUrl: string | null;
    tanggal: string | null;
  };
  foto: ThemeFotoAlbumGaleri[];
}

type ThemeAlbumGaleriComponent = (props: ThemeAlbumDetailData) => ReactNode;

export interface ThemeJenisSurat {
  id: number;
  nama: string;
  kode: string;
  klasifikasi: string | null;
  masaBerlakuBulan: number;
  satuanMasaBerlaku: string | null;
  lampiran: string[];
}

/** Data halaman Layanan Surat untuk renderer native paket. */
export interface ThemeSuratData {
  villageName: string | null;
  location: string;
  jenisSurat: ThemeJenisSurat[];
  /** Formulir pengajuan interaktif tetap disediakan route sebagai slot. */
  formulir: ReactNode;
}

type ThemeSuratComponent = (props: ThemeSuratData) => ReactNode;

export interface ThemeDefinition {
  manifest: ThemeManifest;
  layout: (props: ThemeLayoutProps) => ReactNode;
  /** Hero khusus paket; bila tidak ada, halaman memakai hero bersama. */
  hero?: ThemeHeroComponent;
  /** Isi beranda khusus paket; bila tidak ada, dipakai slot halaman bersama. */
  beranda?: ThemeBerandaComponent;
  /** Footer khusus paket; bila tidak ada, dipakai footer bersama. */
  footer?: ThemeFooterComponent;
  /** Halaman Profil Desa khusus paket; bila tidak ada, dipakai halaman bersama. */
  profil?: ThemeProfilComponent;
  /** Halaman Berita Desa khusus paket; bila tidak ada, dipakai halaman bersama. */
  berita?: ThemeBeritaComponent;
  /** Halaman Statistik Desa khusus paket; bila tidak ada, dipakai halaman bersama. */
  statistik?: ThemeStatistikComponent;
  /** Halaman Galeri Desa khusus paket; bila tidak ada, dipakai halaman bersama. */
  galeri?: ThemeGaleriComponent;
  /** Halaman detail album galeri khusus paket; bila tidak ada, dipakai halaman bersama. */
  galeriAlbum?: ThemeAlbumGaleriComponent;
  /** Halaman Layanan Surat khusus paket; bila tidak ada, dipakai halaman bersama. */
  surat?: ThemeSuratComponent;
  /** Renderer per surface wajib; komponen bersama terdaftar sebagai shared. */
  pages: Record<SurfaceKey, ThemePageComponent>;
}

export function terdaftar(
  registry: Record<string, ThemeDefinition>,
  slug: string,
  version: string,
): boolean {
  return Boolean(registry[`${slug}@${version}`]);
}
