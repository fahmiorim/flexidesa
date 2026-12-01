import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guard pola Server Action di konsol Super Admin.
 *
 * Dua halaman sempat 500 di produksi (Des 2026) karena fungsi polos
 * dikirim melewati batas Server/Client Component:
 *
 * - Domain: form `action` inline yang menutup variabel baris (`row.id`,
 *   `row.villageId`) tidak bisa dikompilasi jadi Server Action.
 *   Perbaikannya: kirim referensi Server Action langsung, atau `.bind()`
 *   seperti halaman kelompok/keluarga — bukan arrow function inline.
 * - Audit: `hrefForPage` (fungsi) dikirim ke Pagination yang
 *   `"use client"`. Perbaikannya: mode tautan Pagination memakai string
 *   (`hrefBase` + `hrefQuery`).
 *
 * Form inline TANPA tangkapan (mis. impersonasi di detail desa) tetap
 * boleh: ia tidak menutup variabel apa pun dan terkompilasi dengan baik.
 */
const AKAR = process.cwd();
const DOMAIN = path.join(AKAR, "src", "app", "(admin)", "super-admin", "domain", "page.tsx");
const AUDIT = path.join(AKAR, "src", "app", "(admin)", "super-admin", "audit", "page.tsx");
const PAGINATION = path.join(AKAR, "src", "components", "ui", "pagination.tsx");

function baca(berkas: string): string {
  return readFileSync(berkas, "utf8");
}

describe("pola Server Action konsol Super Admin", () => {
  it("halaman Domain tidak memakai form action inline", () => {
    expect(baca(DOMAIN)).not.toMatch(/action=\{async/);
  });

  it("halaman Audit tidak mengirim fungsi ke Pagination", () => {
    expect(baca(AUDIT)).not.toMatch(/hrefForPage/);
  });

  it("Pagination tidak lagi menerima fungsi pembuat tautan", () => {
    expect(baca(PAGINATION)).not.toMatch(/hrefForPage/);
  });
});
