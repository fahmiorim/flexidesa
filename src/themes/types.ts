import type { ReactNode } from "react";
import { z } from "zod";

/**
 * Kontrak paket tema situs publik (dikompilasi saat build).
 *
 * Setiap tema di `src/themes/<slug>/<version>/` membawa `manifest.json`,
 * `config.json`, dan `layout.tsx`. Registry (`registry.ts`) adalah satu-satunya
 * pintu masuk dari slug/versi di database — tidak pernah membentuk import path
 * dari input pengguna. Komponen tema menerima data sebagai props dan tidak
 * mengakses database; tenant tetap ditentukan di server sebelum render.
 */

/** Keluarga halaman publik yang wajib disediakan setiap tema terbit. */
export const SURFACE_WAJIB = ["beranda", "profil", "konten", "data", "media", "layanan"] as const;

export type SurfaceKey = (typeof SURFACE_WAJIB)[number];

export const JENIS_OPSI_TEMA = [
  "color-picker",
  "select",
  "input-number",
  "input-text",
  "unggah",
] as const;

type JenisOpsi = (typeof JENIS_OPSI_TEMA)[number];

interface ThemeOptionAttributes {
  min?: number;
  max?: number;
  step?: number;
  class?: string;
  accept?: string;
}

export interface ThemeOptionDefinition {
  key: string;
  label: string;
  description: string;
  type: JenisOpsi;
  default: unknown;
  group: string;
  readonly?: boolean;
  options?: Record<string, string>;
  attributes?: ThemeOptionAttributes;
}

export interface ThemeManifest {
  slug: string;
  version: string;
  kompatibilitas: string;
  surfaces: SurfaceKey[];
  preview?: string;
}

