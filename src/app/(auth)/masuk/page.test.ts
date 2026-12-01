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

describe("LoginPage — login warga", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menampilkan login biasa tanpa sesi", async () => {
    state.getCurrentUser.mockResolvedValue(null);
    const { default: LoginPage } = await import("./page");

    await expect(LoginPage({ searchParams })).resolves.toBeDefined();
    expect(state.redirect).not.toHaveBeenCalled();
    expect(state.getCurrentUser).toHaveBeenCalledOnce();
  });

  it("mengalihkan warga yang sudah masuk ke layanan mandiri", async () => {
    state.getCurrentUser.mockResolvedValue({ id: "u1", residentId: 7 });
    const { default: LoginPage } = await import("./page");

    await expect(LoginPage({ searchParams })).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/layanan-mandiri");
  });
});
