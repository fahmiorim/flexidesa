import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AppError } from "@/lib/errors";
import { formatTanggal } from "@/lib/format-tanggal";

import {
  hapusDomainAction,
  jadikanUtamaAction,
  periksaSemuaDomainAction,
  periksaUlangDomainAction,
  tambahDomainAction,
} from "./actions";
import SuperAdminDomainPage from "./page";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  daftarDesaSuperAdmin: vi.fn(),
  daftarSemuaDomain: vi.fn(),
  daftarPemeriksaanDomain: vi.fn(),
  tambahDomain: vi.fn(),
  hapusDomain: vi.fn(),
  jadikanDomainUtamaDesa: vi.fn(),
  periksaDnsSatuDomain: vi.fn(),
  periksaSslSatuDomain: vi.fn(),
  periksaDnsSemuaDomain: vi.fn(),
  periksaSslSemuaDomain: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

vi.mock("next/cache", () => ({
  revalidatePath: state.revalidatePath,
}));

// PageHeading mem-portal judulnya ke slot top bar (null saat SSR), sehingga
// judul tidak muncul pada markup statis. Mock ini merender children langsung
// agar judul dan deskripsi ikut terverifikasi.
vi.mock("@/components/shell/page-heading", () => ({
  PAGE_HEADING_SLOT_ID: "admin-topbar-heading",
  // `aksi` header halaman ini selalu kosong (tombol ada di toolbar halaman),
  // jadi cukup kembalikan judulnya.
  PageHeading: ({ judul, isiJudul }: { judul?: string; isiJudul?: React.ReactNode }) =>
    isiJudul ?? judul,
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
  daftarDesaSuperAdmin: state.daftarDesaSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/kelola-desa-use-cases", () => ({
  daftarSemuaDomain: state.daftarSemuaDomain,
  tambahDomain: state.tambahDomain,
  hapusDomain: state.hapusDomain,
  jadikanDomainUtamaDesa: state.jadikanDomainUtamaDesa,
}));

vi.mock("@/features/multi-desa/application/pemantauan-domain-use-cases", () => ({
  daftarPemeriksaanDomain: state.daftarPemeriksaanDomain,
  periksaDnsSatuDomain: state.periksaDnsSatuDomain,
  periksaSslSatuDomain: state.periksaSslSatuDomain,
  periksaDnsSemuaDomain: state.periksaDnsSemuaDomain,
  periksaSslSemuaDomain: state.periksaSslSemuaDomain,
}));

const desaSukamaju = {
  id: 1,
  name: "Desa Sukamaju",
  slug: "sukamaju",
  code: "1207012001",
  domain: "sukamaju.localhost",
  district: "Cibadak",
  active: true,
  kuotaMediaMb: null,
  tema: null,
  temaNama: null,
  pengguna: 1,
  penduduk: 10,
  jenisSurat: 0,
  createdAt: new Date("2026-01-01T10:00:00+07:00"),
  nonaktifSejak: null,
};

const domainUtama = {
  id: 1,
  villageId: 1,
  domain: "sukamaju.go.id",
  isPrimary: true,
  createdAt: new Date("2026-01-02T10:00:00+07:00"),
};

const domainAlias = {
  id: 2,
  villageId: 1,
  domain: "sukamaju.desa.id",
  isPrimary: false,
  createdAt: new Date("2026-02-03T10:00:00+07:00"),
};

const dnsNormal = {
  domainId: 1,
  status: "normal" as const,
  addresses: ["103.10.20.30"],
  error: null,
  checkedAt: new Date("2026-11-20T10:00:00+07:00"),
};

const sslAktif = {
  domainId: 1,
  status: "aktif" as const,
  validFrom: new Date("2026-10-14T10:00:00+07:00"),
  validTo: new Date("2027-01-12T10:00:00+07:00"),
  issuer: "Let's Encrypt",
  error: null,
  checkedAt: new Date("2026-11-20T10:00:00+07:00"),
};

function jumlahKemunculan(teks: string, jarum: string): number {
  return teks.split(jarum).length - 1;
}

