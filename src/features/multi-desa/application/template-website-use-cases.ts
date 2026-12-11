import "server-only";

import { z } from "zod";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  bandingkanVersi,
  distribusiTemplateSchema,
  websiteTemplateInputSchema,
  websiteTemplateStatusSchema,
  websiteTemplateUpdateSchema,
  type StatusTemplate,
} from "@/features/multi-desa/domain/template-website";
import {
  buatTemplateWebsite,
  distribusikanVersiTemplate,
  getTemplateWebsite,
  listDesaUntukTemplate,
  listPenggunaanTemplateWebsite,
  listTemplateWebsite,
  listVersiTemplateWebsite,
  setStatusTemplateWebsite,
  slugTemplateDipakai,
  temaAktifTenant,
  terapkanTemplateKeDesaRepo,
  ubahTemplateWebsite,
  type DesaUntukTemplateRow,
  type PenggunaanTemplateWebsiteRow,
  type TemplateWebsiteRow,
  type VersiTemplateWebsiteRow,
} from "@/features/multi-desa/infrastructure/template-website-repository";
import { recordAuditEvent } from "@/features/pengaturan/audit/application/audit-use-cases";
import { AUDIT_EVENTS } from "@/features/pengaturan/audit/domain/audit";
import { conflict, notFound } from "@/lib/errors";
import { daftarPaketTersedia, resolveTema, slugTerdaftar } from "@/themes/registry";

/**
 * Katalog tema website platform.
 *
 * Semua fungsi memanggil `requireSuperAdmin` sebelum membaca atau menulis.
 * Katalog ini tidak mengunggah kode: template hanya menyimpan metadata dan token
 * tampilan tervalidasi. Distribusi versi dibatasi pada tenant yang benar-benar
 * memakai slug template tersebut.
 */

interface DetailTemplateWebsite {
  template: TemplateWebsiteRow;
  versi: VersiTemplateWebsiteRow[];
  penggunaan: PenggunaanTemplateWebsiteRow[];
}

export async function daftarTemplateWebsite(): Promise<TemplateWebsiteRow[]> {
  await requireSuperAdmin();
  return listTemplateWebsite();
}

export async function ambilTemplateWebsite(id: number): Promise<DetailTemplateWebsite | null> {
  await requireSuperAdmin();
  if (!Number.isSafeInteger(id) || id <= 0) return null;

  const template = await getTemplateWebsite(id);
  if (!template) return null;

  const [versi, penggunaan] = await Promise.all([
    listVersiTemplateWebsite(template.id),
    listPenggunaanTemplateWebsite(template),
  ]);

  return { template, versi, penggunaan };
}

export async function buatTemplateWebsiteBaru(input: unknown): Promise<{ id: number }> {
  const user = await requireSuperAdmin();
  const parsed = websiteTemplateInputSchema.parse(input);

  // Katalog hanya menerbitkan paket yang sudah ada di registry statis:
  // slug bebas tanpa paket kode ditolak agar tidak ada tema tak duplikasi.
  if (!slugTerdaftar().has(parsed.slug) || !resolveTema(parsed.slug, parsed.version)) {
    throw conflict(
      "Template hanya dapat dibuat untuk pasangan slug/versi yang sudah dikodekan (ada di registry statis).",
    );
  }

  if (await slugTemplateDipakai(parsed.slug)) {
    throw conflict("Slug template sudah digunakan.");
  }

  const hasil = await buatTemplateWebsite({
    ...parsed,
    createdBy: user.id,
  });

  await recordAuditEvent({
    villageId: null,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateCreate,
    resource: "website_templates",
    resourceId: String(hasil.id),
    details: { slug: parsed.slug, version: parsed.version },
  });

  return hasil;
}

/** Paket berkode yang slug-nya belum ada di katalog `website_templates`. */
export interface PaketSiapKatalog {
  paket: string;
  slug: string;
  version: string;
  nama: string;
  deskripsi: string;
  preview: string | null;
  /** false bila manifest tidak membawa isian katalog; tambahkan lewat form manual. */
  lengkap: boolean;
}

