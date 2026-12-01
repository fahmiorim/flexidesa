import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarPilihanPaketTenantBaru: vi.fn(),
  buatDesaAction: vi.fn(),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/paket-langganan-use-cases", () => ({
  daftarPilihanPaketTenantBaru: state.daftarPilihanPaketTenantBaru,
}));

vi.mock("../actions", () => ({
  buatDesaAction: state.buatDesaAction,
}));

vi.mock("@/components/shell/page-heading", () => ({
  PageHeading: ({ isiJudul, aksi }: { isiJudul?: React.ReactNode; aksi?: React.ReactNode }) => [
    isiJudul,
    aksi,
  ],
}));

const pilihan = [
  { planId: 1, planSlug: "dasar", planName: "Paket Dasar", versionId: 10, version: 1 },
  { planId: 2, planSlug: "lengkap", planName: "Paket Lengkap", versionId: 20, version: 2 },
];

describe("SuperAdminTambahDesaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "super-1" });
  });

  it("menampilkan form tambah desa sederhana dengan pilihan paket", async () => {
    state.daftarPilihanPaketTenantBaru.mockResolvedValue(pilihan);
    const html = renderToStaticMarkup(await Page());

    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(html).toContain("Nama desa");
    expect(html).toContain("Kode desa");
    expect(html).toContain("Domain (opsional)");
    expect(html).toContain("Paket Dasar (v1)");
    expect(html).toContain("Paket Lengkap (v2)");
    expect(html).toContain("Nama administrator");
    expect(html).toContain("Username administrator");
    expect(html).toContain("Email administrator");
    expect(html).toContain("Sandi administrator");
    expect(html).toContain("Konfirmasi sandi");
    expect(html).toContain("Kuota media (opsional)");
    expect(html).toContain("Buat desa");
  });

  it("memperingatkan saat belum ada paket yang terbit", async () => {
    state.daftarPilihanPaketTenantBaru.mockResolvedValue([]);
    const html = renderToStaticMarkup(await Page());

    expect(html).toContain("Belum ada paket yang terbit");
    expect(html).toContain("Nama desa");
  });
});
