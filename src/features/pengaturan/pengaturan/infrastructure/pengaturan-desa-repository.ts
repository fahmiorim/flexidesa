import "server-only";

import { and, asc, eq } from "drizzle-orm";

import { db } from "@/db";
import { conflict, notFound } from "@/lib/errors";
import {
  layananPublik,
  pengaturanDesa,
  profilDesa,
  theme,
  villages,
  websiteTemplates,
} from "@/db/schema";
import { bacaProfilDesa } from "@/features/info-desa/identitas-desa/infrastructure/identitas-desa-repository";

import {
  type BackupDesa,
  type IntegrasiDesa,
  type KontakDesa,
  type LayananDesa,
} from "../domain/pengaturan-desa";
import { bacaNilaiPengaturan, simpanNilaiPengaturan } from "./pengaturan-nilai-repository";

const KUNCI = {
  kontak: "pengaturan.kontak",
  integrasi: "pengaturan.integrasi",
  favicon: "pengaturan.favicon",
  template: "pengaturan.template",
  sebutan: "pengaturan.sebutan",
} as const;

/** Nilai JSON satu kunci pengaturan desa; `null` bila tidak ada/rusak. */
export async function listLayananAdminDesa(villageId: number) {
  return db
    .select({
      id: layananPublik.id,
      nama: layananPublik.nama,
      kategori: layananPublik.kategori,
      deskripsi: layananPublik.deskripsi,
      persyaratan: layananPublik.persyaratan,
      estimasiHari: layananPublik.estimasiHari,
      biaya: layananPublik.biaya,
      metode: layananPublik.metode,
      aktif: layananPublik.aktif,
    })
    .from(layananPublik)
    .where(eq(layananPublik.villageId, villageId))
    .orderBy(asc(layananPublik.nama));
}

export async function listLayananDesa(villageId: number) {
  return db
    .select()
    .from(layananPublik)
    .where(eq(layananPublik.villageId, villageId))
    .orderBy(asc(layananPublik.nama));
}

export async function bacaKuotaMedia(villageId: number): Promise<number | null> {
  const [row] = await db
    .select({ kuotaMediaMb: villages.kuotaMediaMb })
    .from(villages)
    .where(eq(villages.id, villageId))
    .limit(1);
  return row?.kuotaMediaMb ?? null;
}

export async function listTemplateTerbit() {
  return db
    .select({
      id: websiteTemplates.id,
      slug: websiteTemplates.slug,
      nama: websiteTemplates.name,
      kategori: websiteTemplates.category,
      deskripsi: websiteTemplates.description,
      versi: websiteTemplates.version,
      tokens: websiteTemplates.tokens,
      tags: websiteTemplates.tags,
    })
    .from(websiteTemplates)
    .where(eq(websiteTemplates.status, "published"))
    .orderBy(asc(websiteTemplates.name));
}

export async function bacaTemplateTerbit(slug: string) {
  const [row] = await db
    .select()
    .from(websiteTemplates)
    .where(and(eq(websiteTemplates.slug, slug), eq(websiteTemplates.status, "published")))
    .limit(1);
  return row ?? null;
}

export async function bacaTemaAktif(villageId: number) {
  const [row] = await db
    .select({
      id: theme.id,
      slug: theme.slug,
      nama: theme.nama,
      versi: theme.versi,
      opsi: theme.opsi,
    })
    .from(theme)
    .where(and(eq(theme.villageId, villageId), eq(theme.aktif, true)))
    .limit(1);
  return row ?? null;
}

/** Preferensi tema tenant berdasarkan slug, termasuk tema yang sedang nonaktif. */
export async function bacaTemaDesa(villageId: number, slug: string) {
  const [row] = await db
    .select({
      id: theme.id,
      slug: theme.slug,
      nama: theme.nama,
      versi: theme.versi,
      opsi: theme.opsi,
    })
    .from(theme)
    .where(and(eq(theme.villageId, villageId), eq(theme.slug, slug)))
    .limit(1);
  return row ?? null;
}

function bacaObjek(raw: string | null): Record<string, unknown> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

/**
 * Aktifkan template terbit sebagai tema desa, pertahankan opsi tema sebelumnya.
 *
 * `templateOptions` (opsi paket tema) sudah dimigrasikan pemanggil ke
 * schema slug/versi baru; bila tidak dikirim, nilai tenant lama dipertahankan
 * agar penggantian tema tidak menghapus opsi yang masih berlaku.
 */