describe("SuperAdminDomainPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "platform-1", villageId: null });
    state.daftarDesaSuperAdmin.mockResolvedValue([desaSukamaju]);
    state.daftarSemuaDomain.mockResolvedValue([]);
    state.daftarPemeriksaanDomain.mockResolvedValue({ ssl: [], dns: [] });
  });

  it("menolak pengguna yang bukan pengelola platform", async () => {
    state.requireSuperAdmin.mockRejectedValue(
      Object.assign(new Error("NEXT_HTTP_ERROR_FALLBACK;403"), {
        digest: "NEXT_HTTP_ERROR_FALLBACK;403",
      }),
    );

    await expect(SuperAdminDomainPage()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;403");
    expect(state.daftarDesaSuperAdmin).not.toHaveBeenCalled();
    expect(state.daftarSemuaDomain).not.toHaveBeenCalled();
    expect(state.daftarPemeriksaanDomain).not.toHaveBeenCalled();
  });

  it("membuka dialog tambah domain dengan desa terpilih dari alur Lengkapi", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([
      desaSukamaju,
      { ...desaSukamaju, id: 2, name: "Desa Cibadak", slug: "cibadak" },
    ]);
    state.daftarSemuaDomain.mockResolvedValue([domainUtama]);
    state.daftarPemeriksaanDomain.mockResolvedValue({ ssl: [], dns: [] });

    const markup = renderToStaticMarkup(
      await SuperAdminDomainPage({ searchParams: Promise.resolve({ desa: "2" }) }),
    );

    expect(markup).toContain("Tambah domain untuk Desa Cibadak");
    expect(markup).toMatch(/<option value="2"[^>]*selected=""[^>]*>Desa Cibadak/);
  });

  it("menampilkan tabel domain dengan status DNS/SSL dan aksi per baris", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([
      desaSukamaju,
      { ...desaSukamaju, id: 2, name: "Desa Cibadak", slug: "cibadak" },
    ]);
    state.daftarSemuaDomain.mockResolvedValue([domainUtama, domainAlias]);
    state.daftarPemeriksaanDomain.mockResolvedValue({
      ssl: [
        sslAktif,
        {
          ...sslAktif,
          domainId: 2,
          status: "segera-expired" as const,
          validTo: new Date("2026-12-05T10:00:00+07:00"),
          checkedAt: new Date("2026-11-21T10:00:00+07:00"),
        },
      ],
      dns: [
        dnsNormal,
        {
          ...dnsNormal,
          domainId: 2,
          status: "bermasalah" as const,
          addresses: [],
          error: "Domain belum mengarah ke server platform.",
          checkedAt: new Date("2026-11-21T10:00:00+07:00"),
        },
      ],
    });

    const markup = renderToStaticMarkup(await SuperAdminDomainPage());

    expect(markup).toContain(">Manajemen domain</h1>");
    expect(markup).toContain("Kelola domain dan pantau status DNS serta SSL.");
    expect(markup).toContain("Daftar domain");
    expect(markup).toContain("2 domain terdaftar · 1 bermasalah");
    expect(markup).toContain("Desa Sukamaju");
    expect(markup).toContain("sukamaju.go.id");
    expect(markup).toContain("sukamaju.desa.id");
    expect(markup).toContain("Utama");
    expect(markup).toContain("Alias");
    expect(markup).toContain("Normal");
    expect(markup).toContain("Bermasalah");
    expect(markup).toContain("Domain belum mengarah ke server platform.");
    expect(markup).toContain("Aktif");
    expect(markup).toContain("Segera expired");
    expect(markup).toContain(
      `Berlaku s.d. ${formatTanggal(new Date("2027-01-12T10:00:00+07:00"))}`,
    );
    expect(markup).toContain(formatTanggal(new Date("2026-11-21T10:00:00+07:00")));
    expect(markup).toContain("Periksa semua");
    expect(markup).toContain("Tambah domain");
    expect(markup).toContain(">Desa Cibadak</option>");
    // Periksa ulang ada di setiap baris; jadikan utama dan hapus hanya untuk alias.
    expect(jumlahKemunculan(markup, ">Periksa ulang</button>")).toBe(2);
    expect(jumlahKemunculan(markup, ">Jadikan utama</button>")).toBe(1);
    expect(jumlahKemunculan(markup, ">Hapus</button>")).toBe(1);
    expect(markup).toContain("Hapus domain?");
  });

  it("menyaring domain bermasalah dan menawarkan pintasan untuk desa tanpa domain", async () => {
    state.daftarDesaSuperAdmin.mockResolvedValue([
      desaSukamaju,
      { ...desaSukamaju, id: 2, name: "Desa Cibadak", slug: "cibadak" },
    ]);
    state.daftarSemuaDomain.mockResolvedValue([domainUtama, domainAlias]);
    state.daftarPemeriksaanDomain.mockResolvedValue({
      ssl: [sslAktif, { ...sslAktif, domainId: 2 }],
      dns: [
        dnsNormal,
        { ...dnsNormal, domainId: 2, status: "bermasalah" as const, error: "DNS salah." },
      ],
    });

    const markup = renderToStaticMarkup(
      await SuperAdminDomainPage({ searchParams: Promise.resolve({ status: "bermasalah" }) }),
    );

    expect(markup).toContain("sukamaju.desa.id");
    expect(markup).not.toContain('href="https://sukamaju.go.id"');
    expect(markup).toContain("1 desa belum punya domain");
    expect(markup).toContain('href="/super-admin/domain?desa=2"');
    expect(markup).toContain('href="/super-admin/domain?status=bermasalah"');
  });

  it("menampilkan status belum diperiksa dan tanda pisah saat belum ada hasil", async () => {
    state.daftarSemuaDomain.mockResolvedValue([domainUtama]);

    const markup = renderToStaticMarkup(await SuperAdminDomainPage());

    expect(markup).toContain("1 domain terdaftar");
    expect(markup).toContain("Belum diperiksa");
    expect(markup).toContain("Belum pernah diperiksa");
  });

  it("menampilkan keadaan kosong saat belum ada domain", async () => {
    const markup = renderToStaticMarkup(await SuperAdminDomainPage());

    expect(markup).toContain("Belum ada domain terdaftar.");
    expect(markup).toContain("Belum ada domain");
    expect(markup).toContain("Tambah domain");
    expect(markup).not.toContain("<table");
  });
});