export interface ThemeLayoutProps {
  villageId: number;
  villageName: string | null;
  location: string;
  activePath?: string;
  /** Nilai opsi tervalidasi dari `theme.opsi.templateOptions`. */
  opsi: Record<string, unknown>;
  /** Widget paket (jam, statistik, foto fallback) agar layout tidak hardcode. */
  widgets: ThemeWidgets;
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
  opsi: Record<string, unknown>;
  widgets: ThemeWidgets;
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
 * `ringkasanLayananSurat`, bukan dari opsi tema. `jenisSurat` berisi nama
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
  widget?: ReactNode;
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

export interface ThemeWidgetProps {
  villageId: number;
  villageName: string | null;
  opsi: Record<string, unknown>;
}

export interface ThemeWidgets {
  jam: (props: ThemeWidgetProps) => ReactNode;
  statistik: (props: ThemeWidgetProps) => ReactNode;
  fotoFallback: (props: ThemeWidgetProps & { fotoUrl: string | null }) => ReactNode;
}

export interface ThemeDefinition {
  manifest: ThemeManifest;
  opsi: ThemeOptionDefinition[];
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
  widgets: ThemeWidgets;
  defaultOpsi: () => Record<string, unknown>;
}

const opsiTypeSchema = z.enum(JENIS_OPSI_TEMA);

export const opsiDefinisiSchema = z.object({
  key: z.string().trim().min(1, "key opsi kosong."),
  label: z.string().trim().min(1, "label opsi kosong."),
  description: z.string().default(""),
  type: opsiTypeSchema,
  default: z.unknown(),
  group: z.string().default("Umum"),
  readonly: z.boolean().optional(),
  options: z
    .record(z.string(), z.string())
    .nullable()
    .optional()
    .transform((value) => value ?? undefined),
  attributes: z
    .object({
      min: z.number().finite().optional(),
      max: z.number().finite().optional(),
      step: z.number().finite().positive().optional(),
      class: z.string().optional(),
      accept: z.string().optional(),
    })
    .nullable()
    .optional()
    .transform((value) => value ?? undefined),
});

/**
 * Parse konfigurasi secara fail-fast. Config yang rusak tidak boleh diam-diam
 * dibuang sebagian karena tenant dapat kehilangan opsi tanpa diketahui.
 */
export function parseConfigOpsi(value: unknown): ThemeOptionDefinition[] {
  const parsed = z.array(opsiDefinisiSchema).safeParse(value);
  if (!parsed.success) {
    const detail = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "config"}: ${issue.message}`)
      .join("; ");
    throw new Error(`config.json tema tidak valid: ${detail}`);
  }

  const keys = new Set<string>();
  for (const [index, option] of parsed.data.entries()) {
    if (keys.has(option.key)) {
      throw new Error(
        `config.json tema memiliki key opsi duplikat "${option.key}" pada indeks ${index}.`,
      );
    }
    keys.add(option.key);

    if (option.type === "select") {
      const options = option.options ?? {};
      if (!Object.hasOwn(options, String(option.default))) {
        throw new Error(`Default opsi select "${option.key}" tidak tersedia pada daftar options.`);
      }
    }

    if (option.type === "input-number") {
      const { min, max } = option.attributes ?? {};
      const defaultValue = Number(option.default);
      if (!Number.isFinite(defaultValue) || (min !== undefined && max !== undefined && min > max)) {
        throw new Error(`Rentang atau default opsi angka "${option.key}" tidak valid.`);
      }
      if ((min !== undefined && defaultValue < min) || (max !== undefined && defaultValue > max)) {
        throw new Error(`Default opsi angka "${option.key}" berada di luar rentang.`);
      }
    }

    if (option.type === "color-picker" && !/^#[0-9a-fA-F]{6}$/.test(String(option.default))) {
      throw new Error(`Default opsi warna "${option.key}" harus berupa HEX 6 digit.`);
    }
  }

  return parsed.data;
}

const warnaSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/);

function validasiNilai(item: ThemeOptionDefinition, value: unknown): unknown {
  let parsed: unknown = value;
  if (parsed === null || parsed === undefined) parsed = item.default;
  switch (item.type) {
    case "color-picker": {
      const text = String(parsed ?? "").trim();
      return warnaSchema.safeParse(text).success ? text : String(item.default);
    }
    case "select": {
      const text = String(parsed ?? "").trim();
      return item.options && Object.hasOwn(item.options, text) ? text : String(item.default);
    }
    case "input-number": {
      const num = Number(parsed);
      if (!Number.isFinite(num)) return item.default;
      const { min, max } = item.attributes ?? {};
      const clamped = Math.min(
        max ?? Number.MAX_SAFE_INTEGER,
        Math.max(min ?? Number.MIN_SAFE_INTEGER, num),
      );
      return clamped;
    }
    default:
      return typeof parsed === "string" ? parsed : item.default;
  }
}

export function validasiOpsiTenant(
  definisi: ThemeOptionDefinition[],
  nilai: Record<string, unknown> | null | undefined,
): Record<string, unknown> {
  const fallback = Object.fromEntries(definisi.map((d) => [d.key, d.default]));
  if (!nilai || typeof nilai !== "object" || Array.isArray(nilai)) return fallback;
  const out: Record<string, unknown> = {};
  for (const d of definisi) {
    out[d.key] = d.key in nilai ? validasiNilai(d, nilai[d.key]) : d.default;
  }
  return out;
}

export function migrasiOpsiVersi(
  lama: Record<string, unknown> | null | undefined,
  definisiBaru: ThemeOptionDefinition[],
  petaKeyLama: Record<string, string> = {},
): { opsi: Record<string, unknown>; peringatan: string[] } {
  const peringatan: string[] = [];
  const dipetakan: Record<string, unknown> = {};
  const nilai = lama ?? {};
  for (const [key, value] of Object.entries(nilai)) {
    const target = petaKeyLama[key] ?? key;
    if (definisiBaru.some((d) => d.key === target)) dipetakan[target] = value;
    else peringatan.push(`Opsi '${key}' tidak ada pada schema baru dan dihapus.`);
  }
  return { opsi: validasiOpsiTenant(definisiBaru, dipetakan), peringatan };
}

export function opsiAngka(opsi: Record<string, unknown>, key: string, fallback: number): number {
  const n = Number(opsi[key]);
  return Number.isFinite(n) && n > 0 ? Math.min(50, Math.max(1, Math.floor(n))) : fallback;
}

export function warnaDasarDari(opsi: Record<string, unknown>): string | null {
  const v = String(opsi.warna_dasar ?? "").trim();
  return /^#[0-9a-fA-F]{6}$/.test(v) ? v : null;
}

export function opsiYa(opsi: Record<string, unknown>, key: string, defaultYa = true): boolean {
  if (!(key in opsi)) return defaultYa;
  return String(opsi[key]) === "1";
}

export function fotoFallbackUrl(opsi: Record<string, unknown>, villageId: number): string | null {
  const raw = opsi.foto_tidak_tersedia;
  if (typeof raw !== "string" || !raw.trim()) return null;
  const path = raw.trim().replace(/^\/+/, "");
  if (path.includes("..") || path.includes("://") || path.includes("\\")) return null;
  const parts = path.split("/").filter(Boolean);
  const safe = parts[0] === String(villageId) ? parts : [String(villageId), ...parts];
  return "/api/publik/media/" + safe.map(encodeURIComponent).join("/");
}

export function terdaftar(
  registry: Record<string, ThemeDefinition>,
  slug: string,
  version: string,
): boolean {
  return Boolean(registry[`${slug}@${version}`]);
}
