import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { forbidden as buatKesalahanForbidden } from "@/lib/errors";

const state = vi.hoisted(() => ({
  pastikanSuperAdmin: vi.fn(),
  ambilKesehatanPlatform: vi.fn(),
  getKonfigurasiPlatform: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
  forbidden: vi.fn(),
}));

vi.mock("../guard", () => ({ pastikanSuperAdmin: state.pastikanSuperAdmin }));

vi.mock("@/features/multi-desa/application/kesehatan-platform-use-cases", () => ({
  ambilKesehatanPlatform: state.ambilKesehatanPlatform,
}));

vi.mock("@/features/multi-desa/application/platform-info-use-cases", () => ({
  getKonfigurasiPlatform: state.getKonfigurasiPlatform,
}));

const dasar = {
  basisData: { terhubung: true, latensiMs: 4, error: null },
  tenant: { total: 4, aktif: 3, nonaktif: 1, siapPurge: 1, tanpaDomain: 1, tanpaTema: 2 },
  domain: {
    total: 3,
    sslAktif: 1,
    sslSegeraExpired: 1,
    sslBermasalah: 1,
    sslBelumDiperiksa: 0,
    dnsNormal: 2,
    dnsBermasalah: 1,
    dnsBelumDiperiksa: 0,
  },
  integrasi: { baseDomain: "flexidesa.test", emailAktif: true, tteAktif: false },
  kuota: [
    { villageId: 1, nama: "Desa Satu", quotaMb: 100, usedBytes: 50 * 1024 * 1024, persen: 50 },
  ],
  perhatian: [
    {
      kunci: "ssl",
      judul: "1 domain bermasalah SSL",
      keterangan: "Sertifikat tidak aktif.",
      href: "/super-admin/domain",
      aksi: "Periksa domain",
    },
  ],
};

describe("SuperAdminKesehatanPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.pastikanSuperAdmin.mockResolvedValue({ id: "platform-1", villageId: null });
    state.ambilKesehatanPlatform.mockResolvedValue(dasar);
    state.getKonfigurasiPlatform.mockResolvedValue({
      appUrl: "https://flexidesa.test",
      baseDomain: "flexidesa.test",
      trustProxy: false,
      emailAktif: true,
      tteAktif: false,
      tteAllowedHosts: [],
      retensi: { masaTenggangHari: 90, umurEksporHari: 30, retensiAuditBulan: 12 },
    });
  });

  // Timeout longgar: impor halaman menarik rantai use case yang berat dan
  // dapat melampaui 5 detik saat seluruh suite berjalan paralel.
  it("menolak pengguna yang bukan pengelola platform sebelum membaca status", async () => {
    state.pastikanSuperAdmin.mockRejectedValue(
      buatKesalahanForbidden("Hanya super admin yang boleh mengelola desa."),
    );
    const { default: Page } = await import("./page");

    await expect(Page({ searchParams: Promise.resolve({}) })).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
    expect(state.ambilKesehatanPlatform).not.toHaveBeenCalled();
  }, 20000);

  it("menampilkan koneksi, sebaran SSL/DNS, dan temuan nyata", async () => {
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Kesehatan Sistem");
    expect(html).toContain("Terhubung");
    expect(html).toContain("1/3");
    expect(html).toContain("Sertifikat SSL");
    expect(html).toContain("Segera kedaluwarsa");
    expect(html).toContain("Status DNS");
    expect(html).toContain("1 domain bermasalah SSL");
    expect(html).toContain("flexidesa.test");
    expect(html).toContain("Konfigurasi aktif");
    expect(html).toContain("Nonaktif");
  });

  it("menyatakan temuan kosong bila semuanya sehat", async () => {
    state.ambilKesehatanPlatform.mockResolvedValue({ ...dasar, perhatian: [] });
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Tidak ada temuan");
  });

  it("menyatakan basis data gagal beserta pesannya", async () => {
    state.ambilKesehatanPlatform.mockResolvedValue({
      ...dasar,
      basisData: { terhubung: false, latensiMs: null, error: "Koneksi ditolak" },
      perhatian: [],
    });
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Gagal");
    expect(html).toContain("Koneksi ditolak");
  });

  it("menjelaskan batasan laporan tanpa klaim berlebih", async () => {
    const { default: Page } = await import("./page");

    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Batasan laporan ini");
    expect(html).toContain("Kuota media tenant");
    expect(html).toContain("Desa Satu");
    expect(html).toContain("Tidak ada pemantauan otomatis terjadwal");
  });
});
