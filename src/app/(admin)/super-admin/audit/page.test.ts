import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const state = vi.hoisted(() => ({
  ambilAuditPlatform: vi.fn(),
  daftarDesaSuperAdmin: vi.fn(),
  requireSuperAdmin: vi.fn(),
}));

vi.mock("@/components/shell/page-heading", () => ({
  PageHeading: ({
    judul,
    isiJudul,
    aksi,
  }: {
    judul?: React.ReactNode;
    isiJudul?: React.ReactNode;
    aksi?: React.ReactNode;
  }) => createElement(Fragment, null, isiJudul ?? judul, aksi),
}));

vi.mock("@/features/multi-desa/application/audit-platform-use-cases", () => ({
  ambilAuditPlatform: state.ambilAuditPlatform,
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  daftarDesaSuperAdmin: state.daftarDesaSuperAdmin,
  requireSuperAdmin: state.requireSuperAdmin,
}));

const barisUji = [
  {
    id: 1,
    villageId: 2,
    actorId: "user-1",
    actorName: "Admin Uji",
    event: "auth.login.success",
    resource: "sesi",
    resourceId: null,
    ipAddress: "192.0.2.10",
    userAgent: null,
    details: null,
    createdAt: new Date("2026-12-01T10:30:00"),
    villageName: "Desa Uji",
  },
  {
    id: 2,
    villageId: null,
    actorId: null,
    actorName: null,
    event: "database.backup",
    resource: "basis data",
    resourceId: "utama",
    ipAddress: null,
    userAgent: null,
    details: null,
    createdAt: new Date("2026-12-01T11:00:00"),
    villageName: null,
  },
];

const desaUji = [{ id: 2, name: "Desa Uji" }];

describe("SuperAdminAuditPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({} as never);
    state.daftarDesaSuperAdmin.mockResolvedValue(desaUji as never);
    state.ambilAuditPlatform.mockResolvedValue({
      rows: barisUji,
      total: 2,
      page: 1,
      pageSize: 25,
      pageCount: 1,
    });
  });

  it("menampilkan tabel audit beserta filter dan tautan ekspor", async () => {
    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(state.ambilAuditPlatform).toHaveBeenCalledWith({
      page: undefined,
      search: "",
      desa: "",
      event: "",
    });
    expect(html).toContain("Audit");
    expect(html).toContain("Admin Uji");
    expect(html).toContain("Login berhasil");
    expect(html).toContain("auth.login.success");
    expect(html).toContain("Desa Uji");
    expect(html).toContain("192.0.2.10");
    expect(html).toContain("sesi");
    expect(html).toContain("Backup basis data");
    expect(html).toContain("Platform");
    expect(html).toContain("Sistem");
    expect(html).toContain("2 peristiwa");
    expect(html).toContain("Desa");
    expect(html).toContain("Peristiwa");
    expect(html).toContain("Unduh CSV");
    expect(html).toContain('href="/super-admin/audit/ekspor"');
  });

  it("meneruskan filter ke use case dan tautan ekspor", async () => {
    const html = renderToStaticMarkup(
      await Page({
        searchParams: Promise.resolve({ q: "login", desa: "2", event: "auth.login.success" }),
      }),
    );

    expect(state.ambilAuditPlatform).toHaveBeenCalledWith({
      page: undefined,
      search: "login",
      desa: "2",
      event: "auth.login.success",
    });
    expect(html).toContain(
      'href="/super-admin/audit/ekspor?q=login&amp;desa=2&amp;event=auth.login.success"',
    );
    expect(html).toContain("Bersihkan");
  });

  it("menampilkan keadaan kosong saat tidak ada peristiwa", async () => {
    state.ambilAuditPlatform.mockResolvedValue({
      rows: [],
      total: 0,
      page: 1,
      pageSize: 25,
      pageCount: 1,
    });

    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({}) }));

    expect(html).toContain("Tidak ada hasil");
    expect(html).toContain("Belum ada peristiwa audit yang tercatat.");
    expect(html).not.toContain("Admin Uji");
  });

  it("menawarkan pembersihan filter saat hasil kosong karena filter", async () => {
    state.ambilAuditPlatform.mockResolvedValue({
      rows: [],
      total: 0,
      page: 1,
      pageSize: 25,
      pageCount: 1,
    });

    const html = renderToStaticMarkup(await Page({ searchParams: Promise.resolve({ desa: "2" }) }));

    expect(html).toContain("Tidak ada peristiwa yang cocok dengan kombinasi filter saat ini.");
    expect(html).toContain("Bersihkan filter");
  });
});
