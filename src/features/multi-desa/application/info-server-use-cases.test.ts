import { beforeEach, describe, expect, it, vi } from "vitest";

import * as gate from "@/features/multi-desa/application/provisioning-use-cases";
import { forbidden } from "@/lib/errors";

import { ambilInfoServer } from "./info-server-use-cases";

vi.mock("@/features/multi-desa/application/provisioning-use-cases", () => ({
  requireSuperAdmin: vi.fn(),
}));

describe("ambilInfoServer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(gate.requireSuperAdmin).mockResolvedValue({ villageId: null } as never);
  });

  it("menolak non-super-admin tanpa membaca runtime", async () => {
    vi.mocked(gate.requireSuperAdmin).mockRejectedValue(
      forbidden("Hanya super admin yang boleh mengelola desa."),
    );

    await expect(ambilInfoServer()).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(gate.requireSuperAdmin).toHaveBeenCalledOnce();
  });

  it("mengembalikan angka runtime yang konsisten", async () => {
    const info = await ambilInfoServer();

    expect(info.node).toMatch(/^v\d+\.\d+\.\d+$/);
    expect(info.sistemOperasi.length).toBeGreaterThan(0);
    expect(info.rilisSistemOperasi.length).toBeGreaterThan(0);
    expect(info.arsitektur.length).toBeGreaterThan(0);
    expect(info.cpu).toBeGreaterThanOrEqual(1);
    expect(Number.isInteger(info.cpu)).toBe(true);

    expect(info.memori.totalByte).toBeGreaterThan(0);
    expect(info.memori.bebasByte).toBeGreaterThanOrEqual(0);
    expect(info.memori.bebasByte).toBeLessThanOrEqual(info.memori.totalByte);
    expect(info.memori.terpakaiByte).toBe(info.memori.totalByte - info.memori.bebasByte);
    expect(info.memori.persenTerpakai).toBeGreaterThanOrEqual(0);
    expect(info.memori.persenTerpakai).toBeLessThanOrEqual(100);

    expect(info.uptimeDetik).toBeGreaterThanOrEqual(0);
    expect(Number.isInteger(info.uptimeDetik)).toBe(true);

    expect(info.heap.totalByte).toBeGreaterThan(0);
    expect(info.heap.terpakaiByte).toBeGreaterThan(0);
    expect(info.heap.terpakaiByte).toBeLessThanOrEqual(info.heap.totalByte);
    expect(info.heap.persenTerpakai).toBeGreaterThanOrEqual(0);
    expect(info.heap.persenTerpakai).toBeLessThanOrEqual(100);
  });

  it("tidak memuat nilai environment, secret, path, atau alamat internal", async () => {
    const info = await ambilInfoServer();
    const json = JSON.stringify(info);

    expect(json).not.toContain("DATABASE_URL");
    expect(json).not.toContain("BETTER_AUTH_SECRET");
    expect(json).not.toContain("/home/");
    expect(Object.keys(info).sort()).toEqual([
      "arsitektur",
      "cpu",
      "heap",
      "memori",
      "node",
      "rilisSistemOperasi",
      "sistemOperasi",
      "uptimeDetik",
    ]);
  });
});
