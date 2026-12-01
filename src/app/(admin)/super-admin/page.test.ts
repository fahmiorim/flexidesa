import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { forbidden as buatKesalahanForbidden, unauthenticated } from "@/lib/errors";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarDesaSuperAdmin: vi.fn(),
  daftarSemuaDomain: vi.fn(),
  daftarPenggunaPlatform: vi.fn(),
  ambilKesehatanPlatform: vi.fn(),
  ambilAuditPlatform: vi.fn(),
  redirect: vi.fn((tujuan: string) => {
    throw Object.assign(new Error("NEXT_REDIRECT"), {
      digest: `NEXT_REDIRECT;replace;${tujuan};307;`,
    });
  }),
  forbidden: vi.fn(() => {
    throw Object.assign(new Error("NEXT_HTTP_ERROR_FALLBACK;403"), {
      digest: "NEXT_HTTP_ERROR_FALLBACK;403",
    });
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: state.redirect,
  forbidden: state.forbidden,
  usePathname: () => "/super-admin",
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
  daftarDesaSuperAdmin: state.daftarDesaSuperAdmin,
}));

// Halaman memuat domain, pengguna platform, kesehatan, dan audit lewat use
// case terpisah; tanpa mock ini test akan menyentuh database sungguhan.
vi.mock("@/features/multi-desa/application/kelola-desa-use-cases", () => ({
  daftarSemuaDomain: state.daftarSemuaDomain,
}));

vi.mock("@/features/multi-desa/application/pengguna-platform-use-cases", () => ({
  daftarPenggunaPlatform: state.daftarPenggunaPlatform,
}));

vi.mock("@/features/multi-desa/application/kesehatan-platform-use-cases", () => ({
  ambilKesehatanPlatform: state.ambilKesehatanPlatform,
}));

vi.mock("@/features/multi-desa/application/audit-platform-use-cases", () => ({
  ambilAuditPlatform: state.ambilAuditPlatform,
}));

const desa = [
  {
    id: 1,
    name: "Desa Sukamaju",
    slug: "sukamaju",
    code: "1207012001",
    domain: "sukamaju.example.id",
    district: "Cibadak",
    regency: "Sukabumi",
    active: true,
    kuotaMediaMb: 100,
    tema: "arunika",
    temaNama: "Arunika",
    temaVersi: "1.0.0",
    pengguna: 4,
    penduduk: 120,
    jenisSurat: 3,
    createdAt: new Date("2026-01-01"),
    nonaktifSejak: null,
    purgedAt: null,
    adaEksporBerlaku: false,
  },
  {
    id: 2,
    name: "Desa Mekarsari",
    slug: "mekarsari",
    code: "1207012002",
    domain: null,
    district: "Cibadak",
    regency: "Sukabumi",
    active: false,
    kuotaMediaMb: null,
    tema: null,
    temaNama: null,
    temaVersi: null,
    pengguna: 3,
    penduduk: 80,
    jenisSurat: 1,
    createdAt: new Date("2026-01-15"),
    nonaktifSejak: new Date("2026-02-01"),
    purgedAt: null,
    adaEksporBerlaku: false,
  },
];

const domain = [
  {
    id: 1,
    villageId: 1,
    domain: "sukamaju.example.id",
    isPrimary: true,
    createdAt: new Date("2026-01-02"),
  },
  {
    id: 2,
    villageId: 1,
    domain: "www.sukamaju.example.id",
    isPrimary: false,
    createdAt: new Date("2026-01-03"),
  },
];

const penggunaPlatform = [
  {
    id: "platform-1",
    name: "Operator Satu",
    email: "operator@example.id",
    username: "operator",
    roleName: "Super Admin",
    roleSlug: "super-admin",
    active: true,
    mustChangePin: false,
    lastLoginAt: new Date("2026-02-09"),
    createdAt: new Date("2026-01-01"),
    sesiAktif: 1,
  },
  {
    id: "platform-2",
    name: "Operator Dua",
    email: "operator2@example.id",
    username: "operator2",
    roleName: "Super Admin",
    roleSlug: "super-admin",
    active: false,
    mustChangePin: false,
    lastLoginAt: null,
    createdAt: new Date("2026-01-05"),
    sesiAktif: 0,
  },
];

const kesehatanSehat = {
  basisData: { terhubung: true, latensiMs: 12, error: null },
  tenant: { total: 2, aktif: 1, nonaktif: 1, siapPurge: 0, tanpaDomain: 1, tanpaTema: 1 },
  domain: {
    total: 2,
    sslAktif: 2,
    sslSegeraExpired: 0,
    sslBermasalah: 0,
    sslBelumDiperiksa: 0,
    dnsNormal: 2,
    dnsBermasalah: 0,
    dnsBelumDiperiksa: 0,
  },
  integrasi: { baseDomain: "example.id", emailAktif: true, tteAktif: false },
  perhatian: [],
  kuota: [],
};

