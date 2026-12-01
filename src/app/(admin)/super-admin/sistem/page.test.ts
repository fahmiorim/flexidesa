import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { forbidden as buatKesalahanForbidden } from "@/lib/errors";

const state = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  ambilKesehatanPlatform: vi.fn(),
  ambilInfoServer: vi.fn(),
  daftarBackupTerjadwal: vi.fn(),
  daftarPemeriksaanDomain: vi.fn(),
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
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: state.requireSuperAdmin,
}));

vi.mock("@/features/multi-desa/application/kesehatan-platform-use-cases", () => ({
  ambilKesehatanPlatform: state.ambilKesehatanPlatform,
}));

vi.mock("@/features/multi-desa/application/info-server-use-cases", () => ({
  ambilInfoServer: state.ambilInfoServer,
}));

vi.mock("@/features/multi-desa/application/backup-jadwal-use-cases", () => ({
  daftarBackupTerjadwal: state.daftarBackupTerjadwal,
}));

vi.mock("@/features/multi-desa/application/pemantauan-domain-use-cases", () => ({
  daftarPemeriksaanDomain: state.daftarPemeriksaanDomain,
}));

const kesehatanDasar = {
  basisData: { terhubung: true, latensiMs: 4, error: null },
  tenant: { total: 4, aktif: 3, nonaktif: 1, siapPurge: 0, tanpaDomain: 1, tanpaTema: 0 },
  domain: {
    total: 3,
    sslAktif: 2,
    sslSegeraExpired: 0,
    sslBermasalah: 1,
    sslBelumDiperiksa: 0,
    dnsNormal: 2,
    dnsBermasalah: 1,
    dnsBelumDiperiksa: 0,
  },
  integrasi: { baseDomain: "flexidesa.test", emailAktif: true, tteAktif: false },
  kuota: [],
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

const pemeriksaanDasar = {
  ssl: [
    {
      domainId: 1,
      status: "aktif",
      validFrom: new Date("2026-01-01T12:00:00Z"),
      validTo: new Date("2027-01-01T12:00:00Z"),
      issuer: "CA",
      error: null,
      checkedAt: new Date("2026-12-01T12:00:00Z"),
    },
  ],
  dns: [
    {
      domainId: 1,
      status: "normal",
      addresses: ["203.0.113.1"],
      error: null,
      checkedAt: new Date("2026-12-01T11:00:00Z"),
    },
  ],
};

const infoServerDasar = {
  node: "v22.14.0",
  sistemOperasi: "Linux",
  rilisSistemOperasi: "6.8.0-31-generic",
  arsitektur: "x64",
  cpu: 4,
  memori: {
    totalByte: 8 * 1024 ** 3,
    bebasByte: 2 * 1024 ** 3,
    terpakaiByte: 6 * 1024 ** 3,
    persenTerpakai: 75,
  },
  uptimeDetik: 3 * 86400 + 2 * 3600 + 30 * 60,
  heap: {
    totalByte: 512 * 1024 * 1024,
    terpakaiByte: 256 * 1024 * 1024,
    persenTerpakai: 50,
  },
};

const backupDasar = [
  {
    nama: "backup-2026-12-01.sql.gz",
    ukuranByte: 12 * 1024 * 1024,
    dibuatPada: new Date("2026-12-01T02:00:00Z"),
  },
];

async function render(restored?: string) {
  const { default: Page } = await import("./page");
  return renderToStaticMarkup(
    await Page({ searchParams: Promise.resolve(restored ? { restored } : {}) }),
  );
}

describe("SuperAdminSistemPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.requireSuperAdmin.mockResolvedValue({ id: "platform-1", villageId: null });
    state.ambilKesehatanPlatform.mockResolvedValue(kesehatanDasar);
    state.ambilInfoServer.mockResolvedValue(infoServerDasar);
    state.daftarBackupTerjadwal.mockResolvedValue(backupDasar);
    state.daftarPemeriksaanDomain.mockResolvedValue(pemeriksaanDasar);
  });

  // Timeout longgar: impor halaman menarik rantai use case yang berat dan
  // dapat melampaui 5 detik saat seluruh suite berjalan paralel.
  it("menolak pengguna yang bukan super admin sebelum membaca status", async () => {
    state.requireSuperAdmin.mockRejectedValue(
      buatKesalahanForbidden("Hanya super admin yang boleh mengelola desa."),
    );
    const { default: Page } = await import("./page");

    await expect(Page({ searchParams: Promise.resolve({}) })).rejects.toThrow(
      "NEXT_HTTP_ERROR_FALLBACK;403",
    );
    expect(state.forbidden).toHaveBeenCalledOnce();
    expect(state.ambilKesehatanPlatform).not.toHaveBeenCalled();
    expect(state.ambilInfoServer).not.toHaveBeenCalled();
    expect(state.daftarBackupTerjadwal).not.toHaveBeenCalled();
    expect(state.daftarPemeriksaanDomain).not.toHaveBeenCalled();
  }, 20000);

  it("menampilkan kartu kesehatan: basis data, SSL, DNS, kesiapan tenant", async () => {
    const html = await render();

    expect(html).toContain("Kesehatan sistem");
    expect(html).toContain("Terhubung");
    expect(html).toContain("2/3");
    expect(html).toContain("3/4");
    expect(html).toContain("1 bermasalah");
    expect(html).toContain("1 tanpa domain");
    expect(html).toContain("Pemeriksaan SSL/DNS terakhir:");
    expect(html).toContain("1 Desember 2026");
    expect(html).toContain("1 domain bermasalah SSL");
    expect(html).toContain("Periksa domain");
  }, 20000);

  it("menampilkan kartu server: Node.js, OS, CPU, memori, heap, uptime", async () => {
    const html = await render();

    expect(html).toContain("Server");
    expect(html).toContain("v22.14.0");
    expect(html).toContain("Linux 6.8.0-31-generic");
    expect(html).toContain("x64");
    expect(html).toContain("4 inti");
    expect(html).toContain("6 GB dari 8 GB");
    expect(html).toContain("75% terpakai");
    expect(html).toContain("2 GB bebas");
    expect(html).toContain("256 MB dari 512 MB");
    expect(html).toContain("50% dari heap yang dialokasikan");
    expect(html).toContain("3 hari 2 jam");
  }, 20000);

  it("menampilkan daftar backup terjadwal dan tautan unduh lewat API yang ada", async () => {
    const html = await render();

    expect(html).toContain("Backup terjadwal");
    expect(html).toContain("backup-2026-12-01.sql.gz");
    expect(html).toContain("12.0 MB");
    expect(html).toContain('href="/api/database/backup"');
    expect(html).not.toContain('href="/api/database/backup?format=sql"');
  }, 20000);

  it("menampilkan keadaan kosong bila belum ada backup terjadwal", async () => {
    state.daftarBackupTerjadwal.mockResolvedValue([]);

    const html = await render();

    expect(html).toContain("Belum ada backup terjadwal");
  }, 20000);

  it("mengirim restore ke API dengan konfirmasi sebelum berkas dan batas ukuran", async () => {
    const html = await render();

    expect(html).toContain('action="/api/database/restore"');
    expect(html).toContain('name="konfirmasi"');
    expect(html).toContain('name="berkas"');
    // Route restore membaca `konfirmasi` sebelum bagian berkas tiba.
    expect(html.indexOf('name="konfirmasi"')).toBeLessThan(html.indexOf('name="berkas"'));
    expect(html).toContain('accept=".sql,.sql.gz"');
    expect(html).toContain("semua desa");
    expect(html).toContain("200 MB");
    expect(html).toContain("Jalankan restore");
  }, 20000);

  it("hanya menampilkan pesan sukses setelah redirect restore", async () => {
    expect(await render()).not.toContain("Restore selesai");
    expect(await render("1")).toContain("Restore selesai");
  }, 20000);
});
