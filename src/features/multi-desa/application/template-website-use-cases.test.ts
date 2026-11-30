import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  buatTemplateWebsiteBaru,
  distribusikanVersiTemplateWebsite,
  ubahTemplateWebsiteData,
} from "./template-website-use-cases";

vi.mock("./provisioning-use-cases", () => ({ requireSuperAdmin: vi.fn() }));
vi.mock("@/features/pengaturan/audit/application/audit-use-cases", () => ({
  recordAuditEvent: vi.fn(),
}));
vi.mock("@/features/multi-desa/infrastructure/template-website-repository", () => ({
  listTemplateWebsite: vi.fn(),
  getTemplateWebsite: vi.fn(),
  listVersiTemplateWebsite: vi.fn(),
  listPenggunaanTemplateWebsite: vi.fn(),
  slugTemplateDipakai: vi.fn(),
  buatTemplateWebsite: vi.fn(),
  ubahTemplateWebsite: vi.fn(),
  setStatusTemplateWebsite: vi.fn(),
  distribusikanVersiTemplate: vi.fn(),
  opsiTemaTenant: vi.fn(async () => []),
  listDesaUntukTemplate: vi.fn(async () => [{ id: 1, namaDesa: "Kwala Gunung" }]),
  terapkanTemplateKeDesaRepo: vi.fn(),
}));

const token = {
  primary: "#2563eb",
  secondary: "#1e40af",
  accent: "#f59e0b",
  background: "#f8fafc",
  surface: "#ffffff",
  text: "#0f172a",
  fontHeading: "serif",
  radius: "sedang",
  style: "terang",
  layout: "klasik",
  judulHero: "",
  subHero: "",
  taglineFooter: "",
} as const;

const template = {
  id: 3,
  slug: "arunika",
  name: "Arunika",
  category: "umum",
  description: "Template bawaan platform untuk portal desa.",
  version: "2.0.0",
  status: "published" as const,
  tokens: token,
  tags: ["umum"],
  createdAt: new Date("2026-11-20T00:00:00Z"),
  updatedAt: new Date("2026-11-20T00:00:00Z"),
  jumlahTenant: 2,
  jumlahTertinggal: 1,
};

async function modul() {
  const guard = await import("./provisioning-use-cases");
  const repo = await import("@/features/multi-desa/infrastructure/template-website-repository");
  const audit = await import("@/features/pengaturan/audit/application/audit-use-cases");
  return { guard, repo, audit };
}

