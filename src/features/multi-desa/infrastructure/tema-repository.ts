import "server-only";

import { and, asc, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { theme, villages } from "@/db/schema";
import { conflict } from "@/lib/errors";

/** Desa beserta tema aktifnya, untuk pemilihan tema di konsol platform. */
export interface DesaTemaRow {
  id: number;
  namaDesa: string | null;
  temaSlug: string | null;
  temaNama: string | null;
}

export async function listDesaTema(): Promise<DesaTemaRow[]> {
  return db
    .select({
      id: villages.id,
      namaDesa: villages.name,
      temaSlug: sql<string | null>`(
        SELECT t.slug FROM theme t
        WHERE t.village_id = villages.id AND t.aktif = 1
        ORDER BY t.id DESC LIMIT 1
      )`,
      temaNama: sql<string | null>`(
        SELECT t.nama FROM theme t
        WHERE t.village_id = villages.id AND t.aktif = 1
        ORDER BY t.id DESC LIMIT 1
      )`,
    })
    .from(villages)
    .orderBy(asc(villages.name));
}

/** Jumlah desa yang memakai tiap slug tema. */
export async function hitungPemakaiTema(): Promise<Record<string, number>> {
  const rows = await db
    .select({ slug: theme.slug, jumlah: sql<number>`COUNT(*)` })
    .from(theme)
    .where(eq(theme.aktif, true))
    .groupBy(theme.slug);

  return Object.fromEntries(rows.map((row) => [row.slug, Number(row.jumlah)]));
}

/**
 * Pasang satu tema sebagai tema aktif desa.
 *
 * Desa hanya menyimpan slug tema. Baris lama dinonaktifkan, bukan dihapus,
 * sehingga pemasangan ulang tema yang sama memakai baris yang sudah ada.
 */
export async function terapkanTemaKeDesa(
  villageId: number,
  tema: { slug: string; nama: string },
): Promise<void> {
  await db.transaction(async (tx) => {
    // Kunci baris desa agar dua permintaan bersamaan tidak meninggalkan dua
    // baris tema aktif untuk tenant yang sama.
    const [desa] = await tx
      .select({ id: villages.id })
      .from(villages)
      .where(eq(villages.id, villageId))
      .for("update");
    if (!desa) throw conflict("Desa tidak ditemukan.");

    await tx.update(theme).set({ aktif: false }).where(eq(theme.villageId, villageId));
    const [sama] = await tx
      .select({ id: theme.id })
      .from(theme)
      .where(and(eq(theme.villageId, villageId), eq(theme.slug, tema.slug)))
      .limit(1);

    if (sama) {
      await tx.update(theme).set({ nama: tema.nama, aktif: true }).where(eq(theme.id, sama.id));
      return;
    }

    await tx.insert(theme).values({
      villageId,
      slug: tema.slug,
      nama: tema.nama,
      aktif: true,
    });
  });
}
