import { z } from "zod";

import {
  KUOTA_MEDIA_MAX_MB,
  KUOTA_MEDIA_MIN_MB,
  normalisasiDomain,
  POLA_DOMAIN,
} from "./desa-baru";

/**
 * Validasi pengelolaan desa oleh super admin.
 *
 * Aturan diletakkan di domain agar berlaku sama dari Server Action, halaman,
 * maupun pemanggil lain — pola yang sama dengan `desaBaruSchema`.
 */

/** Domain alias desa: dinormalisasi lalu wajib berupa hostname. */
export const domainDesaSchema = z.object({
  domain: z
    .string()
    .trim()
    .min(1, "Domain wajib diisi.")
    .max(255, "Domain maksimal 255 karakter.")
    .transform(normalisasiDomain)
    .refine(
      (domain): domain is string => domain !== null && POLA_DOMAIN.test(domain),
      "Format domain tidak valid (contoh: desa-sukamaju.id).",
    ),
});

/** Kuota media desa; kosong berarti tanpa batas (`null`). */
export const kuotaMediaSchema = z.object({
  kuotaMediaMb: z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? null : value),
    z.coerce
      .number()
      .int("Kuota media harus bilangan bulat.")
      .min(KUOTA_MEDIA_MIN_MB, `Kuota media minimal ${KUOTA_MEDIA_MIN_MB} MB.`)
      .max(KUOTA_MEDIA_MAX_MB, `Kuota media maksimal ${KUOTA_MEDIA_MAX_MB} MB.`)
      .nullable(),
  ),
});

/** Status operasional desa. */
export const statusDesaSchema = z.object({
  active: z
    .union([z.boolean(), z.string()])
    .transform((value) => value === true || value === "true" || value === "1" || value === "on"),
});

/** Teks opsional profil desa: kosong berarti dikosongkan (`null`). */
const teksProfilOpsional = (label: string) =>
  z.preprocess(
    (value) => {
      if (value === null || value === undefined) return null;
      const teks = String(value).trim();
      return teks === "" ? null : teks;
    },
    z.string().max(100, `${label} maksimal 100 karakter.`).nullable(),
  );

/**
 * Profil desa yang boleh diubah super admin.
 *
 * Hanya nama, kecamatan, dan kabupaten. Slug, kode desa, dan domain sengaja
 * tidak ada di sini: slug dipakai konfirmasi purge, domain dikelola di menu
 * Domain.
 */
export const profilDesaSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama desa minimal 3 karakter.")
    .max(100, "Nama desa maksimal 100 karakter."),
  district: teksProfilOpsional("Kecamatan"),
  regency: teksProfilOpsional("Kabupaten"),
});
