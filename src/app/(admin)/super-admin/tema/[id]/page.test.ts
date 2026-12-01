import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { forbidden } from "@/lib/errors";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  ambilTemplateWebsite: vi.fn(),
  daftarDesaUntukTemplate: vi.fn(),
  revalidatePath: vi.fn(),
  navigasi: { refresh: vi.fn() },
  redirect: vi.fn((tujuan: string) => {
    throw Object.assign(new Error("NEXT_REDIRECT"), {
      digest: `NEXT_REDIRECT;replace;${tujuan};307;`,
    });
  }),
  forbidden: vi.fn(() => {
    throw Object.assign(new Error("NEXT_HTTP_ERROR_FALLBACK;403"), {
      digest: "NEXT_HTTP_ERROR_FALLBACK;403",
    });
  }),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
}));
vi.mock("@/features/multi-desa/application/template-website-use-cases", () => ({
  ambilTemplateWebsite: state.ambilTemplateWebsite,
  daftarDesaUntukTemplate: state.daftarDesaUntukTemplate,
  buatTemplateWebsiteBaru: vi.fn(),
  distribusikanVersiTemplateWebsite: vi.fn(),
  gantiTemplateDesa: vi.fn(),
  ubahStatusTemplateWebsiteData: vi.fn(),
  ubahTemplateWebsiteData: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => state.navigasi,
  redirect: state.redirect,
  forbidden: state.forbidden,
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));
vi.mock("next/cache", () => ({
  revalidatePath: state.revalidatePath,
}));

const token = {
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
  judulHero: "Sistem Informasi Desa",
  subHero: "",
  taglineFooter: "",
} as const;

const template = {
  id: 1,
  slug: "arunika",
  name: "Arunika",
  category: "umum",
  description: "Tema bawaan platform untuk portal desa baru.",
  version: "1.0.0",
  status: "published" as const,
  tokens: token,
  tags: ["umum"],
  createdAt: new Date("2026-11-20T00:00:00Z"),
  updatedAt: new Date("2026-11-20T00:00:00Z"),
  jumlahTenant: 2,
  jumlahTertinggal: 1,
};

const detail = {
  template,
  versi: [
    {
      id: 1,
      version: "1.0.0",
      changelog: "Rilis awal",
      createdAt: new Date("2026-11-20T00:00:00Z"),
    },
  ],
  penggunaan: [
    {
      villageId: 10,
      namaDesa: "Desa Contoh",
      domain: "contoh.desa.id",
      themeSlug: "arunika",
      themeNama: "Arunika",
      versi: "1.0.0",
      diperbaruiPada: new Date("2026-11-21T00:00:00Z"),
    },
  ],
};

const desa = [
  { id: 10, namaDesa: "Desa Contoh" },
  { id: 11, namaDesa: "Desa Lain" },
];

function params(id = "1") {
  return Promise.resolve({ id });
}

describe("SuperAdminDetailTemaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menolak pengguna yang bukan pengelola platform", async () => {
    state.requireSuperAdmin.mockRejectedValue(forbidden("Hanya super admin."));
    const { default: Page } = await import("./page");

    await expect(Page({ params: params() })).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;403");
    expect(state.forbidden).toHaveBeenCalledOnce();
    expect(state.ambilTemplateWebsite).not.toHaveBeenCalled();
  });

  it("menampilkan 404 untuk id yang bukan angka", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    const { default: Page } = await import("./page");

    await expect(Page({ params: params("abc") })).rejects.toThrow("NEXT_NOT_FOUND");
    expect(state.ambilTemplateWebsite).not.toHaveBeenCalled();
  });

  it("menampilkan 404 saat template tidak ditemukan", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.ambilTemplateWebsite.mockResolvedValue(null);
    state.daftarDesaUntukTemplate.mockResolvedValue(desa);
    const { default: Page } = await import("./page");

    await expect(Page({ params: params() })).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("menampilkan info, token, desa pemakai, dan aksi dari data", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.ambilTemplateWebsite.mockResolvedValue(detail);
    state.daftarDesaUntukTemplate.mockResolvedValue(desa);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page({ params: params() }));

    expect(html).toContain("Arunika");
    expect(html).toContain("arunika");
    expect(html).toContain("Terbit");
    expect(html).toContain("#2563eb");
    expect(html).toContain("Desa Contoh");
    expect(html).toContain("contoh.desa.id");
    expect(html).toContain("Arsipkan");
    expect(html).toContain("Kirim pembaruan");
    expect(html).toContain("Terapkan ke desa");
    expect(html).toContain("Simpan perubahan");
    expect(html).toContain("Rilis awal");
  });

  it("menampilkan pesan kosong saat belum ada desa pemakai", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.ambilTemplateWebsite.mockResolvedValue({ ...detail, penggunaan: [] });
    state.daftarDesaUntukTemplate.mockResolvedValue(desa);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page({ params: params() }));

    expect(html).toContain("Belum ada tenant yang memakai template ini");
  });
});
