import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  pastikanSuperAdmin: vi.fn(),
  daftarTemaPlatform: vi.fn(),
  daftarDesaUntukTema: vi.fn(),
}));

vi.mock("../guard", () => ({ pastikanSuperAdmin: state.pastikanSuperAdmin }));
vi.mock("@/features/multi-desa/application/tema-use-cases", () => ({
  daftarTemaPlatform: state.daftarTemaPlatform,
  daftarDesaUntukTema: state.daftarDesaUntukTema,
}));
vi.mock("./actions", () => ({ terapkanTemaAction: vi.fn() }));
vi.mock("./pemilih-tema", () => ({
  PemilihTema: ({ tema, desa }: { tema: unknown[]; desa: unknown[] }) =>
    `PemilihTema tema=${tema.length} desa=${desa.length}`,
}));

const tema = [
  {
    slug: "arunika",
    nama: "Arunika",
    kategori: "umum",
    deskripsi: "Tema bawaan platform.",
    tags: [],
    preview: null,
    tokens: {},
    jumlahDesa: 2,
  },
];

describe("SuperAdminTemaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.pastikanSuperAdmin.mockResolvedValue(undefined);
  });

  it("memeriksa akses Super Admin sebelum memuat data", async () => {
    state.pastikanSuperAdmin.mockRejectedValue(new Error("NEXT_HTTP_ERROR_FALLBACK;403"));
    const { default: Page } = await import("./page");

    await expect(Page()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;403");
    expect(state.daftarTemaPlatform).not.toHaveBeenCalled();
  });

  it("meneruskan tema folder dan daftar desa ke pemilih tema", async () => {
    state.daftarTemaPlatform.mockResolvedValue(tema);
    state.daftarDesaUntukTema.mockResolvedValue([{ id: 1, namaDesa: "Desa A", temaSlug: null }]);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("PemilihTema tema=1 desa=1");
  });
});
