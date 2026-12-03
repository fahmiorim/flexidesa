import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SUMBER = readFileSync(
  join(process.cwd(), "src/features/multi-desa/infrastructure/provisioning-repository.ts"),
  "utf8",
);

/**
 * Regresi: interpolasi kolom Drizzle di dalam `sql` mentah dirender sebagai
 * nama kolom polos tanpa kualifikasi tabel, sehingga kondisi tema terbaca
 * MySQL sebagai `t.village_id = t.id` dan daftar desa selalu menampilkan
 * tema baris provisioning (dulu Esensi, kini Arunika), bukan tema aktif
 * desa. Kolom luar wajib ditulis literal.
 */
describe("listDesaSuperAdmin: subquery tema", () => {
  it("tidak menginterpolasi kolom desa di dalam sql mentah", () => {
    expect(SUMBER).not.toContain("${villages.id}");
  });

  it("subquery tema mengaitkan baris tema ke desa lewat villages.id literal", () => {
    for (const kolom of ["t.slug", "t.nama", "t.versi"]) {
      expect(SUMBER).toContain(`SELECT ${kolom} FROM theme t`);
    }
    expect(SUMBER.match(/t\.village_id = villages\.id AND t\.aktif = 1/g)).toHaveLength(3);
  });

  it("subquery tema deterministik bila ada dua baris aktif", () => {
    expect(SUMBER.match(/ORDER BY t\.id DESC/g)).toHaveLength(3);
  });
});