export async function terapkanTemaDesa(
  villageId: number,
  template: { slug: string; nama: string; versi: string; tokens: Record<string, unknown> },
  templateOptions: Record<string, unknown> | undefined,
  expectedActiveThemeId: number | null,
): Promise<void> {
  const options: Record<string, unknown> = {
    templateSlug: template.slug,
    templateTokens: template.tokens,
  };
  if (templateOptions) options.templateOptions = templateOptions;
  await db.transaction(async (tx) => {
    // Serialisasi pergantian tema untuk tenant ini, termasuk jalur pengaturan desa.
    await tx.select({ id: villages.id }).from(villages).where(eq(villages.id, villageId)).for("update");
    const [currentActive] = await tx
      .select({ id: theme.id, slug: theme.slug, opsi: theme.opsi })
      .from(theme)
      .where(and(eq(theme.villageId, villageId), eq(theme.aktif, true)))
      .limit(1);
    if ((currentActive?.id ?? null) !== expectedActiveThemeId) {
      throw conflict("Tema desa berubah sebelum template diterapkan. Muat ulang halaman lalu coba lagi.");
    }
    await tx.update(theme).set({ aktif: false }).where(eq(theme.villageId, villageId));
    const [same] = await tx
      .select({ id: theme.id, opsi: theme.opsi })
      .from(theme)
      .where(and(eq(theme.villageId, villageId), eq(theme.slug, template.slug)))
      .limit(1);
    if (same) {
      // Pulihkan konfigurasi yang memang tersimpan untuk tema tujuan.
      const previous = bacaObjek(same.opsi);
      const tersimpan =
        previous.templateOptions &&
        typeof previous.templateOptions === "object" &&
        !Array.isArray(previous.templateOptions)
          ? (previous.templateOptions as Record<string, unknown>)
          : {};
      const migrasi =
        options.templateOptions &&
        typeof options.templateOptions === "object" &&
        !Array.isArray(options.templateOptions)
          ? (options.templateOptions as Record<string, unknown>)
          : {};
      const optionsTarget = {
        ...options,
        // Opsi yang masuk sudah dimigrasikan dari preferensi tema tujuan
        // (atau tema aktif jika tujuan belum pernah dipakai).
        templateOptions: { ...tersimpan, ...migrasi },
      };
      await tx
        .update(theme)
        .set({
          nama: template.nama,
          versi: template.versi,
          aktif: true,
          opsi: JSON.stringify({ ...previous, ...optionsTarget }),
        })
        .where(and(eq(theme.villageId, villageId), eq(theme.id, same.id)));
    } else {
      const previous = bacaObjek(currentActive?.opsi ?? null);
      if (currentActive && currentActive.slug !== template.slug) {
        const branding =
          previous.branding && typeof previous.branding === "object" && !Array.isArray(previous.branding)
            ? { ...(previous.branding as Record<string, unknown>) }
            : null;
        if (branding) {
          delete branding.warnaUtama;
          previous.branding = branding;
        }
      }
      await tx.insert(theme).values({
        villageId,
        slug: template.slug,
        nama: template.nama,
        versi: template.versi,
        aktif: true,
        opsi: JSON.stringify({ ...previous, ...options }),
      });
    }
  });
  await simpanNilaiPengaturan(villageId, KUNCI.template, template.slug);
}

/**
 * Simpan opsi tema tenant (hasil validasi schema paket) pada row tema aktif.
 *
 * Nilai lain di `theme.opsi` (token, branding) dipertahankan; hanya subtree
 * `templateOptions` yang diganti agar perubahan opsi tidak menghapus token.
 */
export async function simpanOpsiTemaDesa(
  villageId: number,
  templateOptions: Record<string, unknown>,
  expectedThemeId: number,
): Promise<boolean> {
  return db.transaction(async (tx) => {
    // Sinkron dengan pergantian tema: jangan menyimpan opsi yang divalidasi
    // untuk tema lama ke baris tema baru setelah pergantian berlangsung.
    await tx.select({ id: villages.id }).from(villages).where(eq(villages.id, villageId)).for("update");
    const [aktif] = await tx
      .select({ id: theme.id, opsi: theme.opsi })
      .from(theme)
      .where(and(eq(theme.villageId, villageId), eq(theme.aktif, true)))
      .limit(1);
    if (!aktif || aktif.id !== expectedThemeId) return false;
    const opsi = { ...bacaObjek(aktif.opsi), templateOptions };
    const [hasil] = await tx
      .update(theme)
      .set({ opsi: JSON.stringify(opsi) })
      .where(and(eq(theme.id, aktif.id), eq(theme.villageId, villageId), eq(theme.aktif, true)));
    return Boolean(hasil.affectedRows);
  });
}

