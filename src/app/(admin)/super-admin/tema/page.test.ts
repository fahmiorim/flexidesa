import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { forbidden } from "@/lib/errors";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarTemplateWebsite: vi.fn(),
  daftarPaketSiapKatalog: vi.fn(async () => [] as unknown[]),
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

vi.mock("next/navigation", () => ({
  redirect: state.redirect,
  forbidden: state.forbidden,
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
}));
vi.mock("@/features/multi-desa/application/template-website-use-cases", () => ({
  daftarTemplateWebsite: state.daftarTemplateWebsite,
  daftarPaketSiapKatalog: state.daftarPaketSiapKatalog,
}));
vi.mock("./actions", () => ({ tambahPaketKatalogAction: vi.fn() }));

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
  jumlahTenant: 4,
  jumlahTertinggal: 1,
};

describe("SuperAdminTemaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menolak pengguna yang bukan pengelola platform", async () => {
    state.requireSuperAdmin.mockRejectedValue(forbidden("Hanya super admin."));
    const { default: Page } = await import("./page");

    await expect(Page()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;403");
    expect(state.forbidden).toHaveBeenCalledOnce();
    expect(state.daftarTemplateWebsite).not.toHaveBeenCalled();
  });

  it("menampilkan keadaan kosong yang mengarahkan ke paket siap ditambahkan", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.daftarTemplateWebsite.mockResolvedValue([]);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Belum ada tema");
    expect(html).toContain("Paket siap ditambahkan");
    expect(html).not.toContain("tambah-template-");
    expect(html).toContain("Tambah tema");
  });

  it("menampilkan tema beserta status, versi, dan jumlah pemakai dari data", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.daftarTemplateWebsite.mockResolvedValue([template]);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Arunika");
    expect(html).toContain("arunika");
    expect(html).toContain("Terbit");
    expect(html).toContain("v1.0.0");
    expect(html).toContain("/super-admin/tema/1");
    expect(html).toContain("Menampilkan 1 tema");
  });

  it("menampilkan paket yang belum dikatalog dengan tombol tambah & terbitkan", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.daftarTemplateWebsite.mockResolvedValue([template]);
    state.daftarPaketSiapKatalog.mockResolvedValue([
      {
        paket: "lumbung@1.0.0",
        slug: "lumbung",
        version: "1.0.0",
        nama: "Lumbung",
        deskripsi: "Tema hangat bernuansa lokal.",
        preview: "/themes/lumbung/preview.svg",
        lengkap: true,
      },
    ]);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Paket siap ditambahkan");
    expect(html).toContain("Lumbung");
    expect(html).toContain("Tambah &amp; terbitkan");
    expect(html).toContain("Tambah sebagai draf");
  });
});
