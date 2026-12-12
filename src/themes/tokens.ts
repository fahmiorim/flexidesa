import { z } from "zod";

/**
 * Token tampilan bawaan satu paket tema.
 *
 * Token berasal dari `manifest.json` paket (`katalog.tokens`). Tidak ada
 * penyuntingan token dari UI: warna, font, dan susunan halaman sepenuhnya milik
 * paket tema, sehingga semua desa yang memakai tema yang sama tampil konsisten.
 */

const warnaSchema = z
  .string()
  .trim()
  .regex(/^#[0-9a-fA-F]{6}$/, "Warna harus berupa kode heksadesimal 6 digit.");

const teksPendekSchema = z.string().trim().max(120).default("");
const teksPanjangSchema = z.string().trim().max(400).default("");

export const VARIAN_LAYOUT = ["klasik", "modern", "ringkas"] as const;
export type VarianLayout = (typeof VARIAN_LAYOUT)[number];

export const skemaTokenTema = z.object({
  primary: warnaSchema,
  secondary: warnaSchema,
  accent: warnaSchema,
  background: warnaSchema,
  surface: warnaSchema,
  text: warnaSchema,
  fontHeading: z.enum(["sans", "serif"]),
  radius: z.enum(["kecil", "sedang", "besar"]),
  style: z.enum(["terang", "gelap"]),
  layout: z.enum(VARIAN_LAYOUT).default("klasik"),
  judulHero: teksPendekSchema,
  subHero: teksPanjangSchema,
  taglineFooter: teksPanjangSchema,
});

export type TokenTema = z.infer<typeof skemaTokenTema>;

/** Token cadangan bila manifest paket tidak lengkap/rusak. */
export const TOKEN_TEMA_BAWAAN: TokenTema = {
  primary: "#2563eb",
  secondary: "#1e40af",
  accent: "#f59e0b",
  background: "#f8fafc",
  surface: "#ffffff",
  text: "#0f172a",
  fontHeading: "sans",
  radius: "sedang",
  style: "terang",
  layout: "klasik",
  judulHero: "",
  subHero: "",
  taglineFooter: "",
};

/** Baca token manifest; nilai tak dikenal jatuh ke token bawaan. */
export function bacaTokenTema(nilai: unknown): TokenTema {
  const hasil = skemaTokenTema.safeParse(nilai);
  return hasil.success ? hasil.data : { ...TOKEN_TEMA_BAWAAN };
}