describe("template website — guard dan validasi", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menolak pembuatan template oleh non-platform sebelum menyentuh repository", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockRejectedValue(
      Object.assign(new Error("Akses ditolak"), { code: "FORBIDDEN" }),
    );

    await expect(
      buatTemplateWebsiteBaru({
        name: "Template Baru",
        slug: "template-baru",
        category: "umum",
        description: "Deskripsi template yang cukup panjang untuk validasi.",
        version: "1.0.0",
        tags: ["umum"],
        tokens: token,
      }),
    ).rejects.toMatchObject({ code: "FORBIDDEN" });

    expect(repo.slugTemplateDipakai).not.toHaveBeenCalled();
    expect(repo.buatTemplateWebsite).not.toHaveBeenCalled();
  });

  it("menolak slug yang sudah dipakai tanpa menulis audit", async () => {
    const { guard, repo, audit } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.slugTemplateDipakai).mockResolvedValue(true);

    await expect(
      buatTemplateWebsiteBaru({
        name: "Template Baru",
        slug: "arunika",
        category: "umum",
        description: "Deskripsi template yang cukup panjang untuk validasi.",
        version: "1.0.0",
        tags: ["umum"],
        tokens: token,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    expect(repo.buatTemplateWebsite).not.toHaveBeenCalled();
    expect(audit.recordAuditEvent).not.toHaveBeenCalled();
  });

  it("menolak nomor versi yang tidak naik", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue(template);

    await expect(
      ubahTemplateWebsiteData({
        id: 3,
        name: "Arunika",
        category: "umum",
        description: "Deskripsi template yang cukup panjang untuk validasi.",
        version: "1.9.9",
        tags: ["umum"],
        tokens: token,
        changelog: "Turun versi",
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    expect(repo.ubahTemplateWebsite).not.toHaveBeenCalled();
  });
});

describe("distribusi versi template", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("hanya mengirim pembaruan ke tenant yang benar-benar memakai template", async () => {
    const { guard, repo, audit } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue(template);
    vi.mocked(repo.listPenggunaanTemplateWebsite).mockResolvedValue([
      {
        villageId: 1,
        namaDesa: "Desa Satu",
        domain: "satu.test",
        themeSlug: "arunika",
        themeNama: "Arunika",
        versi: "1.0.0",
        diperbaruiPada: new Date("2026-01-01T00:00:00Z"),
      },
    ]);
    vi.mocked(repo.distribusikanVersiTemplate).mockResolvedValue(1);

    await distribusikanVersiTemplateWebsite({
      id: 3,
      villageIds: ["1", "999"],
    });

    expect(repo.distribusikanVersiTemplate).toHaveBeenCalledWith(template, [1], expect.any(Map));
    const [templateDistribusi] = vi.mocked(repo.distribusikanVersiTemplate).mock.calls[0] ?? [];
    expect(templateDistribusi?.tokens).toEqual(template.tokens);
    expect(audit.recordAuditEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        details: { slug: "arunika", version: "2.0.0", jumlahTenant: 1 },
      }),
    );
  });

  it("menolak bila semua id desa berasal dari tenant lain", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue(template);
    vi.mocked(repo.listPenggunaanTemplateWebsite).mockResolvedValue([]);

    await expect(
      distribusikanVersiTemplateWebsite({ id: 3, villageIds: ["999"] }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    expect(repo.distribusikanVersiTemplate).not.toHaveBeenCalled();
  });

  it("menolak distribusi template yang belum terbit", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue({ ...template, status: "draft" });

    await expect(
      distribusikanVersiTemplateWebsite({ id: 3, villageIds: ["1"] }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    expect(repo.listPenggunaanTemplateWebsite).not.toHaveBeenCalled();
  });
});

describe("ganti template desa — opsi lintas tema", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("tidak membawa warna dasar tema lama saat pindah paket", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue({
      ...template,
      slug: "samudra",
      name: "Samudra",
      version: "1.0.0",
    });
    vi.mocked(repo.opsiTemaTenant).mockResolvedValue([
      {
        villageId: 1,
        slug: "cakrawala",
        versi: "1.0.0",
        opsi: JSON.stringify({ templateOptions: { warna_dasar: "#e64946", jam: "0" } }),
      },
    ]);

    const { gantiTemplateDesa } = await import("./template-website-use-cases");
    await gantiTemplateDesa({ villageId: 1, templateId: 3 });

    const opsi = vi.mocked(repo.terapkanTemplateKeDesaRepo).mock.calls[0]?.[2];
    expect(opsi?.warna_dasar).toBe("#0e7a6d"); // default paket Samudra
    expect(opsi?.jam).toBe("0"); // opsi netral tetap dipertahankan
  });

  it("menghapus override warna branding dari paket lama tetapi mempertahankan preferensi netral", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue({
      ...template,
      slug: "samudra",
      name: "Samudra",
      version: "1.0.0",
    });
    vi.mocked(repo.opsiTemaTenant).mockResolvedValue([
      {
        villageId: 1,
        slug: "cakrawala",
        versi: "1.0.0",
        opsi: JSON.stringify({
          branding: { warnaUtama: "#e64946", font: "serif", logoTampil: false },
          templateOptions: { warna_dasar: "#e64946" },
        }),
      },
    ]);

    const { gantiTemplateDesa } = await import("./template-website-use-cases");
    await gantiTemplateDesa({ villageId: 1, templateId: 3 });

    const opsi = vi.mocked(repo.terapkanTemplateKeDesaRepo).mock.calls[0]?.[2];
    expect((opsi?.branding as Record<string, unknown>)?.warnaUtama).toBeUndefined();
    expect((opsi?.branding as Record<string, unknown>)?.font).toBe("serif");
    expect((opsi?.branding as Record<string, unknown>)?.logoTampil).toBe(false);
  });

  it("mempertahankan warna dasar pilihan admin pada paket yang sama", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue({ ...template, version: "1.0.0" });
    vi.mocked(repo.opsiTemaTenant).mockResolvedValue([
      {
        villageId: 1,
        slug: "arunika",
        versi: "1.0.0",
        opsi: JSON.stringify({ templateOptions: { warna_dasar: "#123456" } }),
      },
    ]);

    const { gantiTemplateDesa } = await import("./template-website-use-cases");
    await gantiTemplateDesa({ villageId: 1, templateId: 3 });

    expect(vi.mocked(repo.terapkanTemplateKeDesaRepo).mock.calls[0]?.[2]?.warna_dasar).toBe(
      "#123456",
    );
  });
});
