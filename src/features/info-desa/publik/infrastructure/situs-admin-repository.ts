import "server-only";

/**
 * Query statistik kunjungan dan tema situs (admin).
 *
 * Seluruh fungsi wajib menerima `villageId` dari sesi sehingga tidak ada
 * data yang bocor antar-desa.
 */

import { and, eq, gte, sum } from "drizzle-orm";

import { db } from "@/db";
import { pengunjungLog, theme, websiteTemplates, websiteTemplateVersions } from "@/db/schema";

export async function totalKunjungan(villageId: number) {
  const [row] = await db
    .select({ total: sum(pengunjungLog.jumlah) })
    .from(pengunjungLog)
    .where(eq(pengunjungLog.villageId, villageId));
  return Number(row?.total ?? 0);
}

export async function totalKunjunganSejak(villageId: number, sejak: string) {
  const [row] = await db
    .select({ total: sum(pengunjungLog.jumlah) })
    .from(pengunjungLog)
    .where(and(eq(pengunjungLog.villageId, villageId), gte(pengunjungLog.tanggal, sejak)));
  return Number(row?.total ?? 0);
}

export async function barisKunjunganSejak(villageId: number, sejak: string) {
  return db
    .select({ tanggal: pengunjungLog.tanggal, jumlah: pengunjungLog.jumlah })
    .from(pengunjungLog)
    .where(and(eq(pengunjungLog.villageId, villageId), gte(pengunjungLog.tanggal, sejak)));
}

/** Tema aktif tenant; `undefined` bila belum ada tema yang diaktifkan. */
export async function ambilTemaAktif(villageId: number) {
  const [row] = await db
    .select({ slug: theme.slug, nama: theme.nama, versi: theme.versi, aktif: theme.aktif })
    .from(theme)
    .where(and(eq(theme.villageId, villageId), eq(theme.aktif, true)))
    .limit(1);
  return row;
}

/**
 * Tema aktif tenant beserta token tampilannya dari katalog platform.
 *
 * Desa hanya memilih tema; warna/font berasal dari snapshot token versi tema
 * yang dipakai tenant (`website_template_versions`), jatuh ke token katalog
 * terkini bila snapshot versi itu tidak ada. Tidak ada override per desa.
 */
export async function ambilTemaAktifDenganToken(villageId: number) {
  const [row] = await db
    .select({
      id: theme.id,
      slug: theme.slug,
      nama: theme.nama,
      versi: theme.versi,
      tokenVersi: websiteTemplateVersions.tokens,
      tokenKatalog: websiteTemplates.tokens,
    })
    .from(theme)
    .leftJoin(websiteTemplates, eq(websiteTemplates.slug, theme.slug))
    .leftJoin(
      websiteTemplateVersions,
      and(
        eq(websiteTemplateVersions.templateId, websiteTemplates.id),
        eq(websiteTemplateVersions.version, theme.versi),
      ),
    )
    .where(and(eq(theme.villageId, villageId), eq(theme.aktif, true)))
    .limit(1);
  if (!row) return undefined;
  return {
    id: row.id,
    slug: row.slug,
    nama: row.nama,
    versi: row.versi,
    tokens: row.tokenVersi ?? row.tokenKatalog ?? null,
  };
}

/* ------------------------------------------------------- halaman statis */
