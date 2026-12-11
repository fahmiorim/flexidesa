import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { forbidden } from "@/lib/errors";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarPaketTersedia: vi.fn(),
  revalidatePath: vi.fn(),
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
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
}));
vi.mock("@/features/multi-desa/application/template-website-use-cases", () => ({
  buatTemplateWebsiteBaru: vi.fn(),
  distribusikanVersiTemplateWebsite: vi.fn(),
  gantiTemplateDesa: vi.fn(),
  ubahStatusTemplateWebsiteData: vi.fn(),
  ubahTemplateWebsiteData: vi.fn(),
}));
vi.mock("@/themes/registry", () => ({
  daftarPaketTersedia: state.daftarPaketTersedia,
}));
vi.mock("next/cache", () => ({
  revalidatePath: state.revalidatePath,
}));

describe("SuperAdminTambahTemaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menolak pengguna yang bukan pengelola platform", async () => {
    state.requireSuperAdmin.mockRejectedValue(forbidden("Hanya super admin."));
    const { default: Page } = await import("./page");

    await expect(Page()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;403");
    expect(state.forbidden).toHaveBeenCalledOnce();
    expect(state.daftarPaketTersedia).not.toHaveBeenCalled();
  });

  it("menampilkan form tambah tema dari paket registry", async () => {
    state.requireSuperAdmin.mockResolvedValue({ id: "user-1" });
    state.daftarPaketTersedia.mockReturnValue([
      { slug: "arunika", version: "1.0.0" },
      { slug: "arunika", version: "2.0.0" },
    ]);
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Nama tema");
    expect(html).toContain("Paket tema");
    expect(html).toContain("arunika v1.0.0");
    expect(html).toContain("arunika v2.0.0");
    expect(html).toContain("Warna utama");
    expect(html).toContain("Simpan sebagai draf");
    // Opsi dropdown memakai warna eksplisit agar tidak hitam (warna default browser).
    // `&` dan `>` tampil sebagai `&amp;`/`&gt;` di markup statis; di DOM nilainya tetap `[&>option]:...`.
    expect(html.match(/\[&amp;&gt;option\]:text-slate-900/g)).toHaveLength(6);
  });
});
