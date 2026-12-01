import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  redirect: vi.fn((tujuan: string) => {
    throw Object.assign(new Error("NEXT_REDIRECT"), {
      digest: `NEXT_REDIRECT;replace;${tujuan};307;`,
    });
  }),
  getCurrentUser: vi.fn(),
  isSuperAdminUser: vi.fn(),
  getIdentitasFromRequest: vi.fn(async () => ({ id: 1, namaDesa: "Desa Contoh" })),
  host: "sukamaju.desa.id",
}));

vi.mock("@/app/(auth)/masuk/login-form", () => ({
  LoginForm: () => null,
}));

vi.mock("next/navigation", () => ({
  redirect: state.redirect,
}));

vi.mock("next/headers", () => ({
  headers: async () => ({
    get: (nama: string) => (nama === "host" ? state.host : null),
  }),
}));

vi.mock("@/lib/dal", () => ({
  getCurrentUser: state.getCurrentUser,
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  isSuperAdminUser: state.isSuperAdminUser,
}));

vi.mock("@/features/info-desa/desa/application/resolve-village", () => ({
  getIdentitasFromRequest: state.getIdentitasFromRequest,
}));

const searchParams = Promise.resolve({});

describe("AdminLoginPage — login khusus staf desa", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.host = "sukamaju.desa.id";
    state.isSuperAdminUser.mockResolvedValue(false);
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

describe("AdminLoginPage — host platform (bukan tenant desa)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Di lingkungan test, APP_URL bawaan adalah http://localhost:3000
    // sehingga host platform adalah "localhost".
    state.host = "localhost:3000";
    state.isSuperAdminUser.mockResolvedValue(false);
  });

  it("menampilkan form login tanpa memanggil resolver desa", async () => {
    state.getCurrentUser.mockResolvedValue(null);
    const { default: AdminLoginPage } = await import("./page");

    await expect(AdminLoginPage({ searchParams })).resolves.toBeDefined();
    expect(state.redirect).not.toHaveBeenCalled();
    expect(state.getIdentitasFromRequest).not.toHaveBeenCalled();
  });

  it("mengalihkan super admin yang sudah masuk ke konsol", async () => {
    state.getCurrentUser.mockResolvedValue({ id: "u9", residentId: null, villageId: null });
    state.isSuperAdminUser.mockResolvedValue(true);
    const { default: AdminLoginPage } = await import("./page");

    await expect(AdminLoginPage({ searchParams })).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/super-admin");
  });

  it("menghormati next path super admin di dalam konsol", async () => {
    state.getCurrentUser.mockResolvedValue({ id: "u9", residentId: null, villageId: null });
    state.isSuperAdminUser.mockResolvedValue(true);
    const { default: AdminLoginPage } = await import("./page");

    await expect(
      AdminLoginPage({ searchParams: Promise.resolve({ next: "/super-admin/desa" }) }),
    ).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/super-admin/desa");
  });

  it("mengalihkan staf desa ke beranda bila next path kosong", async () => {
    state.getCurrentUser.mockResolvedValue({ id: "u2", residentId: null, villageId: 1 });
    const { default: AdminLoginPage } = await import("./page");

    await expect(AdminLoginPage({ searchParams })).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/beranda");
  });
});
