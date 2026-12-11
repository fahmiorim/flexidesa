import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { notFound as buatNotFound } from "@/lib/errors";

import Page from "./page";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  ambilDetailTenantBerdasarkanSlug: vi.fn(),
  statusLifecycleDesa: vi.fn(),
  daftarTemplateWebsite: vi.fn(),
  buatDesaAction: vi.fn(),
  ubahStatusAction: vi.fn(),
  ubahKuotaAction: vi.fn(),
  ubahProfilDesaAction: vi.fn(),
  gantiTemaDesaAction: vi.fn(),
  resetAdminAction: vi.fn(),
  masukSebagaiAdminAction: vi.fn(),
  masukSebagaiAdminFormAction: vi.fn(),
  eksporDataAction: vi.fn(),
  purgeAction: vi.fn(),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/tenant-detail-use-cases", () => ({
  ambilDetailTenantBerdasarkanSlug: state.ambilDetailTenantBerdasarkanSlug,
}));

vi.mock("@/features/multi-desa/application/lifecycle-desa-use-cases", () => ({
  statusLifecycleDesa: state.statusLifecycleDesa,
}));

vi.mock("@/features/multi-desa/application/template-website-use-cases", () => ({
  daftarTemplateWebsite: state.daftarTemplateWebsite,
}));