function barisAudit(
  id: number,
  actorName: string | null,
  event: string,
  villageName: string | null,
) {
  return {
    id,
    villageId: villageName === null ? null : 1,
    actorId: "platform-1",
    actorName,
    event,
    resource: "villages",
    resourceId: "1",
    ipAddress: null,
    userAgent: null,
    details: null,
    createdAt: new Date("2026-02-10"),
    villageName,
  };
}

const auditEnamBaris = {
  rows: [
    barisAudit(1, "Aktor Satu", "auth.login.success", "Desa Sukamaju"),
    barisAudit(2, "Aktor Dua", "database.backup", null),
    barisAudit(3, "Aktor Tiga", "surat.create", "Desa Sukamaju"),
    barisAudit(4, "Aktor Empat", "auth.login.failure", "Desa Mekarsari"),
    barisAudit(5, "Aktor Lima", "database.restore", null),
    barisAudit(6, "Aktor Keenam", "surat.verify", "Desa Sukamaju"),
  ],
  total: 6,
  page: 1,
  pageSize: 25,
  pageCount: 1,
};

function aturDataNormal() {
  state.requireSuperAdmin.mockResolvedValue({ id: "platform-1", villageId: null });
  state.daftarDesaSuperAdmin.mockResolvedValue(desa);
  state.daftarSemuaDomain.mockResolvedValue(domain);
  state.daftarPenggunaPlatform.mockResolvedValue(penggunaPlatform);
  state.ambilKesehatanPlatform.mockResolvedValue(kesehatanSehat);
  state.ambilAuditPlatform.mockResolvedValue(auditEnamBaris);
}

async function muatHalaman() {
  const { default: SuperAdminPage } = await import("./page");
  // Halaman adalah async server component; render pohon yang sudah resolve.
  return renderToStaticMarkup(await SuperAdminPage());
}

