import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarDesaSuperAdmin: vi.fn(),
  daftarPenetapanPaketPlatform: vi.fn(),
  ubahProfilDesaAction: vi.fn(),
  purgeAction: vi.fn(),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
  daftarDesaSuperAdmin: state.daftarDesaSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/paket-langganan-use-cases", () => ({
  daftarPenetapanPaketPlatform: state.daftarPenetapanPaketPlatform,
}));

vi.mock("./actions", () => ({
  ubahProfilDesaAction: state.ubahProfilDesaAction,
  purgeAction: state.purgeAction,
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
  temaVersi: "1.0.0",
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
  temaVersi: null,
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
  temaVersi: null,
  pengguna: 0,
  nonaktifSejak: new Date(Date.now() - 100 * 86_400_000),
  adaEksporBerlaku: true,
};

describe("SuperAdminDesaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "super-1" });
    state.daftarPenetapanPaketPlatform.mockResolvedValue([
      { villageId: 1, planSlug: "dasar", planName: "Paket Dasar", planVersion: 1 },
    ]);
  });

  it("menampilkan daftar desa beserta domain, status, tema, dan paket", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([desaAktif, desaMasaTenggang, desaSiapPurge]);
    const html = renderToStaticMarkup(await Page());

    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(html).toContain("Desa Sukamaju");
    expect(html).toContain("sukamaju.id");
    expect(html).toContain("Aktif");
    expect(html).toContain("Arunika");
    expect(html).toContain("Paket Dasar");
    expect(html).toContain('href="/super-admin/desa/1"');
    expect(html).toContain("Desa Sukamundur");
    expect(html).toContain("Nonaktif");
    expect(html).toContain("Purge dalam");
    expect(html).toContain("Desa Sukapergi");
    expect(html).toContain("Siap purge");
    expect(html).toContain('href="/super-admin/desa/tambah"');
    expect(html).toContain("Tambah desa");
  });

  it("menampilkan kolom aksi Ubah di tiap baris dan Hapus sesuai kelayakan purge", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([desaAktif, desaMasaTenggang, desaSiapPurge]);
    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Aksi");
    // Dialog "Ubah profil" ada untuk ketiga desa, terisi data barisnya.
    expect(html.match(/Ubah profil desa/g)).toHaveLength(3);
    expect(html).toContain('value="Desa Sukamaju"');
    expect(html).toContain('value="Kecamatan A"');
    // Hanya desa siap purge yang punya dialog Hapus (ketik slug).
    expect(html).toContain("Ketik slug desa: sukapergi");
    expect(html).not.toContain("Ketik slug desa: sukamaju");
    expect(html).not.toContain("Ketik slug desa: sukamundur");
    // Desa aktif dan masa tenggang: tombol Hapus nonaktif beserta alasannya.
    expect(html).toContain("Nonaktifkan desa dan tunggu masa tenggang 90 hari sebelum purge.");
    expect(html).toContain("Masa tenggang belum selesai: 80 hari lagi");
  });

  it("menampilkan keadaan kosong saat belum ada desa", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([]);
    state.daftarPenetapanPaketPlatform.mockResolvedValue([]);
    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Belum ada desa");
    expect(html).toContain("Tambah desa pertama");
    expect(html).not.toContain("Desa Sukamaju");
  });
});
