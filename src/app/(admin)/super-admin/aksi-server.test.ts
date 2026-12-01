import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guard pola Server Action di konsol Super Admin.
 *
 * Tiga halaman sempat 500 di produksi (Des 2026) karena fungsi polos
 * dikirim melewati batas Server/Client Component:
 *
 * - Domain: form `action` inline yang menutup variabel baris (`row.id`,
 *   `row.villageId`) tidak bisa dikompilasi jadi Server Action.
 *   Perbaikannya: kirim referensi Server Action langsung, atau `.bind()`
 *   seperti halaman kelompok/keluarga — bukan arrow function inline.
 * - Audit: `hrefForPage` (fungsi) dikirim ke Pagination yang
 *   `"use client"`. Perbaikannya: mode tautan Pagination memakai string
 *   (`hrefBase` + `hrefQuery`).
 * - Detail desa: form impersonasi `action={async ...}` JUGA 500 walau
 *   tidak menutup variabel apa pun — klaim lama bahwa inline tanpa
 *   tangkapan itu aman ternyata salah. Perbaikannya: pembungkus void
 *   bernama di file "use server" (`masukSebagaiAdminFormAction`), sama
 *   seperti pembungkus void di Domain. Jadi: TIDAK ADA form action
 *   inline di konsol, tanpa pengecualian.
 * - Detail desa: `pesanSukses` (fungsi render) dikirim ke
 *   DialogFormTenant yang `"use client"`. Perbaikannya: prop itu dihapus;
 *   detail hasil aksi disampaikan lewat pesan sukses `ActionState` saja.
 *
 * Test halaman (renderToStaticMarkup) tidak menangkap pelanggaran ini
 * karena komponen client di-mock — penjaga struktural inilah yang
 * menangkapnya.
 */
const AKAR = process.cwd();
const KONSOL = path.join(AKAR, "src", "app", "(admin)", "super-admin");
const AUDIT = path.join(KONSOL, "audit", "page.tsx");
const PAGINATION = path.join(AKAR, "src", "components", "ui", "pagination.tsx");
const DIALOG_FORM = path.join(
  AKAR,
  "src",
  "features",
  "multi-desa",
  "presentation",
  "dialog-form-tenant.tsx",
);

function baca(berkas: string): string {
  return readFileSync(berkas, "utf8");
}

/** Semua file sumber di bawah satu direktori, kecuali test. */
function kumpulkan(direktori: string): string[] {
  const hasil: string[] = [];
  for (const entri of readdirSync(direktori)) {
    const penuh = path.join(direktori, entri);
    if (statSync(penuh).isDirectory()) {
      hasil.push(...kumpulkan(penuh));
    } else if (/\.tsx?$/.test(entri) && !/\.test\.tsx?$/.test(entri)) {
      hasil.push(penuh);
    }
  }
  return hasil;
}

describe("pola Server Action konsol Super Admin", () => {
  it("tidak ada form action inline di halaman konsol mana pun", () => {
    for (const berkas of kumpulkan(KONSOL)) {
      expect(baca(berkas), berkas).not.toMatch(/action=\{async/);
    }
  });

  it("tidak ada fungsi render pesanSukses di halaman konsol mana pun", () => {
    for (const berkas of kumpulkan(KONSOL)) {
      expect(baca(berkas), berkas).not.toMatch(/pesanSukses/);
    }
  });

  it("DialogFormTenant tidak lagi menerima fungsi render", () => {
    expect(baca(DIALOG_FORM)).not.toMatch(/pesanSukses/);
  });

  it("halaman Audit tidak mengirim fungsi ke Pagination", () => {
    expect(baca(AUDIT)).not.toMatch(/hrefForPage/);
  });

  it("Pagination tidak lagi menerima fungsi pembuat tautan", () => {
    expect(baca(PAGINATION)).not.toMatch(/hrefForPage/);
  });
});
