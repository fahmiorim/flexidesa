import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { TENANT_TEMPLATE } from "@/features/multi-desa/domain/tenant-template-data";

import configArunika from "./arunika/1.0.0/config.json";
import {
  ALIAS_SLUG_TEMA,
  daftarKunciRegistry,
  resolveTema,
  slugTerdaftar,
  TEMA_REGISTRY,
  validasiRegistry,
} from "./registry";
import { migrasiOpsiVersi, parseConfigOpsi, SURFACE_WAJIB, validasiOpsiTenant } from "./types";

describe("registry tema", () => {
  it("memvalidasi semua paket: surface wajib lengkap, opsi terbaca", () => {
    expect(validasiRegistry()).toEqual([]);
  });

  it("tema bawaan provisioning tenant tersedia di registry", () => {
    expect(resolveTema(TENANT_TEMPLATE.tema.slug, TENANT_TEMPLATE.tema.versi)).not.toBeNull();
  });

  it("hanya mendaftarkan arunika", () => {
    expect(daftarKunciRegistry()).toEqual(["arunika@1.0.0"]);
    expect(slugTerdaftar()).toEqual(new Set(["arunika"]));
  });

  it("manifest setiap paket harus cocok dengan slug dan versi registry", () => {
    for (const [key, paket] of Object.entries(TEMA_REGISTRY)) {
      expect(`${paket.manifest.slug}@${paket.manifest.version}`).toBe(key);
      expect(paket.manifest.kompatibilitas.trim().length).toBeGreaterThan(0);
      expect(new Set(paket.manifest.surfaces).size).toBe(paket.manifest.surfaces.length);
    }
  });

  it("menolak config yang memiliki entri tidak valid atau key duplikat", () => {
    expect(() => parseConfigOpsi([{ key: "rusak" }])).toThrow(/config.json tema tidak valid/);
    const opsi = {
      key: "warna",
      label: "Warna",
      type: "color-picker",
      default: "#123456",
    };
    expect(() => parseConfigOpsi([opsi, opsi])).toThrow(/key opsi duplikat/);
  });

  it("menolak default select dan angka yang tidak konsisten", () => {
    expect(() =>
      parseConfigOpsi([
        { key: "pilihan", label: "Pilihan", type: "select", default: "x", options: { y: "Y" } },
      ]),
    ).toThrow(/Default opsi select/);
    expect(() =>
      parseConfigOpsi([
        {
          key: "jumlah",
          label: "Jumlah",
          type: "input-number",
          default: 99,
          attributes: { min: 1, max: 10 },
        },
      ]),
    ).toThrow(/di luar rentang/);
  });

  it("tidak menerima properti bawaan object sebagai opsi select", () => {
    expect(() =>
      parseConfigOpsi([
        {
          key: "pilihan",
          label: "Pilihan",
          type: "select",
          default: "toString",
          options: { valid: "Valid" },
        },
      ]),
    ).toThrow(/Default opsi select/);

    const definisi = parseConfigOpsi([
      {
        key: "pilihan",
        label: "Pilihan",
        type: "select",
        default: "valid",
        options: { valid: "Valid" },
      },
    ]);
    expect(validasiOpsiTenant(definisi, { pilihan: "constructor" }).pilihan).toBe("valid");
  });

  it("menolak batas angka non-finite", () => {
    expect(() =>
      parseConfigOpsi([
        {
          key: "jumlah",
          label: "Jumlah",
          type: "input-number",
          default: 2,
          attributes: { min: Number.NEGATIVE_INFINITY, max: 10 },
        },
      ]),
    ).toThrow(/config.json tema tidak valid/);
  });

  it("menolak slug/versi asing (tidak terdaftar)", async () => {
    const { resolveTema } = await import("./registry");
    expect(resolveTema("kejahatan", "9.9.9")).toBeNull();
    expect(resolveTema("arunika", "9.9.9")).toBeNull();
    expect(resolveTema("cakrawala", "1.0.0")).toBeNull();
    expect(resolveTema(null, null)).toBeNull();
  });

  it("tidak memiliki alias slug", () => {
    expect(ALIAS_SLUG_TEMA).toEqual({});
  });

  it("paket arunika memakai tujuh opsi dengan default ungu", () => {
    const arunika = parseConfigOpsi(configArunika);
    expect(arunika).toHaveLength(7);
    expect(arunika.find((o) => o.key === "warna_dasar")?.default).toBe("#7c3aed");
    // Default toggle Arunika mempertahankan tampilan saat ini: jam dan
    // statistik mati, pintasan masuk hidup (sesuai default `opsiYa`).
    expect(arunika.find((o) => o.key === "jam")?.default).toBe("0");
    expect(arunika.find((o) => o.key === "statistik_desa")?.default).toBe("0");
    expect(arunika.find((o) => o.key === "pintasan_masuk")?.default).toBe("1");
    expect(arunika.map((o) => o.key)).toEqual(
      expect.arrayContaining([
        "warna_dasar",
        "statistik_desa",
        "jam",
        "pintasan_masuk",
        "foto_tidak_tersedia",
        "jumlah_pembangunan_perhalaman",
        "jumlah_pengaduan_perhalaman",
      ]),
    );
  });

  it("migrasi opsi: nilai valid dipertahankan, asing dibuang + peringatan", () => {
    const arunika = parseConfigOpsi(configArunika);
    const { opsi, peringatan } = migrasiOpsiVersi(
      { warna_dasar: "#123456", key_usang: 1, jumlah_pembangunan_perhalaman: 99 },
      arunika,
    );
    expect(opsi.warna_dasar).toBe("#123456");
    expect(opsi.jumlah_pembangunan_perhalaman).toBe(50); // dijepit ke max 50
    expect(peringatan).toHaveLength(1);
  });

  it("validasi opsi: jumlah per halaman dijepit 1..50", () => {
    const arunika = parseConfigOpsi(configArunika);
    const out = validasiOpsiTenant(arunika, { jumlah_pengaduan_perhalaman: 0 });
    expect(out.jumlah_pengaduan_perhalaman).toBe(1);
  });

  it("semua surface wajib didefinisikan", () => {
    for (const d of SURFACE_WAJIB) expect(d).toBeDefined();
  });

  it("setiap paket menyediakan renderer halaman dan widget", async () => {
    const { TEMA_REGISTRY } = await import("./registry");
    for (const [kunci, paket] of Object.entries(TEMA_REGISTRY)) {
      for (const surface of SURFACE_WAJIB) {
        expect(typeof paket.pages[surface], `${kunci} pages.${surface}`).toBe("function");
      }
      for (const widget of ["jam", "statistik", "fotoFallback"] as const) {
        expect(typeof paket.widgets[widget], `${kunci} widgets.${widget}`).toBe("function");
      }
    }
  });

  it("setiap paket memiliki renderer komponen untuk semua surface wajib", async () => {
    const { TEMA_REGISTRY } = await import("./registry");
    for (const definisi of Object.values(TEMA_REGISTRY)) {
      for (const surface of SURFACE_WAJIB) {
        expect(typeof definisi.pages[surface], `${definisi.manifest.slug}.pages.${surface}`).toBe(
          "function",
        );
      }
    }
  });

  it("arunika menyediakan hero native", () => {
    const paket = TEMA_REGISTRY["arunika@1.0.0"];
    expect(typeof paket?.hero, "arunika hero").toBe("function");
  });

  it("arunika menyediakan beranda native", () => {
    const paket = TEMA_REGISTRY["arunika@1.0.0"];
    expect(typeof paket?.beranda, "arunika beranda").toBe("function");
  });

  it("arunika menyediakan footer native", () => {
    const paket = TEMA_REGISTRY["arunika@1.0.0"];
    expect(typeof paket?.footer, "arunika footer").toBe("function");
  });

  it("setiap preview manifest menunjuk aset statis yang tersedia", () => {
    for (const paket of Object.values(TEMA_REGISTRY)) {
      const preview = paket.manifest.preview;
      if (!preview) continue;
      expect(preview.startsWith(`/themes/${paket.manifest.slug}/`)).toBe(true);
      expect(existsSync(join(process.cwd(), "public", preview.slice(1)))).toBe(true);
    }
  });
});
