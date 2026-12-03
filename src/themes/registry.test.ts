import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { TENANT_TEMPLATE } from "@/features/multi-desa/domain/tenant-template-data";

import configArunika from "./arunika/1.0.0/config.json";
import configCakrawala from "./cakrawala/1.0.0/config.json";
import {
  ALIAS_SLUG_TEMA,
  daftarKunciRegistry,
  resolveTema,
  slugTerdaftar,
  TEMA_REGISTRY,
  validasiRegistry,
} from "./registry";
import configSamudra from "./samudra/1.0.0/config.json";
import configSenja from "./senja/1.0.0/config.json";
import { migrasiOpsiVersi, parseConfigOpsi, SURFACE_WAJIB, validasiOpsiTenant } from "./types";

describe("registry tema", () => {
  it("memvalidasi semua paket: surface wajib lengkap, opsi terbaca", () => {
    expect(validasiRegistry()).toEqual([]);
  });

  it("tema bawaan provisioning tenant tersedia di registry", () => {
    expect(resolveTema(TENANT_TEMPLATE.tema.slug, TENANT_TEMPLATE.tema.versi)).not.toBeNull();
  });

  it("mengandung arunika dan cakrawala", () => {
    expect(daftarKunciRegistry()).toEqual(
      expect.arrayContaining(["arunika@1.0.0", "cakrawala@1.0.0"]),
    );
    expect(slugTerdaftar().has("arunika")).toBe(true);
    expect(slugTerdaftar().has("cakrawala")).toBe(true);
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
    expect(resolveTema(null, null)).toBeNull();
  });

  it("samudra adalah paket kode sendiri, bukan alias cakrawala", async () => {
    const { resolveTema } = await import("./registry");
    expect(ALIAS_SLUG_TEMA["samudra@1.0.0"]).toBeUndefined();
    expect(slugTerdaftar().has("samudra")).toBe(true);
    expect(resolveTema("samudra", "1.0.0")?.manifest.slug).toBe("samudra");
    expect(resolveTema("samudra", "1.0.0")).not.toBe(resolveTema("cakrawala", "1.0.0"));
  });

  it("paket samudra memakai tujuh opsi dengan default teal", () => {
    const samudra = parseConfigOpsi(configSamudra);
    expect(samudra.map((o) => o.key)).toEqual(parseConfigOpsi(configCakrawala).map((o) => o.key));
    expect(samudra.find((o) => o.key === "warna_dasar")?.default).toBe("#0e7a6d");
  });

  it("config cakrawala 7 key, arunika 7 key", () => {
    const cakrawala = parseConfigOpsi(configCakrawala);
    const arunika = parseConfigOpsi(configArunika);
    expect(cakrawala).toHaveLength(7);
    expect(arunika).toHaveLength(7);
    expect(arunika.map((o) => o.key)).toEqual(cakrawala.map((o) => o.key));
    expect(arunika.find((o) => o.key === "warna_dasar")?.default).toBe("#7c3aed");
    // Default toggle Arunika mempertahankan tampilan saat ini: jam dan
    // statistik mati, pintasan masuk hidup (sesuai default `opsiYa`).
    expect(arunika.find((o) => o.key === "jam")?.default).toBe("0");
    expect(arunika.find((o) => o.key === "statistik_desa")?.default).toBe("0");
    expect(arunika.find((o) => o.key === "pintasan_masuk")?.default).toBe("1");
    expect(cakrawala.map((o) => o.key)).toEqual(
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
    const cakrawala = parseConfigOpsi(configCakrawala);
    const { opsi, peringatan } = migrasiOpsiVersi(
      { warna_dasar: "#123456", key_usang: 1, jumlah_pembangunan_perhalaman: 99 },
      cakrawala,
    );
    expect(opsi.warna_dasar).toBe("#123456");
    expect(opsi.jumlah_pembangunan_perhalaman).toBe(50); // dijepit ke max 50
    expect(peringatan).toHaveLength(1);
  });

  it("validasi opsi: jumlah per halaman dijepit 1..50", () => {
    const cakrawala = parseConfigOpsi(configCakrawala);
    const out = validasiOpsiTenant(cakrawala, { jumlah_pengaduan_perhalaman: 0 });
    expect(out.jumlah_pengaduan_perhalaman).toBe(1);
  });

  it("semua tema menyediakan semua surface wajib", () => {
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

  it("arunika menyediakan footer native", () => {
    const paket = TEMA_REGISTRY["arunika@1.0.0"];
    expect(typeof paket?.footer, "arunika footer").toBe("function");
  });

  it("songket menyediakan renderer native untuk profil, berita, statistik, galeri, dan surat", () => {
    const paket = TEMA_REGISTRY["songket@1.0.0"];
    expect(typeof paket?.profil, "songket profil").toBe("function");
    expect(typeof paket?.berita, "songket berita").toBe("function");
    expect(typeof paket?.statistik, "songket statistik").toBe("function");
    expect(typeof paket?.galeri, "songket galeri").toBe("function");
    expect(typeof paket?.galeriAlbum, "songket detail album").toBe("function");
    expect(typeof paket?.surat, "songket surat").toBe("function");
    expect(typeof paket?.footer, "songket footer").toBe("function");
  });

  it("senja menyediakan renderer native untuk profil, berita, statistik, galeri, dan surat", () => {
    const paket = TEMA_REGISTRY["senja@1.0.0"];
    expect(typeof paket?.profil, "senja profil").toBe("function");
    expect(typeof paket?.berita, "senja berita").toBe("function");
    expect(typeof paket?.statistik, "senja statistik").toBe("function");
    expect(typeof paket?.galeri, "senja galeri").toBe("function");
    expect(typeof paket?.galeriAlbum, "senja detail album").toBe("function");
    expect(typeof paket?.surat, "senja surat").toBe("function");
    expect(typeof paket?.footer, "senja footer").toBe("function");
  });

  it("paket senja memakai tujuh opsi dengan default oranye senja", () => {
    const senja = parseConfigOpsi(configSenja);
    expect(senja).toHaveLength(7);
    expect(senja.map((o) => o.key)).toEqual(parseConfigOpsi(configCakrawala).map((o) => o.key));
    expect(senja.find((o) => o.key === "warna_dasar")?.default).toBe("#c2410c");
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
