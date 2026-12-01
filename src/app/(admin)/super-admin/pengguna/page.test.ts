import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarPenggunaPlatform: vi.fn(),
  daftarPenggunaDesaTerpaginasi: vi.fn(),
  daftarDesaSuperAdmin: vi.fn(),
  buatPenggunaAction: vi.fn(),
  ubahStatusPenggunaAction: vi.fn(),
  resetSandiPenggunaAction: vi.fn(),
  cabutSesiPenggunaAction: vi.fn(),
  ubahStatusPenggunaDesaAction: vi.fn(),
  resetSandiPenggunaDesaAction: vi.fn(),
  cabutSesiPenggunaDesaAction: vi.fn(),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
  daftarDesaSuperAdmin: state.daftarDesaSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/pengguna-platform-use-cases", () => ({
  daftarPenggunaPlatform: state.daftarPenggunaPlatform,
}));

vi.mock("@/features/multi-desa/application/pengguna-desa-use-cases", () => ({
  daftarPenggunaDesaTerpaginasi: state.daftarPenggunaDesaTerpaginasi,
}));

vi.mock("./actions", () => ({
  buatPenggunaAction: state.buatPenggunaAction,
  ubahStatusPenggunaAction: state.ubahStatusPenggunaAction,
  resetSandiPenggunaAction: state.resetSandiPenggunaAction,
  cabutSesiPenggunaAction: state.cabutSesiPenggunaAction,
  ubahStatusPenggunaDesaAction: state.ubahStatusPenggunaDesaAction,
  resetSandiPenggunaDesaAction: state.resetSandiPenggunaDesaAction,
  cabutSesiPenggunaDesaAction: state.cabutSesiPenggunaDesaAction,
}));

vi.mock("@/features/multi-desa/presentation/platform-ui", () => ({
  PlatformPageHeader: ({ path }: { path: string }) => `data-path=${path}`,
  PlatformCard: ({
    title,
    description,
    actions,
    children,
  }: {
    title?: string;
    description?: string;
    actions?: React.ReactNode;
    children?: React.ReactNode;
  }) => createElement(Fragment, null, title, description, actions, children),
}));

vi.mock("@/components/ui/form-dialog", () => ({
  FormDialog: ({ label }: { label: string }) => label,
}));

const platformUji = [
  {
    id: "plat-1",
    name: "Admin Platform",
    email: "admin@platform.test",
    username: "adminplat",
    roleName: "Super Admin",
    roleSlug: "super-admin",
    active: true,
    mustChangePin: false,
    lastLoginAt: new Date("2026-11-30T10:00:00"),
    createdAt: new Date("2026-11-01T09:00:00"),
    sesiAktif: 2,
  },
  {
    id: "plat-2",
    name: "Operator Kedua",
    email: "operator@platform.test",
    username: "operator2",
    roleName: "Super Admin",
    roleSlug: "super-admin",
    active: false,
    mustChangePin: false,
    lastLoginAt: null,
    createdAt: new Date("2026-11-02T09:00:00"),
    sesiAktif: 0,
  },
] as never;

const desaUji = [
  {
    id: "desa-1",
    name: "Admin Desa Suka Maju",
    email: "admin@sukamaju.test",
    username: "adminsuka",
    villageId: 7,
    villageName: "Suka Maju",
    villageSlug: "suka-maju",
    roleName: "Administrator",
    roleSlug: "administrator",
    active: true,
    mustChangePin: false,
    lastLoginAt: new Date("2026-11-29T08:00:00"),
    createdAt: new Date("2026-11-05T09:00:00"),
    sesiAktif: 1,
  },
] as never;

const desaDaftar = [{ id: 7, name: "Suka Maju", slug: "suka-maju" }] as never;

function siapkanData() {
  state.requireSuperAdmin.mockResolvedValue({ id: "plat-1" });
  state.daftarPenggunaPlatform.mockResolvedValue(platformUji);
  state.daftarPenggunaDesaTerpaginasi.mockResolvedValue({ rows: desaUji, total: 1, page: 1 });
  state.daftarDesaSuperAdmin.mockResolvedValue(desaDaftar);
}

describe("SuperAdminPenggunaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    siapkanData();
  });

  it("menampilkan akun platform beserta aksi dan menandai akun sendiri", async () => {
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(html).toContain("data-path=/super-admin/pengguna");
    expect(html).toContain("Akun pengelola platform");
    expect(html).toContain("Admin Platform");
    expect(html).toContain("admin@platform.test");
    expect(html).toContain("Operator Kedua");
    expect(html).toContain("Akun Anda");
    expect(html).toContain("Nonaktifkan");
    expect(html).toContain("Aktifkan");
    expect(html).toContain("Reset sandi");
    expect(html).toContain("Cabut sesi");
    expect(html).toContain("Tambah Akun Platform");
    expect(html).toContain('href="/super-admin/pengguna?tab=desa"');
    expect(html).not.toContain("Admin Desa Suka Maju");
    expect(state.daftarPenggunaDesaTerpaginasi).toHaveBeenCalledWith({
      q: undefined,
      villageId: undefined,
      aktif: "semua",
      page: 1,
    });
  });

  it("menampilkan pengguna desa dengan filter desa dan kata kunci", async () => {
    const html = renderToStaticMarkup(
      await Page({ searchParams: Promise.resolve({ tab: "desa", desa: "7", q: "suka" }) }),
    );

    expect(html).toContain("Direktori pengguna desa");
    expect(html).toContain("Admin Desa Suka Maju");
    expect(html).toContain("Suka Maju");
    expect(html).toContain("#7");
    expect(html).toContain("Nonaktifkan");
    expect(html).toContain("Reset sandi");
    expect(html).toContain("Cabut sesi");
    expect(html).toContain("Bersihkan");
    expect(html).not.toContain("Admin Platform");
    expect(state.daftarPenggunaDesaTerpaginasi).toHaveBeenCalledWith({ q: "suka", villageId: 7, aktif: "semua", page: 1 });
  });

  it("menerapkan filter status dan mempertahankan filter pada pagination", async () => {
    state.daftarPenggunaDesaTerpaginasi.mockResolvedValue({ rows: desaUji, total: 62, page: 2 });
    const html = renderToStaticMarkup(
      await Page({ searchParams: Promise.resolve({ tab: "desa", aktif: "nonaktif", page: "2" }) }),
    );

    expect(state.daftarPenggunaDesaTerpaginasi).toHaveBeenCalledWith({
      q: undefined,
      villageId: undefined,
      aktif: "nonaktif",
      page: 2,
    });
    expect(html).toContain("Status akun");
    expect(html).toContain("25 data per halaman");
    expect(html).toContain("href=\"/super-admin/pengguna?tab=desa&amp;aktif=nonaktif\"");
    expect(html).toContain("href=\"/super-admin/pengguna?tab=desa&amp;aktif=nonaktif&amp;page=3\"");
  });

  it("menampilkan empty state saat tidak ada akun platform", async () => {
    state.daftarPenggunaPlatform.mockResolvedValue([]);
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Belum ada akun platform");
    expect(html).not.toContain("Admin Platform");
    expect(html).not.toContain("Reset sandi");
  });

  it("menampilkan empty state pengguna desa saat filter tidak cocok", async () => {
    state.daftarPenggunaDesaTerpaginasi.mockResolvedValue({ rows: [], total: 0, page: 1 });
    const html = renderToStaticMarkup(
      await Page({ searchParams: Promise.resolve({ tab: "desa", desa: "7" }) }),
    );

    expect(html).toContain("Tidak ada pengguna desa");
    expect(html).toContain("Coba ubah filter atau kata kunci.");
  });
});
