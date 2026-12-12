import "server-only";

import { z } from "zod";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  hitungPemakaiTema,
  listDesaTema,
  terapkanTemaKeDesa as terapkanTemaKeDesaRepo,
} from "@/features/multi-desa/infrastructure/tema-repository";
import { recordAuditEvent } from "@/features/pengaturan/audit/application/audit-use-cases";
import { AUDIT_EVENTS } from "@/features/pengaturan/audit/domain/audit";
import { notFound } from "@/lib/errors";
import { daftarTemaTersedia, namaTema, resolveTema, type TemaTersedia } from "@/themes/registry";

/**
 * Pemilihan tema situs desa.
 *
 * Tema yang tersedia adalah paket kode yang sudah ada di folder `src/themes/`.
 * Tidak ada katalog, versi, warna, atau status terbit: Super Admin hanya
 * memilih tema dan langsung memasangnya ke satu desa.
 */

export interface TemaPlatform extends TemaTersedia {
  jumlahDesa: number;
}

/** Desa beserta tema aktifnya, untuk pemilihan tema di konsol platform. */
export interface DesaTemaRow {
  id: number;
  namaDesa: string | null;
  temaSlug: string | null;
  temaNama: string | null;
}

export async function daftarTemaPlatform(): Promise<TemaPlatform[]> {
  await requireSuperAdmin();
  const pemakai = await hitungPemakaiTema();
  return daftarTemaTersedia().map((tema) => ({
    ...tema,
    jumlahDesa: pemakai[tema.slug] ?? 0,
  }));
}

export async function daftarDesaUntukTema(): Promise<DesaTemaRow[]> {
  await requireSuperAdmin();
  return listDesaTema();
}

const terapkanTemaSchema = z.object({
  villageId: z.coerce.number().int().positive(),
  slug: z.string().trim().min(1).max(50),
});

/** Pasang tema ke satu desa. Hanya slug yang ada di registry yang diterima. */
export async function terapkanTemaDesa(input: unknown): Promise<{ villageId: number }> {
  const user = await requireSuperAdmin();
  const parsed = terapkanTemaSchema.parse(input);
  const paket = resolveTema(parsed.slug);
  if (!paket) throw notFound("Tema tidak ditemukan di folder tema aplikasi.");

  const desa = await listDesaTema();
  if (!desa.some((item) => item.id === parsed.villageId)) {
    throw notFound("Desa tidak ditemukan.");
  }

  await terapkanTemaKeDesaRepo(parsed.villageId, {
    slug: parsed.slug,
    nama: namaTema(parsed.slug) ?? parsed.slug,
  });

  await recordAuditEvent({
    villageId: parsed.villageId,
    actorId: user.id,
    event: AUDIT_EVENTS.temaTerapkan,
    resource: "theme",
    resourceId: String(parsed.villageId),
    details: { slug: parsed.slug },
  });

  return { villageId: parsed.villageId };
}
