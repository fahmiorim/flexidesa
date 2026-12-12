import { beforeEach, describe, expect, it, vi } from "vitest";

import { websiteTemplateInputSchema } from "@/features/multi-desa/domain/template-website";
import { daftarPaketTersedia } from "@/themes/registry";

import {
  buatTemplateWebsiteBaru,
  daftarPaketSiapKatalog,
  distribusikanVersiTemplateWebsite,
  tambahkanPaketKeKatalog,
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
  temaAktifTenant: vi.fn(async () => []),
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
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue({ ...template, version: "1.0.0" });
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

    expect(repo.distribusikanVersiTemplate).toHaveBeenCalledWith(
      { ...template, version: "1.0.0" },
      [1],
    );
    expect(audit.recordAuditEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        details: { slug: "arunika", version: "1.0.0", jumlahTenant: 1 },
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

describe("ganti template desa — hanya memilih tema", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menyimpan slug/nama/versi saja tanpa opsi per desa", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue({ ...template, version: "1.0.0" });
    vi.mocked(repo.temaAktifTenant).mockResolvedValue([
      { id: 7, villageId: 1, slug: "arunika", versi: "1.0.0" },
    ]);

    const { gantiTemplateDesa } = await import("./template-website-use-cases");
    await gantiTemplateDesa({ villageId: 1, templateId: 3 });

    expect(repo.terapkanTemplateKeDesaRepo).toHaveBeenCalledWith(
      1,
      { slug: "arunika", nama: "Arunika", versi: "1.0.0" },
      7,
    );
  });

  it("menolak versi yang tidak memiliki paket tema berkode", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.getTemplateWebsite).mockResolvedValue(template);

    const { gantiTemplateDesa } = await import("./template-website-use-cases");
    await expect(gantiTemplateDesa({ villageId: 1, templateId: 3 })).rejects.toMatchObject({
      code: "CONFLICT",
    });
    expect(repo.terapkanTemplateKeDesaRepo).not.toHaveBeenCalled();
  });
});

describe("tambah paket ke katalog dari Super Admin", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("isian katalog setiap manifest lolos schema katalog", () => {
    for (const paket of daftarPaketTersedia()) {
      const hasil = websiteTemplateInputSchema.safeParse({
        name: paket.katalog?.nama,
        slug: paket.slug,
        category: paket.katalog?.kategori,
        description: paket.katalog?.deskripsi,
        version: paket.version,
        tags: paket.katalog?.tags,
        tokens: paket.katalog?.tokens,
      });
      expect(hasil.success, `${paket.slug}@${paket.version}`).toBe(true);
    }
  });

  it("hanya menampilkan paket yang slug-nya belum ada di katalog", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.listTemplateWebsite).mockResolvedValue([template] as never);

    const paket = await daftarPaketSiapKatalog();

    expect(paket.map((item) => item.paket)).toEqual([
      "lumbung@1.0.0",
      "balai@1.0.0",
      "bening@1.0.0",
      "terang@1.0.0",
      "pesisir@1.0.0",
      "wastra@1.0.0",
      "warta@1.0.0",
      "senja@1.0.0",
      "gotong@1.0.0",
      "cakrawala@1.0.0",
      "rimba@1.0.0",
      "kenanga@1.0.0",
    ]);
    expect(paket[0]).toMatchObject({ nama: "Lumbung", lengkap: true });
    expect(paket[1]).toMatchObject({ nama: "Balai", lengkap: true });
    expect(paket[2]).toMatchObject({ nama: "Bening", lengkap: true });
    expect(paket[3]).toMatchObject({ nama: "Terang", lengkap: true });
    expect(paket[4]).toMatchObject({ nama: "Pesisir", lengkap: true });
    expect(paket[5]).toMatchObject({ nama: "Wastra", lengkap: true });
    expect(paket[6]).toMatchObject({ nama: "Warta", lengkap: true });
    expect(paket[7]).toMatchObject({ nama: "Senja", lengkap: true });
    expect(paket[8]).toMatchObject({ nama: "Gotong", lengkap: true });
    expect(paket[9]).toMatchObject({ nama: "Cakrawala", lengkap: true });
    expect(paket[10]).toMatchObject({ nama: "Rimba", lengkap: true });
    expect(paket[11]).toMatchObject({ nama: "Kenanga", lengkap: true });
  });

  it("menambah dan menerbitkan Lumbung memakai isian manifest", async () => {
    const { guard, repo, audit } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.slugTemplateDipakai).mockResolvedValue(false);
    vi.mocked(repo.buatTemplateWebsite).mockResolvedValue({ id: 9 });

    const hasil = await tambahkanPaketKeKatalog({ paket: "lumbung@1.0.0", terbitkan: true });

    expect(hasil).toEqual({ id: 9, status: "published" });
    expect(repo.buatTemplateWebsite).toHaveBeenCalledWith(
      expect.objectContaining({
        slug: "lumbung",
        version: "1.0.0",
        name: "Lumbung",
        category: "pedesaan",
        createdBy: "user-1",
        tokens: expect.objectContaining({ primary: "#2e6a46", fontHeading: "serif" }),
      }),
    );
    expect(repo.setStatusTemplateWebsite).toHaveBeenCalledWith(9, "published");
    expect(audit.recordAuditEvent).toHaveBeenCalledTimes(2);
  });

  it("menyimpan sebagai draf tanpa menerbitkan", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);
    vi.mocked(repo.slugTemplateDipakai).mockResolvedValue(false);
    vi.mocked(repo.buatTemplateWebsite).mockResolvedValue({ id: 10 });

    const hasil = await tambahkanPaketKeKatalog({ paket: "lumbung@1.0.0" });

    expect(hasil).toEqual({ id: 10, status: "draft" });
    expect(repo.setStatusTemplateWebsite).not.toHaveBeenCalled();
  });

  it("menolak paket di luar registry dan slug yang sudah ada", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockResolvedValue({ id: "user-1" } as never);

    await expect(tambahkanPaketKeKatalog({ paket: "asing@1.0.0" })).rejects.toMatchObject({
      code: "CONFLICT",
    });

    vi.mocked(repo.slugTemplateDipakai).mockResolvedValue(true);
    await expect(tambahkanPaketKeKatalog({ paket: "lumbung@1.0.0" })).rejects.toMatchObject({
      code: "CONFLICT",
    });
    expect(repo.buatTemplateWebsite).not.toHaveBeenCalled();
  });

  it("menolak non-Super Admin sebelum menyentuh repository", async () => {
    const { guard, repo } = await modul();
    vi.mocked(guard.requireSuperAdmin).mockRejectedValue(
      Object.assign(new Error("Akses ditolak"), { code: "FORBIDDEN" }),
    );

    await expect(
      tambahkanPaketKeKatalog({ paket: "lumbung@1.0.0", terbitkan: true }),
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(repo.slugTemplateDipakai).not.toHaveBeenCalled();
  });
});
