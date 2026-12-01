import { describe, expect, it } from "vitest";

import {
  grupMenuPlatform,
  MENU_PLATFORM,
  menuPlatformAktif,
  submenuPlatformAktif,
} from "./menu-platform";

describe("menuPlatformAktif", () => {
  it("hanya menandai Ringkasan aktif tepat di /super-admin", () => {
    expect(menuPlatformAktif("/super-admin", "/super-admin")).toBe(true);
    expect(menuPlatformAktif("/super-admin", "/super-admin/desa")).toBe(false);
  });

  it("menandai halaman menu aktif pada sub-rutenya", () => {
    expect(menuPlatformAktif("/super-admin/domain", "/super-admin/domain")).toBe(true);
    expect(menuPlatformAktif("/super-admin/domain", "/super-admin/domain/12")).toBe(true);
    expect(menuPlatformAktif("/super-admin/desa", "/super-admin/domain")).toBe(false);
  });

  it("memisahkan menu Desa dan Domain", () => {
    expect(menuPlatformAktif("/super-admin/desa", "/super-admin/desa")).toBe(true);
    expect(menuPlatformAktif("/super-admin/desa", "/super-admin/desa/tambah")).toBe(true);
    expect(menuPlatformAktif("/super-admin/desa", "/super-admin/desa-lain")).toBe(false);
    expect(menuPlatformAktif("/super-admin/desa", "/super-admin/domain")).toBe(false);
    expect(menuPlatformAktif("/super-admin/desa", "/super-admin/domain/12")).toBe(false);
  });

  it("tidak salah mencocokkan prefiks yang mirip", () => {
    expect(menuPlatformAktif("/super-admin/audit", "/super-admin/audit-lain")).toBe(false);
  });
});

describe("submenuPlatformAktif", () => {
  const anak = [
    { href: "/super-admin/domain", label: "Daftar Domain" },
    { href: "/super-admin/domain/tambah", label: "Tambah Domain" },
  ];

  it("memilih submenu paling spesifik", () => {
    expect(submenuPlatformAktif(anak, "/super-admin/domain/tambah")).toBe(
      "/super-admin/domain/tambah",
    );
    expect(submenuPlatformAktif(anak, "/super-admin/domain/12")).toBe("/super-admin/domain");
    expect(submenuPlatformAktif(anak, "/super-admin/domain")).toBe("/super-admin/domain");
  });

  it("tidak menandai submenu pada halaman di luar prefiksnya", () => {
    expect(submenuPlatformAktif(anak, "/super-admin/audit")).toBeNull();
  });
});

describe("MENU_PLATFORM", () => {
  it("memuat tujuh menu konsol dengan tautan unik", () => {
    expect(MENU_PLATFORM).toHaveLength(7);
    expect(new Set(MENU_PLATFORM.map((item) => item.href)).size).toBe(7);
    expect(MENU_PLATFORM[0]?.href).toBe("/super-admin");
    expect(MENU_PLATFORM.every((item) => item.href.startsWith("/super-admin"))).toBe(true);
    expect(MENU_PLATFORM.map((item) => item.href)).toEqual([
      "/super-admin",
      "/super-admin/desa",
      "/super-admin/domain",
      "/super-admin/tema",
      "/super-admin/pengguna",
      "/super-admin/audit",
      "/super-admin/sistem",
    ]);
  });

  it("memberi grup berlabel pada setiap item", () => {
    expect(MENU_PLATFORM.every((item) => item.grup.trim().length > 0)).toBe(true);
  });

  it("tidak memakai submenu: konsol sengaja ramping", () => {
    expect(MENU_PLATFORM.every((item) => item.submenu === undefined)).toBe(true);
  });

  it("menautkan Desa ke halaman desa tanpa mencampurnya dengan domain", () => {
    const desa = MENU_PLATFORM.find((item) => item.href === "/super-admin/desa");
    const domain = MENU_PLATFORM.find((item) => item.href === "/super-admin/domain");

    expect(desa?.label).toBe("Desa");
    expect(desa?.ruteTambahan).toBeUndefined();
    expect(domain?.label).toBe("Domain");
    expect(domain?.grup).toBe(desa?.grup);
    expect(MENU_PLATFORM.some((item) => item.href === "/super-admin/domain/tambah")).toBe(false);
  });

  it("tidak lagi memuat menu paket, keamanan akun, dan kesehatan terpisah", () => {
    expect(MENU_PLATFORM.some((item) => item.href.startsWith("/super-admin/paket"))).toBe(false);
    expect(MENU_PLATFORM.some((item) => item.href === "/super-admin/keamanan")).toBe(false);
    expect(MENU_PLATFORM.some((item) => item.href === "/super-admin/kesehatan")).toBe(false);
    expect(MENU_PLATFORM.some((item) => item.href === "/super-admin/backup")).toBe(false);
  });
});

describe("grupMenuPlatform", () => {
  it("mengelompokkan menu sesuai urutan tanpa kehilangan item", () => {
    const grup = grupMenuPlatform();

    expect(grup.map((kelompok) => kelompok.grup)).toEqual([
      "Ringkasan",
      "Desa",
      "Katalog",
      "Akses",
      "Sistem",
    ]);
    expect(grup.flatMap((kelompok) => kelompok.item)).toHaveLength(MENU_PLATFORM.length);
  });
});
