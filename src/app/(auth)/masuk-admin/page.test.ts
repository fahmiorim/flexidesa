import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  redirect: vi.fn((tujuan: string) => {
    throw Object.assign(new Error("NEXT_REDIRECT"), {
      digest: `NEXT_REDIRECT;replace;${tujuan};307;`,
    });
  }),
  getCurrentUser: vi.fn(),
}));

vi.mock("@/app/(auth)/masuk/login-form", () => ({
  LoginForm: () => null,
}));

vi.mock("next/navigation", () => ({
  redirect: state.redirect,
}));

vi.mock("@/lib/dal", () => ({
  getCurrentUser: state.getCurrentUser,
}));

vi.mock("@/features/info-desa/desa/application/resolve-village", () => ({
  getIdentitasFromRequest: async () => ({ id: 1, namaDesa: "Desa Contoh" }),
}));

const searchParams = Promise.resolve({});

describe("AdminLoginPage — login khusus staf desa", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menampilkan form login Admin Desa tanpa sesi", async () => {
    state.getCurrentUser.mockResolvedValue(null);
    const { default: AdminLoginPage } = await import("./page");

    await expect(AdminLoginPage({ searchParams })).resolves.toBeDefined();
    expect(state.redirect).not.toHaveBeenCalled();
    expect(state.getCurrentUser).toHaveBeenCalledOnce();
  });

  it("mengalihkan warga yang sudah masuk ke layanan mandiri", async () => {
    state.getCurrentUser.mockResolvedValue({ id: "u1", residentId: 7, villageId: 1 });
    const { default: AdminLoginPage } = await import("./page");

    await expect(AdminLoginPage({ searchParams })).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/layanan-mandiri");
  });

  it("melanjutkan staf desa ke next path yang aman", async () => {
    state.getCurrentUser.mockResolvedValue({ id: "u2", residentId: null, villageId: 1 });
    const { default: AdminLoginPage } = await import("./page");

    await expect(
      AdminLoginPage({ searchParams: Promise.resolve({ next: "/kependudukan/penduduk?page=2" }) }),
    ).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/kependudukan/penduduk?page=2");
  });
});
