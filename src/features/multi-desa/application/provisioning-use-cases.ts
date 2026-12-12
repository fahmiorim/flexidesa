import "server-only";

import { desaBaruSchema } from "@/features/multi-desa/domain/desa-baru";
import {
  cariDesaSuperAdmin,
  listDesaSuperAdmin,
  provisionDesa,
  type DesaSuperAdminRow,
  type HalamanDesaSuperAdmin,
} from "@/features/multi-desa/infrastructure/provisioning-repository";
import { recordAuditEvent } from "@/features/pengaturan/audit/application/audit-use-cases";
import { AUDIT_EVENTS } from "@/features/pengaturan/audit/domain/audit";
import { getRoleById } from "@/features/pengaturan/rbac/application/kontrak";
import { PLATFORM_ROLE_SLUG } from "@/features/pengaturan/rbac/domain/role";
import { requireUser, type CurrentUser } from "@/lib/dal";
import { forbidden } from "@/lib/errors";

/** Role pengelola platform. */
const ROLE_PLATFORM = PLATFORM_ROLE_SLUG;

/**
 * Apakah pengguna berhak mengelola desa.
 *
 * Hak ini milik pengelola platform, bukan pengelola desa. Role `administrator`
 * sengaja tidak diterima walau `permissions.isSuperadmin` bernilai true, dan
 * akun yang terikat desa selalu ditolak — termasuk bila role `super-admin`
 * yang di-seed per desa diberikan kepadanya. Pengelola platform dikenali dari
 * `villageId === null`; role `super-admin` tidak punya izin modul desa,
 * sehingga slug-nya diperiksa langsung.
 */
export async function isSuperAdminUser(user: CurrentUser): Promise<boolean> {
  if (user.villageId !== null) return false;
  if (user.roleId === null) return false;

  const role = await getRoleById(user.roleId, user.villageId);
  return role?.slug === ROLE_PLATFORM;
}

/** Gerbang Server Action/Route Handler pengelolaan desa. */
export async function requireSuperAdmin(): Promise<CurrentUser> {
  const user = await requireUser();
  if (!(await isSuperAdminUser(user))) {
    throw forbidden("Hanya super admin yang boleh mengelola desa.");
  }
  return user;
}

/** Daftar desa untuk dashboard super admin. */
export async function daftarDesaSuperAdmin(): Promise<DesaSuperAdminRow[]> {
  await requireSuperAdmin();
  return listDesaSuperAdmin();
}

/** Batas panjang kata kunci pencarian desa. */
const PANJANG_MAKS_CARI = 120;

/**
 * Daftar desa berhalaman untuk konsol platform.
 *
 * Kata kunci dan nomor halaman berasal dari query string. Keduanya
dinormalisasi di sini, tidak dipercaya apa adanya.
 */
export async function ambilDesaSuperAdmin(input: {
  page?: unknown;
  search?: unknown;
}): Promise<HalamanDesaSuperAdmin> {
  await requireSuperAdmin();

  const angkaHalaman = Number.parseInt(String(input.page ?? "1"), 10);
  const page = Number.isFinite(angkaHalaman) && angkaHalaman > 0 ? angkaHalaman : 1;
  const search =
    typeof input.search === "string" ? input.search.trim().slice(0, PANJANG_MAKS_CARI) : "";

  return cariDesaSuperAdmin({ page, pageSize: 20, search: search || undefined });
}

/**
 * Buat desa baru dari data form.
 *
 * Validasi Zod di sini (bukan hanya di komponen) karena Server Action dapat
 * dipanggil langsung tanpa melewati UI.
 */
export async function buatDesaBaru(input: unknown): Promise<{ id: number; slug: string }> {
  const user = await requireSuperAdmin();
  const parsed = desaBaruSchema.parse(input);
  const hasil = await provisionDesa(parsed);

  // Aksi sensitif platform wajib tercatat: pembuatan tenant mengubah data
  // lintas desa dan menjadi dasar audit ketika ada sengketa kepemilikan.
  // Versi paket awal ikut dicatat karena penetapan langganan menentukan modul
  // yang dapat diakses tenant sejak hari pertama.
  await recordAuditEvent({
    villageId: hasil.id,
    actorId: user.id,
    event: AUDIT_EVENTS.desaCreate,
    resource: "villages",
    resourceId: String(hasil.id),
    details: {
      nama: parsed.name,
      code: parsed.code,
      domain: parsed.domain,
      planSlug: hasil.planSlug,
      planVersion: hasil.planVersion,
    },
  });

  return { id: hasil.id, slug: hasil.slug };
}