export async function daftarPaketSiapKatalog(): Promise<PaketSiapKatalog[]> {
  await requireSuperAdmin();
  const katalog = await listTemplateWebsite();
  const slugKatalog = new Set(katalog.map((item) => item.slug));
  return daftarPaketTersedia()
    .filter((item) => !slugKatalog.has(item.slug))
    .map((item) => ({
      paket: `${item.slug}@${item.version}`,
      slug: item.slug,
      version: item.version,
      nama: item.katalog?.nama ?? item.slug,
      deskripsi: item.katalog?.deskripsi ?? "",
      preview: item.preview,
      lengkap: websiteTemplateInputSchema.safeParse(isianDariManifest(item)).success,
    }));
}

function isianDariManifest(item: ReturnType<typeof daftarPaketTersedia>[number]) {
  return {
    name: item.katalog?.nama,
    slug: item.slug,
    category: item.katalog?.kategori,
    description: item.katalog?.deskripsi,
    version: item.version,
    tags: item.katalog?.tags ?? [],
    tokens: item.katalog?.tokens,
  };
}

const tambahPaketSchema = z.object({
  paket: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+@\d+\.\d+\.\d+$/, "Paket tema tidak valid."),
  terbitkan: z.boolean().default(false),
});

/**
 * Tambahkan paket berkode ke katalog dari isian katalog di manifest-nya,
 * opsional langsung diterbitkan. Menggantikan skrip `tambah-template-*.mjs`
 * di server: slug/versi tetap harus ada di registry statis, dan isian
 * divalidasi schema katalog yang sama dengan form manual.
 */
export async function tambahkanPaketKeKatalog(
  input: unknown,
): Promise<{ id: number; status: StatusTemplate }> {
  const user = await requireSuperAdmin();
  const { paket, terbitkan } = tambahPaketSchema.parse(input);
  const item = daftarPaketTersedia().find((p) => `${p.slug}@${p.version}` === paket);
  if (!item || !resolveTema(item.slug, item.version)) {
    throw conflict("Paket tema tidak ada di registry aplikasi.");
  }
  if (!item.katalog) {
    throw conflict("Manifest paket belum memuat isian katalog; tambahkan lewat form manual.");
  }
  const isian = websiteTemplateInputSchema.safeParse(isianDariManifest(item));
  if (!isian.success) {
    throw conflict(
      "Isian katalog di manifest paket tidak valid; perbaiki manifest atau pakai form manual.",
    );
  }
  if (await slugTemplateDipakai(item.slug)) {
    throw conflict("Tema ini sudah ada di katalog.");
  }

  const hasil = await buatTemplateWebsite({ ...isian.data, createdBy: user.id });
  await recordAuditEvent({
    villageId: null,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateCreate,
    resource: "website_templates",
    resourceId: String(hasil.id),
    details: { slug: item.slug, version: item.version, sumber: "manifest" },
  });

  if (!terbitkan) return { id: hasil.id, status: "draft" };

  await setStatusTemplateWebsite(hasil.id, "published");
  await recordAuditEvent({
    villageId: null,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateStatus,
    resource: "website_templates",
    resourceId: String(hasil.id),
    details: { slug: item.slug, status: "published" },
  });
  return { id: hasil.id, status: "published" };
}

export async function ubahTemplateWebsiteData(input: unknown): Promise<{ versiBaru: boolean }> {
  const user = await requireSuperAdmin();
  const parsed = websiteTemplateUpdateSchema.parse(input);
  const sebelum = await getTemplateWebsite(parsed.id);
  if (!sebelum) throw notFound("Template website tidak ditemukan.");

  const versiBerubah = parsed.version !== sebelum.version;
  if (versiBerubah) {
    // Katalog tidak boleh menunjuk versi paket yang belum dikompilasi dan
    // didaftarkan di registry; renderer tenant hanya memuat pasangan ini.
    if (!resolveTema(sebelum.slug, parsed.version)) {
      throw conflict("Versi tema baru belum tersedia di registry aplikasi.");
    }
    if (bandingkanVersi(parsed.version, sebelum.version) <= 0) {
      throw conflict("Versi baru harus lebih tinggi dari versi saat ini.");
    }
    if (!parsed.changelog.trim()) {
      throw conflict("Catatan perubahan wajib diisi saat menaikkan versi.");
    }
  }

  const hasil = await ubahTemplateWebsite(parsed);

  await recordAuditEvent({
    villageId: null,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateUpdate,
    resource: "website_templates",
    resourceId: String(parsed.id),
    details: {
      slug: sebelum.slug,
      versiLama: sebelum.version,
      versiBaru: parsed.version,
    },
  });

  return hasil;
}

