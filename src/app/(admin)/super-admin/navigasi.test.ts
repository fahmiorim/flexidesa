import { describe, expect, it } from "vitest";

import { AKSI_CEPAT, navigasiAktif, remahRoti, semuaItemNavigasi } from "./navigasi";

describe("navigasi super admin", () => {
  it("menyusun remah roti dari path", () => {
    expect(remahRoti("/super-admin")).toEqual([
      { href: "/super-admin", label: "Super Admin" },
      { href: "/super-admin", label: "Ringkasan" },
    ]);
    expect(remahRoti("/super-admin/desa/tambah").map((item) => item.label)).toEqual([
      "Super Admin",
      "Desa / Tenant",
      "Tambah",
    ]);
  });

  it("menandai menu aktif tanpa membuat Ringkasan selalu aktif", () => {
    expect(navigasiAktif("/super-admin/desa/tambah", "/super-admin/desa")).toBe(true);
    expect(navigasiAktif("/super-admin/desa", "/super-admin")).toBe(false);
    expect(navigasiAktif("/super-admin/desa-lain", "/super-admin/desa")).toBe(false);
  });

  it("setiap aksi cepat mengarah ke halaman konsol yang ada", () => {
    const halaman = semuaItemNavigasi().map((item) => item.href);
    for (const aksi of AKSI_CEPAT) {
      const dasar = aksi.href.split("?")[0]!;
      expect(halaman.some((href) => dasar === href || dasar.startsWith(`${href}/`))).toBe(true);
    }
  });
});