export async function simpanKontakDesa(villageId: number, d: KontakDesa): Promise<void> {
  await db
    .update(villages)
    .set({
      // Telepon dan WhatsApp adalah dua kanal terpisah; jangan saling menimpa.
      phone: d.telepon || null,
      operatorPhone: d.nomorOperator || null,
      contactName: d.kontakPemberitahuanNama || null,
      contactPhone: d.kontakPemberitahuanTelepon || null,
      contactPosition: d.kontakPemberitahuanJabatan || null,
      email: d.email || null,
      officeAddress: d.alamat || null,
      website: d.website || null,
    })
    .where(eq(villages.id, villageId));
  await db
    .insert(profilDesa)
    .values({ villageId, koordinat: d.koordinat || null })
    .onDuplicateKeyUpdate({ set: { koordinat: d.koordinat || null } });
  await simpanNilaiPengaturan(villageId, KUNCI.kontak, d);
}

export async function simpanIntegrasiDesa(villageId: number, d: IntegrasiDesa): Promise<void> {
  await simpanNilaiPengaturan(villageId, KUNCI.integrasi, d);
}

function nilaiLayanan(d: LayananDesa) {
  return {
    nama: d.nama,
    kategori: d.kategori,
    deskripsi: d.deskripsi || null,
    persyaratan: d.persyaratan || null,
    estimasiHari: d.estimasiHari,
    biaya: d.biaya,
    metode: d.metode,
    aktif: d.aktif,
  };
}

export async function createLayananDesa(
  villageId: number,
  d: LayananDesa,
): Promise<number | undefined> {
  const [created] = await db
    .insert(layananPublik)
    .values({ villageId, ...nilaiLayanan(d) })
    .$returningId();
  return created?.id;
}

export async function updateLayananDesa(
  villageId: number,
  id: number,
  d: LayananDesa,
): Promise<boolean> {
  const [result] = await db
    .update(layananPublik)
    .set(nilaiLayanan(d))
    .where(and(eq(layananPublik.id, id), eq(layananPublik.villageId, villageId)));
  return Boolean(result.affectedRows);
}

export async function nonaktifkanLayananDesa(villageId: number, id: number): Promise<boolean> {
  const [result] = await db
    .update(layananPublik)
    .set({ aktif: false })
    .where(and(eq(layananPublik.id, id), eq(layananPublik.villageId, villageId)));
  return Boolean(result.affectedRows);
}

export async function bacaDataBackupDesa(villageId: number) {
  const [desa, profil, layanan, temaAktif] = await Promise.all([
    db
      .select({
        nama: villages.name,
        kode: villages.code,
        kecamatan: villages.district,
        kabupaten: villages.regency,
        provinsi: villages.province,
        kodePos: villages.postalCode,
        alamat: villages.officeAddress,
        email: villages.email,
        telepon: villages.phone,
        website: villages.website,
        logo: villages.logo,
        kepalaDesa: villages.headName,
        nip: villages.headNip,
        kodeBps: villages.bpsCode,
        namaCamat: villages.camatName,
        nipCamat: villages.camatNip,
        nomorOperator: villages.operatorPhone,
        kontakPemberitahuanNama: villages.contactName,
        kontakPemberitahuanTelepon: villages.contactPhone,
        kontakPemberitahuanJabatan: villages.contactPosition,
        fotoKantor: villages.officePhoto,
      })
      .from(villages)
      .where(eq(villages.id, villageId))
      .limit(1),
    bacaProfilDesa(villageId),
    db
      .select({
        nama: layananPublik.nama,
        kategori: layananPublik.kategori,
        deskripsi: layananPublik.deskripsi,
        persyaratan: layananPublik.persyaratan,
        estimasiHari: layananPublik.estimasiHari,
        biaya: layananPublik.biaya,
        metode: layananPublik.metode,
        aktif: layananPublik.aktif,
      })
      .from(layananPublik)
      .where(eq(layananPublik.villageId, villageId)),
    db
      .select({ slug: theme.slug, nama: theme.nama, versi: theme.versi, opsi: theme.opsi })
      .from(theme)
      .where(and(eq(theme.villageId, villageId), eq(theme.aktif, true)))
      .limit(1),
  ]);
  const [kontak, integrasi, favicon, template] = await Promise.all([
    bacaNilaiPengaturan(villageId, KUNCI.kontak),
    bacaNilaiPengaturan(villageId, KUNCI.integrasi),
    bacaNilaiPengaturan(villageId, KUNCI.favicon),
    bacaNilaiPengaturan(villageId, KUNCI.template),
  ]);
  return {
    desa: desa[0] ?? null,
    profil,
    kontak,
    integrasi,
    favicon,
    template,
    layanan,
    tema: temaAktif[0] ?? null,
  };
}