export async function ubahStatusTemplateWebsiteData(
  input: unknown,
): Promise<{ status: StatusTemplate }> {
  const user = await requireSuperAdmin();
  const parsed = websiteTemplateStatusSchema.parse(input);
  const template = await getTemplateWebsite(parsed.id);
  if (!template) throw notFound("Template website tidak ditemukan.");

  await setStatusTemplateWebsite(parsed.id, parsed.status);

  await recordAuditEvent({
    villageId: null,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateStatus,
    resource: "website_templates",
    resourceId: String(parsed.id),
    details: { slug: template.slug, status: parsed.status },
  });

  return { status: parsed.status };
}

export async function daftarDesaUntukTemplate(): Promise<DesaUntukTemplateRow[]> {
  await requireSuperAdmin();
  return listDesaUntukTemplate();
}

/** Ganti template aktif satu desa dari Super Admin (template harus terbit). */
export async function gantiTemplateDesa(input: {
  villageId: unknown;
  templateId: unknown;
}): Promise<{ villageId: number; templateId: number }> {
  const user = await requireSuperAdmin();
  const villageId = Number(input.villageId);
  const templateId = Number(input.templateId);
  if (!Number.isSafeInteger(villageId) || villageId <= 0) {
    throw conflict("Desa tidak valid.");
  }
  if (!Number.isSafeInteger(templateId) || templateId <= 0) {
    throw conflict("Template tidak valid.");
  }
  const template = await getTemplateWebsite(templateId);
  if (!template) throw notFound("Template website tidak ditemukan.");
  if (template.status !== "published") {
    throw conflict("Hanya template terbit yang dapat diterapkan.");
  }
  const desa = await listDesaUntukTemplate();
  if (!desa.some((item) => item.id === villageId)) {
    throw notFound("Desa tidak ditemukan.");
  }

  if (!resolveTema(template.slug, template.version)) {
    throw conflict("Template ini belum memiliki paket tema berkode di registry aplikasi.");
  }
  const [sebelum] = await temaAktifTenant([villageId]);

  await terapkanTemplateKeDesaRepo(
    villageId,
    { slug: template.slug, nama: template.name, versi: template.version },
    sebelum?.id ?? null,
  );

  await recordAuditEvent({
    villageId,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateDistribute,
    resource: "website_templates",
    resourceId: String(template.id),
    details: {
      slug: template.slug,
      version: template.version,
      aksi: "ganti-tenant",
    },
  });

  return { villageId, templateId };
}

export async function distribusikanVersiTemplateWebsite(
  input: unknown,
): Promise<{ jumlah: number }> {
  const user = await requireSuperAdmin();
  const parsed = distribusiTemplateSchema.parse(input);
  const template = await getTemplateWebsite(parsed.id);
  if (!template) throw notFound("Template website tidak ditemukan.");
  if (template.status !== "published") {
    throw conflict("Hanya template terbit yang dapat didistribusikan.");
  }

  // Validasi daftar desa terhadap tenant yang benar-benar memakai template ini.
  const penggunaan = await listPenggunaanTemplateWebsite(template);
  const diizinkan = new Set(penggunaan.map((item) => item.villageId));
  const target = [...new Set(parsed.villageIds)].filter((id) => diizinkan.has(id));
  if (target.length === 0) {
    throw conflict("Tidak ada tenant terpilih yang memakai template ini.");
  }

  if (!resolveTema(template.slug, template.version)) {
    throw conflict("Versi paket tema tidak tersedia di registry aplikasi.");
  }
  const jumlah = await distribusikanVersiTemplate(template, target);

  await recordAuditEvent({
    villageId: null,
    actorId: user.id,
    event: AUDIT_EVENTS.websiteTemplateDistribute,
    resource: "website_templates",
    resourceId: String(template.id),
    details: {
      slug: template.slug,
      version: template.version,
      jumlahTenant: jumlah,
    },
  });

  return { jumlah };
}