describe("SuperAdminPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menampilkan halaman 403 tanpa memuat data untuk Admin Desa", async () => {
    state.requireSuperAdmin.mockRejectedValue(
      buatKesalahanForbidden("Hanya super admin yang boleh mengelola desa."),
    );
    const { default: SuperAdminPage } = await import("./page");

    await expect(SuperAdminPage()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;403");
    expect(state.forbidden).toHaveBeenCalledOnce();
    expect(state.redirect).not.toHaveBeenCalled();
    expect(state.daftarDesaSuperAdmin).not.toHaveBeenCalled();
    expect(state.ambilKesehatanPlatform).not.toHaveBeenCalled();
    expect(state.ambilAuditPlatform).not.toHaveBeenCalled();
  });

  it("mengalihkan pengguna tanpa sesi ke halaman masuk admin", async () => {
    state.requireSuperAdmin.mockRejectedValue(unauthenticated());
    const { default: SuperAdminPage } = await import("./page");

    await expect(SuperAdminPage()).rejects.toThrow("NEXT_REDIRECT");
    expect(state.redirect).toHaveBeenCalledWith("/masuk-admin");
    expect(state.forbidden).not.toHaveBeenCalled();
    expect(state.daftarDesaSuperAdmin).not.toHaveBeenCalled();
  });

  it("menampilkan statistik, kesehatan, dan aktivitas terbaru", async () => {
    aturDataNormal();
    const html = await muatHalaman();

    expect(html).toContain("Ringkasan");
    expect(html).toContain("Desa");
    expect(html).toContain("Total domain");
    expect(html).toContain("Pengguna platform");
    expect(html).toContain("Pengguna desa");
    expect(html).toContain("1 aktif");
    expect(html).toContain("1 domain utama");
    expect(html).toContain("di 2 desa");
    expect(html).toContain('text-3xl font-bold tracking-tight text-slate-900">7</p>');

    expect(html).toContain("Kesehatan platform");
    expect(html).toContain("Terhubung");
    expect(html).toContain("12 ms");
    expect(html).toContain("SSL aktif");
    expect(html).toContain("2 / 2");
    expect(html).toContain("DNS normal");
    expect(html).toContain("Semua sertifikat aktif");

    expect(html).toContain("Aktivitas terbaru");
    expect(html).toContain("Login berhasil");
    expect(html).toContain("Backup basis data");
    expect(html).toContain("Aktor Satu");
    expect(html).toContain("Desa Sukamaju");
    expect(html).toContain("Platform");
    expect(html).toContain("10 Februari 2026");
    expect(html).toContain('href="/super-admin/audit"');
  });

  it("hanya menampilkan lima aktivitas terbaru", async () => {
    aturDataNormal();
    const html = await muatHalaman();

    expect(html).toContain("Aktor Lima");
    expect(html).not.toContain("Aktor Keenam");
  });

  it("menampilkan keadaan kosong saat belum ada aktivitas", async () => {
    aturDataNormal();
    state.ambilAuditPlatform.mockResolvedValue({
      rows: [],
      total: 0,
      page: 1,
      pageSize: 25,
      pageCount: 1,
    });
    const html = await muatHalaman();

    expect(html).toContain("Belum ada aktivitas tercatat");
    // Kolom "Aktor" hanya ada pada tabel aktivitas; kartu "Perlu perhatian"
    // tetap menampilkan tabelnya sendiri dari data desa fixture.
    expect(html).not.toContain("Aktor");
  });

  it("menandai kondisi bermasalah pada kartu kesehatan", async () => {
    aturDataNormal();
    state.ambilKesehatanPlatform.mockResolvedValue({
      ...kesehatanSehat,
      basisData: { terhubung: false, latensiMs: null, error: "koneksi ditolak" },
      domain: {
        ...kesehatanSehat.domain,
        sslAktif: 1,
        sslBermasalah: 1,
        dnsNormal: 1,
        dnsBermasalah: 1,
      },
    });
    const html = await muatHalaman();

    expect(html).toContain("Gagal");
    expect(html).toContain("koneksi ditolak");
    expect(html).toContain("1 bermasalah");
  });

  it("menampilkan panel Perlu perhatian dengan tautan tindakan", async () => {
    // Tanggal relatif terhadap hari ini agar status retensi deterministik:
    // 10 hari nonaktif = masa tenggang, 100 hari = siap purge (batas 90 hari).
    const sekarang = Date.now();
    const sehari = 24 * 60 * 60 * 1000;
    const desaPerhatian = [
      {
        ...desa[0],
        id: 10,
        name: "Desa Tanpa Domain",
        domain: null,
        tema: null,
        temaNama: null,
        temaVersi: null,
        active: true,
        nonaktifSejak: null,
        purgedAt: null,
      },
      {
        ...desa[0],
        id: 11,
        name: "Desa Nonaktif",
        active: false,
        nonaktifSejak: new Date(sekarang - 10 * sehari),
        purgedAt: null,
      },
      {
        ...desa[0],
        id: 12,
        name: "Desa Siap Purge",
        active: false,
        nonaktifSejak: new Date(sekarang - 100 * sehari),
        purgedAt: null,
      },
      {
        ...desa[0],
        id: 13,
        name: "Desa Sehat",
        active: true,
        nonaktifSejak: null,
        purgedAt: null,
      },
    ];
    const domainPerhatian = [
      { ...domain[0], id: 5, villageId: 11, domain: "nonaktif.example.id" },
      { ...domain[0], id: 6, villageId: 13, domain: "sehat.example.id" },
    ];

    aturDataNormal();
    state.daftarDesaSuperAdmin.mockResolvedValue(desaPerhatian);
    state.daftarSemuaDomain.mockResolvedValue(domainPerhatian);
    state.ambilKesehatanPlatform.mockResolvedValue({
      ...kesehatanSehat,
      perhatian: [
        {
          kunci: "ssl",
          judul: "1 domain bermasalah SSL",
          keterangan: "Sertifikat tidak aktif.",
          href: "/super-admin/domain",
          aksi: "Periksa domain",
        },
      ],
    });
    const html = await muatHalaman();

    expect(html).toContain("Perlu perhatian");
    expect(html).toContain("1 desa siap di-purge");
    expect(html).toContain("2 desa nonaktif");
    expect(html).toContain("2 desa tanpa domain");
    expect(html).toContain("1 desa tanpa tema");
    expect(html).toContain("1 domain bermasalah SSL");
    expect(html).toContain("Desa Tanpa Domain");
    expect(html).toContain("Desa Nonaktif");
    expect(html).toContain("Desa Siap Purge");
    expect(html).not.toContain("Desa Sehat");
    expect(html).toContain('href="/super-admin/desa"');
    expect(html).toContain('href="/super-admin/domain"');
    expect(html).toContain('href="/super-admin/tema"');
  });

  it("menampilkan keadaan kosong bila tidak ada yang perlu perhatian", async () => {
    const desaSehatSaja = [
      {
        ...desa[0],
        id: 20,
        name: "Desa Sehat",
        active: true,
        nonaktifSejak: null,
        purgedAt: null,
      },
    ];
    const domainSehatSaja = [
      { ...domain[0], id: 5, villageId: 20, domain: "sehat.example.id", isPrimary: true },
    ];

    aturDataNormal();
    state.daftarDesaSuperAdmin.mockResolvedValue(desaSehatSaja);
    state.daftarSemuaDomain.mockResolvedValue(domainSehatSaja);
    state.ambilKesehatanPlatform.mockResolvedValue({
      ...kesehatanSehat,
      tenant: { total: 1, aktif: 1, nonaktif: 0, siapPurge: 0, tanpaDomain: 0, tanpaTema: 0 },
      perhatian: [],
    });
    const html = await muatHalaman();

    expect(html).toContain("Perlu perhatian");
    expect(html).toContain("Tidak ada temuan yang memerlukan perhatian saat ini.");
    expect(html).not.toContain("tanpa domain");
    expect(html).not.toContain("tanpa tema");
    expect(html).not.toContain("desa nonaktif");
    expect(html).not.toContain("siap di-purge");
  });
});
