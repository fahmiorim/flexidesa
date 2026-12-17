import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  ambilDesaSuperAdmin: vi.fn(),
  daftarDesaSuperAdmin: vi.fn(),
  daftarPenetapanPaketPlatform: vi.fn(),
  daftarTemaPlatform: vi.fn(),
  purgeAction: vi.fn(),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
  ambilDesaSuperAdmin: state.ambilDesaSuperAdmin,
  daftarDesaSuperAdmin: state.daftarDesaSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/paket-langganan-use-cases", () => ({
  daftarPenetapanPaketPlatform: state.daftarPenetapanPaketPlatform,
}));

vi.mock("@/features/multi-desa/application/tema-use-cases", () => ({
  daftarTemaPlatform: state.daftarTemaPlatform,
}));

vi.mock("./actions", () => ({
  eksporDataAction: vi.fn(),
  masukSebagaiAdminFormAction: vi.fn(),
  purgeAction: state.purgeAction,
  resetAdminAction: vi.fn(),
  simpanKelolaDesaAction: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

vi.mock("@/components/shell/page-heading", () => ({
  PageHeading: ({ isiJudul, aksi }: { isiJudul?: React.ReactNode; aksi?: React.ReactNode }) => [
    isiJudul,
    aksi,
  ],
}));

const desaAktif = {
  id: 1,
  name: "Desa Sukamaju",
  slug: "sukamaju",
  code: "1101012001",
  domain: "sukamaju.id",
  district: "Kecamatan A",
  regency: "Kabupaten B",
  active: true,
  kuotaMediaMb: 512,
  tema: "arunika",
  temaNama: "Arunika",
  pengguna: 4,
  penduduk: 1234,
  jenisSurat: 12,
  createdAt: new Date("2026-01-05T00:00:00Z"),
  nonaktifSejak: null,
  purgedAt: null,
  adaEksporBerlaku: false,
};

const desaMasaTenggang = {
  ...desaAktif,
  id: 2,
  name: "Desa Sukamundur",
  slug: "sukamundur",
  code: "1101012002",
  domain: "sukamundur.id",
  active: false,
  tema: null,
  temaNama: null,
  pengguna: 1,
  nonaktifSejak: new Date(Date.now() - 10 * 86_400_000),
};

const desaSiapPurge = {
  ...desaAktif,
  id: 3,
  name: "Desa Sukapergi",
  slug: "sukapergi",
  code: "1101012003",
  domain: "sukapergi.id",
  active: false,
  tema: null,
  temaNama: null,
  pengguna: 0,
  nonaktifSejak: new Date(Date.now() - 100 * 86_400_000),
  adaEksporBerlaku: true,
};

describe("SuperAdminDesaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "super-1" });
    state.daftarTemaPlatform.mockResolvedValue([{ slug: "arunika", nama: "Arunika" }]);
    state.daftarPenetapanPaketPlatform.mockResolvedValue([
      { villageId: 1, planSlug: "dasar", planName: "Paket Dasar", planVersion: 1 },
    ]);
    state.daftarDesaSuperAdmin.mockResolvedValue([desaAktif, desaMasaTenggang, desaSiapPurge]);
  });

  it("menampilkan daftar desa beserta domain, status, tema, dan paket", async () => {
    state.ambilDesaSuperAdmin.mockResolvedValue({
      rows: [desaAktif, desaMasaTenggang, desaSiapPurge],
      total: 3,
      page: 1,
      pageSize: 20,
      pageCount: 1,
    });
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(html).toContain("Desa Sukamaju");
    expect(html).toContain("sukamaju.id");
    expect(html).toContain("Aktif");
    expect(html).toContain("Arunika");
    expect(html).toContain("Paket Dasar");
    expect(html).toContain('href="https://sukamaju.id"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain("Desa Sukamundur");
    expect(html).toContain("Nonaktif");
    expect(html).toContain("Purge dalam");
    expect(html).toContain("Desa Sukapergi");
    expect(html).toContain("Siap purge");
    expect(html).toContain('href="/super-admin/desa/tambah"');
    expect(html).toContain("Tambah desa");
  });

  it("menampilkan tombol Kelola dan Hapus sesuai kelayakan purge", async () => {
    state.ambilDesaSuperAdmin.mockResolvedValue({
      rows: [desaAktif, desaMasaTenggang, desaSiapPurge],
      total: 3,
      page: 1,
      pageSize: 20,
      pageCount: 1,
    });
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Aksi");
    // Setiap desa punya popup Kelola, tanpa halaman detail terpisah.
    expect(html).toContain("Kelola");
    expect(html).not.toContain("/super-admin/desa/sukamaju");
    expect(html).not.toContain("Ubah profil desa");
    // Domain utama tautan ke situs publik desa.
    expect(html).toContain('href="https://sukamundur.id"');
    expect(html).toContain('href="https://sukapergi.id"');
    // Hanya desa siap purge yang punya dialog Hapus (ketik slug).
    expect(html).toContain("Ketik slug desa: sukapergi");
    expect(html).not.toContain("Ketik slug desa: sukamaju");
    expect(html).not.toContain("Ketik slug desa: sukamundur");
    // Desa aktif dan masa tenggang: tombol Hapus nonaktif beserta alasannya.
    expect(html).toContain("Nonaktifkan desa dan tunggu masa tenggang 90 hari sebelum purge.");
    expect(html).toContain("Masa tenggang belum selesai: 80 hari lagi");
  });

  it("menampilkan keadaan kosong saat belum ada desa", async () => {
    state.ambilDesaSuperAdmin.mockResolvedValue({
      rows: [],
      total: 0,
      page: 1,
      pageSize: 20,
      pageCount: 1,
    });
    state.daftarPenetapanPaketPlatform.mockResolvedValue([]);
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Belum ada desa");
    expect(html).toContain("Tambah desa pertama");
    expect(html).not.toContain("Desa Sukamaju");
  });

  it("meneruskan kata kunci dan menampilkan keadaan tanpa hasil", async () => {
    state.ambilDesaSuperAdmin.mockResolvedValue({
      rows: [],
      total: 0,
      page: 1,
      pageSize: 20,
      pageCount: 1,
    });
    state.daftarPenetapanPaketPlatform.mockResolvedValue([]);
    const html = renderToStaticMarkup(
      await Page({ searchParams: Promise.resolve({ q: "tidak-ada" }) }),
    );

    expect(state.ambilDesaSuperAdmin).toHaveBeenCalledWith({
      page: undefined,
      search: "tidak-ada",
    });
    expect(html).toContain("Tidak ada hasil");
    expect(html).toContain("Bersihkan pencarian");
  });

  it("menampilkan ringkasan dan filter cepat dari seluruh desa", async () => {
    state.ambilDesaSuperAdmin.mockResolvedValue({
      rows: [desaAktif, desaMasaTenggang, desaSiapPurge],
      total: 3,
      page: 1,
      pageSize: 20,
      pageCount: 1,
    });
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Desa terdaftar");
    expect(html).toContain("Siap tayang");
    expect(html).toContain("1/3");
    expect(html).toContain('href="/super-admin/desa?status=tanpa-tema"');
    expect(html).toContain('href="/super-admin/desa?status=siap-purge"');
    expect(html).toContain('href="/super-admin/tema?desa=2"');
  });

  it("menyaring desa berdasarkan status tanpa kueri basis data berhalaman", async () => {
    const html = renderToStaticMarkup(
      await Page({ searchParams: Promise.resolve({ status: "siap-purge" }) }),
    );

    expect(state.ambilDesaSuperAdmin).not.toHaveBeenCalled();
    expect(html).toContain("Desa Sukapergi");
    expect(html).not.toContain("Desa Sukamundur");
    expect(html).toContain('aria-current="true"');
  });

  it("menampilkan keadaan tanpa hasil untuk filter status yang kosong", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([desaAktif]);
    const html = renderToStaticMarkup(
      await Page({ searchParams: Promise.resolve({ status: "nonaktif" }) }),
    );

    expect(html).toContain("Tidak ada hasil");
    expect(html).toContain("Nonaktif");
  });
});