vi.mock("../actions", () => ({
  eksporDataAction: state.eksporDataAction,
  gantiTemaDesaAction: state.gantiTemaDesaAction,
  masukSebagaiAdminAction: state.masukSebagaiAdminAction,
  masukSebagaiAdminFormAction: state.masukSebagaiAdminFormAction,
  purgeAction: state.purgeAction,
  resetAdminAction: state.resetAdminAction,
  ubahKuotaAction: state.ubahKuotaAction,
  ubahProfilDesaAction: state.ubahProfilDesaAction,
  ubahStatusAction: state.ubahStatusAction,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

vi.mock("@/components/shell/page-heading", () => ({
  PageHeading: ({ isiJudul, aksi }: { isiJudul?: React.ReactNode; aksi?: React.ReactNode }) => [
    isiJudul,
    aksi,
  ],
}));

const desa = {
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
  pengguna: 1,
  penduduk: 1234,
  jenisSurat: 12,
  createdAt: new Date("2026-01-05T00:00:00Z"),
  nonaktifSejak: null,
  purgedAt: null,
  adaEksporBerlaku: false,
};

const detailAktif = {
  desa,
  statusRetensi: "aktif",
  hariMenujuPurge: null,
  domain: [
    {
      id: 10,
      villageId: 1,
      domain: "sukamaju.id",
      isPrimary: true,
      createdAt: new Date("2026-01-05T00:00:00Z"),
    },
  ],
  paket: { slug: "dasar", nama: "Paket Dasar", versi: 1 },
  pengguna: [
    {
      id: "u-1",
      name: "Admin Desa",
      email: "admin@sukamaju.id",
      username: "admin",
      villageId: 1,
      villageName: "Desa Sukamaju",
      villageSlug: "sukamaju",
      roleName: "Administrator",
      roleSlug: "administrator",
      active: true,
      mustChangePin: false,
      lastLoginAt: new Date("2026-11-01T00:00:00Z"),
      createdAt: new Date("2026-01-05T00:00:00Z"),
      sesiAktif: 1,
    },
  ],
  audit: {
    rows: [
      {
        id: 1,
        villageId: 1,
        actorId: "a-1",
        actorName: "Super Admin",
        event: "desa.status",
        resource: "villages",
        resourceId: "1",
        ipAddress: null,
        userAgent: null,
        details: null,
        createdAt: new Date("2026-11-20T00:00:00Z"),
        villageName: "Desa Sukamaju",
      },
    ],
    total: 1,
    page: 1,
    pageSize: 25,
    pageCount: 1,
  },
};

const lifecycleAktif = {
  id: 1,
  name: "Desa Sukamaju",
  slug: "sukamaju",
  domain: "sukamaju.id",
  status: "aktif",
  hariMenujuPurge: null,
  nonaktifSejak: null,
  purgedAt: null,
  adaEksporBerlaku: false,
};

const templateTerbit = [
  { id: 1, slug: "arunika", name: "Arunika", version: "1.0.0", status: "published" },
  { id: 2, slug: "arunika", name: "Arunika", version: "2.0.0", status: "published" },
  { id: 3, slug: "draf-tema", name: "Draf Tema", version: "0.1.0", status: "draft" },
];

const nonaktifSejak = new Date(Date.now() - 100 * 86_400_000);

const detailSiapPurge = {
  ...detailAktif,
  desa: { ...desa, active: false, tema: null, temaNama: null, temaVersi: null, nonaktifSejak },
  statusRetensi: "siap-purge",
  hariMenujuPurge: 0,
};

const lifecycleSiapPurge = {
  ...lifecycleAktif,
  status: "siap-purge",
  hariMenujuPurge: 0,
  nonaktifSejak,
  adaEksporBerlaku: true,
};

describe("SuperAdminDetailDesaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "super-1" });
    state.daftarTemplateWebsite.mockResolvedValue(templateTerbit);
  });

  it("menampilkan profil, domain, pengguna, dan aktivitas desa aktif", async () => {
    state.ambilDetailTenantBerdasarkanSlug.mockResolvedValue(detailAktif);
    state.statusLifecycleDesa.mockResolvedValue(lifecycleAktif);
    const html = renderToStaticMarkup(
      await Page({ params: Promise.resolve({ slug: "sukamaju" }) }),
    );

    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(state.ambilDetailTenantBerdasarkanSlug).toHaveBeenCalledWith("sukamaju");
    expect(html).toContain("Desa Sukamaju");
    expect(html).toContain("sukamaju.id");
    expect(html).toContain("Lihat situs publik");
    expect(html).toContain('href="https://sukamaju.id"');
    expect(html).toContain("Paket Dasar (v1)");
    expect(html).toContain("Arunika (v1.0.0)");
    expect(html).toContain("Ubah status");
    expect(html).toContain("Ubah kuota");
    expect(html).toContain("Ubah profil");
    expect(html).toContain("Ganti tema");
    expect(html).toContain("Arunika (v2.0.0)");
    expect(html).not.toContain("Draf Tema");
    expect(html).toContain("Reset akses admin");
    expect(html).toContain("Masuk sebagai admin desa");
    expect(html).toContain("Admin Desa");
    expect(html).toContain("Buat ekspor data");
    expect(html).toContain("Nonaktifkan desa dan tunggu masa tenggang 90 hari");
    expect(html).not.toContain("Purge data desa");
    expect(html).toContain("desa.status");
    expect(html).toContain("Super Admin");
  });

  it("menyembunyikan dialog ganti tema bila belum ada tema terbit", async () => {
    state.ambilDetailTenantBerdasarkanSlug.mockResolvedValue(detailAktif);
    state.statusLifecycleDesa.mockResolvedValue(lifecycleAktif);
    state.daftarTemplateWebsite.mockResolvedValue([]);
    const html = renderToStaticMarkup(
      await Page({ params: Promise.resolve({ slug: "sukamaju" }) }),
    );

    expect(html).toContain("Ubah profil");
    expect(html).not.toContain("Ganti tema");
    expect(html).toContain("Belum ada tema terbit yang dapat diterapkan.");
  });

  it("menampilkan dialog purge saat desa siap purge dan sudah ada ekspor", async () => {
    state.ambilDetailTenantBerdasarkanSlug.mockResolvedValue(detailSiapPurge);
    state.statusLifecycleDesa.mockResolvedValue(lifecycleSiapPurge);
    const html = renderToStaticMarkup(
      await Page({ params: Promise.resolve({ slug: "sukamaju" }) }),
    );

    expect(html).toContain("Siap purge");
    expect(html).toContain("Purge data desa");
    expect(html).toContain("Ketik slug desa: sukamaju");
    expect(html).toContain("Buat ekspor data");
  });

  it("mengembalikan 404 saat desa tidak ditemukan", async () => {
    state.ambilDetailTenantBerdasarkanSlug.mockRejectedValue(buatNotFound("Desa tidak ditemukan."));
    state.statusLifecycleDesa.mockRejectedValue(buatNotFound("Desa tidak ditemukan."));

    await expect(Page({ params: Promise.resolve({ slug: "tidak-ada" }) })).rejects.toThrow(
      "NOT_FOUND",
    );
  });

  it("mengembalikan 404 untuk slug yang formatnya tidak valid", async () => {
    await expect(Page({ params: Promise.resolve({ slug: "Slug Salah!" }) })).rejects.toThrow(
      "NOT_FOUND",
    );
    expect(state.ambilDetailTenantBerdasarkanSlug).not.toHaveBeenCalled();
  });
});