/** Pulihkan konfigurasi desa dari backup tervalidasi (satu transaksi). */
export async function pulihkanDataBackupDesa(villageId: number, backup: BackupDesa): Promise<void> {
  await db.transaction(async (tx) => {
    // Restore dan pergantian tema memakai urutan lock yang sama agar restore
    // tidak berjalan bersamaan dengan perubahan konfigurasi tema tenant.
    const [desa] = await tx
      .select({ id: villages.id })
      .from(villages)
      .where(eq(villages.id, villageId))
      .for("update");
    if (!desa) throw notFound("Desa tidak ditemukan.");

    await tx
      .update(villages)
      .set({
        name: backup.desa.nama,
        code: backup.desa.kode,
        district: backup.desa.kecamatan,
        regency: backup.desa.kabupaten,
        province: backup.desa.provinsi,
        postalCode: backup.desa.kodePos,
        officeAddress: backup.desa.alamat,
        email: backup.desa.email,
        phone: backup.desa.telepon,
        website: backup.desa.website,
        logo: backup.desa.logo,
        bpsCode: backup.desa.kodeBps,
        camatName: backup.desa.namaCamat,
        camatNip: backup.desa.nipCamat,
        officePhoto: backup.desa.fotoKantor,
        operatorPhone: backup.desa.nomorOperator,
        contactName: backup.desa.kontakPemberitahuanNama,
        contactPhone: backup.desa.kontakPemberitahuanTelepon,
        contactPosition: backup.desa.kontakPemberitahuanJabatan,
        // Kepala desa mengikuti perangkat_desa, bukan isi backup identitas.
      })
      .where(eq(villages.id, villageId));
    const profile = backup.profil ?? {
      visi: null,
      misi: null,
      sejarah: null,
      sambutan: null,
      koordinat: null,
      luasWilayah: null,
      batasUtara: null,
      batasSelatan: null,
      batasTimur: null,
      batasBarat: null,
      ketinggian: null,
      suhuRataRata: null,
      curahHujan: null,
      topografi: null,
    };
    await tx
      .insert(profilDesa)
      .values({ villageId, ...profile })
      .onDuplicateKeyUpdate({ set: { ...profile } });
    await tx.update(theme).set({ aktif: false }).where(eq(theme.villageId, villageId));
    if (backup.tema) {
      const [sameTheme] = await tx
        .select({ id: theme.id })
        .from(theme)
        .where(and(eq(theme.villageId, villageId), eq(theme.slug, backup.tema.slug)))
        .limit(1);
      if (sameTheme)
        await tx
          .update(theme)
          .set({ ...backup.tema, aktif: true })
          .where(and(eq(theme.id, sameTheme.id), eq(theme.villageId, villageId)));
      else await tx.insert(theme).values({ villageId, ...backup.tema, aktif: true });
    }
    const existingServices = await tx
      .select({
        id: layananPublik.id,
        nama: layananPublik.nama,
        kategori: layananPublik.kategori,
      })
      .from(layananPublik)
      .where(eq(layananPublik.villageId, villageId));
    const restoredIds = new Set<number>();
    for (const item of backup.layanan) {
      const existing = existingServices.find(
        (row) =>
          !restoredIds.has(row.id) && row.nama === item.nama && row.kategori === item.kategori,
      );
      if (existing) {
        restoredIds.add(existing.id);
        await tx
          .update(layananPublik)
          .set({ ...item })
          .where(and(eq(layananPublik.id, existing.id), eq(layananPublik.villageId, villageId)));
      } else {
        const [created] = await tx
          .insert(layananPublik)
          .values({ villageId, ...item })
          .$returningId();
        if (created) restoredIds.add(created.id);
      }
    }
    for (const row of existingServices) {
      if (!restoredIds.has(row.id))
        await tx
          .update(layananPublik)
          .set({ aktif: false })
          .where(and(eq(layananPublik.id, row.id), eq(layananPublik.villageId, villageId)));
    }
    for (const [key, value] of [
      [KUNCI.kontak, backup.kontak],
      [KUNCI.integrasi, backup.integrasi],
      [KUNCI.favicon, backup.favicon],
      [KUNCI.template, backup.template],
    ] as const) {
      if (value !== undefined) {
        await tx
          .insert(pengaturanDesa)
          .values({ villageId, kunci: key, nilai: JSON.stringify(value) })
          .onDuplicateKeyUpdate({ set: { nilai: JSON.stringify(value) } });
      }
    }
  });
}
