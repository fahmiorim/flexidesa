import { beforeEach, describe, expect, it, vi } from "vitest";

import * as auditUseCases from "@/features/multi-desa/application/audit-platform-use-cases";
import * as provisioningUseCases from "@/features/multi-desa/application/provisioning-use-cases";
import { forbidden } from "@/lib/errors";

import { GET } from "./route";

vi.mock("@/features/multi-desa/application/audit-platform-use-cases", () => ({
  eksporAuditPlatform: vi.fn(),
}));

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: vi.fn(),
}));

const barisUji = {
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
  createdAt: new Date("2026-12-01T10:30:00Z"),
  villageName: "Desa Uji",
};

function permintaan(query = ""): Request {
  return new Request(`http://localhost/super-admin/audit/ekspor${query}`);
}

describe("GET /super-admin/audit/ekspor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(provisioningUseCases.requireSuperAdmin).mockResolvedValue({} as never);
    vi.mocked(auditUseCases.eksporAuditPlatform).mockResolvedValue({
      rows: [barisUji],
      terpotong: false,
    });
  });

  it("menolak bukan super admin dengan status 403", async () => {
    vi.mocked(provisioningUseCases.requireSuperAdmin).mockRejectedValueOnce(
      forbidden("Hanya super admin yang boleh mengelola desa."),
    );

    const response = await GET(permintaan());

    expect(response.status).toBe(403);
    await expect(response.text()).resolves.toContain("Anda tidak memiliki hak akses.");
  });

  it("mengirim CSV sebagai lampiran untuk pengelola platform", async () => {
    const response = await GET(permintaan("?desa=2&event=auth.login.success"));

    expect(auditUseCases.eksporAuditPlatform).toHaveBeenCalledWith({
      search: null,
      desa: "2",
      event: "auth.login.success",
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/csv; charset=utf-8");
    expect(response.headers.get("content-disposition")).toMatch(
      /^attachment; filename="audit-platform-\d{4}-\d{2}-\d{2}\.csv"$/,
    );
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("x-audit-terpotong")).toBe("0");

    const isi = await response.text();
    expect(isi).toContain("Waktu;Aktor;Peristiwa;Kode peristiwa;Resource;ID resource;Desa;IP");
    expect(isi).toContain("Admin Uji");
    expect(isi).toContain("Login berhasil");
    expect(isi).toContain("Desa Uji");
    expect(isi).toContain("192.0.2.10");
  });

  it("menandai ekspor yang terpotong lewat header", async () => {
    vi.mocked(auditUseCases.eksporAuditPlatform).mockResolvedValueOnce({
      rows: [barisUji],
      terpotong: true,
    });

    const response = await GET(permintaan());

    expect(response.headers.get("x-audit-terpotong")).toBe("1");
  });
});