describe("Server Action domain", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "platform-1", villageId: null });
  });

  function formulir(entri: Record<string, string>): FormData {
    const data = new FormData();
    for (const [nama, nilai] of Object.entries(entri)) data.set(nama, nilai);
    return data;
  }

  it("tambahDomainAction memetakan formulir, menyimpan, dan menyegarkan halaman", async () => {
    state.tambahDomain.mockResolvedValue({ id: 9 });

    const hasil = await tambahDomainAction(
      { status: "idle" },
      formulir({ villageId: "1", domain: "sukamaju.go.id" }),
    );

    expect(hasil).toEqual({ status: "success", message: "Domain ditambahkan.", data: null });
    expect(state.requireSuperAdmin).toHaveBeenCalled();
    expect(state.tambahDomain).toHaveBeenCalledWith({
      villageId: "1",
      domain: "sukamaju.go.id",
    });
    expect(state.revalidatePath).toHaveBeenCalledWith("/super-admin/domain");
    expect(state.revalidatePath).toHaveBeenCalledWith("/super-admin");
  });

  it("tambahDomainAction meneruskan pesan galat aplikasi", async () => {
    state.tambahDomain.mockRejectedValue(new AppError("CONFLICT", "Domain sudah dipakai."));

    const hasil = await tambahDomainAction(
      { status: "idle" },
      formulir({ villageId: "1", domain: "sukamaju.go.id" }),
    );

    expect(hasil).toEqual({ status: "error", message: "Domain sudah dipakai." });
    expect(state.revalidatePath).not.toHaveBeenCalled();
  });

  it("hapusDomainAction memakai id dari DialogHapus dan villageId yang diikat", async () => {
    const hasil = await hapusDomainAction(1, { status: "idle" }, formulir({ id: "2" }));

    expect(hasil).toEqual({ status: "success", message: "Domain dihapus.", data: null });
    expect(state.hapusDomain).toHaveBeenCalledWith({ villageId: 1, domainId: "2" });
    expect(state.revalidatePath).toHaveBeenCalledWith("/super-admin/domain");
  });

  it("jadikanUtamaAction memetakan villageId dan domainId", async () => {
    const hasil = await jadikanUtamaAction(1, formulir({ domainId: "2" }));

    expect(hasil).toEqual({ status: "success", message: "Domain utama diperbarui.", data: null });
    expect(state.jadikanDomainUtamaDesa).toHaveBeenCalledWith({ villageId: 1, domainId: "2" });
    expect(state.revalidatePath).toHaveBeenCalledWith("/super-admin/domain");
  });

  it("periksaUlangDomainAction memeriksa DNS dan SSL lalu merangkum hasilnya", async () => {
    state.periksaDnsSatuDomain.mockResolvedValue(dnsNormal);
    state.periksaSslSatuDomain.mockResolvedValue(sslAktif);

    const hasil = await periksaUlangDomainAction(1, new FormData());

    expect(hasil).toEqual({
      status: "success",
      message: "Pemeriksaan selesai: DNS normal, SSL aktif.",
      data: null,
    });
    expect(state.periksaDnsSatuDomain).toHaveBeenCalledWith(1);
    expect(state.periksaSslSatuDomain).toHaveBeenCalledWith(1);
    expect(state.revalidatePath).toHaveBeenCalledWith("/super-admin/domain");
  });

  it("periksaUlangDomainAction menandai peringatan bila ada yang bermasalah", async () => {
    state.periksaDnsSatuDomain.mockResolvedValue({
      ...dnsNormal,
      status: "bermasalah" as const,
      error: "Domain belum mengarah ke server platform.",
    });
    state.periksaSslSatuDomain.mockResolvedValue(sslAktif);

    const hasil = await periksaUlangDomainAction(1, new FormData());

    expect(hasil).toEqual({
      status: "success",
      message: "Pemeriksaan selesai: DNS Domain belum mengarah ke server platform., SSL aktif.",
      data: null,
      tone: "warning",
    });
  });

  it("periksaSemuaDomainAction merangkum hasil massal DNS dan SSL", async () => {
    state.periksaDnsSemuaDomain.mockResolvedValue({ diperiksa: 2, normal: 1, bermasalah: 1 });
    state.periksaSslSemuaDomain.mockResolvedValue({
      diperiksa: 2,
      aktif: 1,
      segeraExpired: 1,
      bermasalah: 0,
    });

    const hasil = await periksaSemuaDomainAction(new FormData());

    expect(hasil).toEqual({
      status: "success",
      message:
        "Pemeriksaan selesai: DNS 1 normal, 1 bermasalah; SSL 1 aktif, 1 segera expired, 0 bermasalah.",
      data: null,
      tone: "warning",
    });
    expect(state.periksaDnsSemuaDomain).toHaveBeenCalled();
    expect(state.periksaSslSemuaDomain).toHaveBeenCalled();
    expect(state.revalidatePath).toHaveBeenCalledWith("/super-admin/domain");
  });
});
