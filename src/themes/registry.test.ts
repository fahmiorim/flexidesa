import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { TENANT_TEMPLATE } from "@/features/multi-desa/domain/tenant-template-data";

import {
  daftarTemaTersedia,
  resolveTema,
  TEMA_REGISTRY,
  tokenTema,
  validasiRegistry,
} from "./registry";
import { SURFACE_WAJIB } from "./types";

const SLUG_TERDAFTAR = [
  "arunika",
  "lumbung",
  "balai",
  "bening",
  "terang",
  "pesisir",
  "wastra",
  "warta",
  "senja",
  "gotong",
  "cakrawala",
  "rimba",
  "kenanga",
  "sawah",
  "keraton",
  "praja",
];

describe("registry tema", () => {
  it("memvalidasi semua paket: surface wajib lengkap", () => {
    expect(validasiRegistry()).toEqual([]);
  });

  it("tema bawaan provisioning tenant tersedia di registry", () => {
    expect(resolveTema(TENANT_TEMPLATE.tema.slug)).not.toBeNull();
  });

  it("mendaftarkan keenam belas paket tema dari folder tema", () => {
    expect(Object.keys(TEMA_REGISTRY)).toEqual(SLUG_TERDAFTAR);
    expect(daftarTemaTersedia().map((tema) => tema.slug)).toEqual(SLUG_TERDAFTAR);
  });

  it("manifest setiap paket harus cocok dengan slug registry", () => {
    for (const [slug, paket] of Object.entries(TEMA_REGISTRY)) {
      expect(paket.manifest.slug).toBe(slug);
      expect(paket.manifest.kompatibilitas.trim().length).toBeGreaterThan(0);
      expect(new Set(paket.manifest.surfaces).size).toBe(paket.manifest.surfaces.length);
    }
  });

  it("menolak slug asing (tidak terdaftar)", () => {
    expect(resolveTema("kejahatan")).toBeNull();
    expect(resolveTema("nirwana")).toBeNull();
    expect(resolveTema(null)).toBeNull();
  });

  it("menyediakan token tampilan dari manifest paket", () => {
    for (const slug of SLUG_TERDAFTAR) {
      const token = tokenTema(slug);
      expect(token, `${slug} tanpa token`).not.toBeNull();
      expect(token?.primary).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
    expect(tokenTema("tidak-ada")).toBeNull();
  });

  it("paket tema tidak membawa config opsi per desa", () => {
    expect(existsSync(join(__dirname, "arunika/1.0.0/config.json"))).toBe(false);
    expect(existsSync(join(__dirname, "lumbung/1.0.0/config.json"))).toBe(false);
  });

  it("semua surface wajib didefinisikan", () => {
    for (const d of SURFACE_WAJIB) expect(d).toBeDefined();
  });

  it("setiap paket memiliki renderer komponen untuk semua surface wajib", () => {
    for (const definisi of Object.values(TEMA_REGISTRY)) {
      for (const surface of SURFACE_WAJIB) {
        expect(typeof definisi.pages[surface], `${definisi.manifest.slug}.pages.${surface}`).toBe(
          "function",
        );
      }
    }
  });

  it("arunika menyediakan hero, beranda, dan footer native", () => {
    const paket = TEMA_REGISTRY.arunika;
    expect(typeof paket?.hero, "arunika hero").toBe("function");
    expect(typeof paket?.beranda, "arunika beranda").toBe("function");
    expect(typeof paket?.footer, "arunika footer").toBe("function");
  });

  it("lumbung menyediakan hero, beranda, footer, dan halaman native", () => {
    const paket = TEMA_REGISTRY.lumbung;
    for (const kunci of ["profil", "berita", "statistik", "galeri", "galeriAlbum"] as const) {
      expect(typeof paket?.[kunci], `lumbung ${kunci}`).toBe("function");
    }
    expect(typeof paket?.hero, "lumbung hero").toBe("function");
    expect(typeof paket?.beranda, "lumbung beranda").toBe("function");
    expect(typeof paket?.footer, "lumbung footer").toBe("function");
  });

  it("hanya tema berperuntukan khusus yang diberi label katalog", () => {
    const berlabel = Object.fromEntries(
      daftarTemaTersedia()
        .filter((t) => t.peruntukan)
        .map((t) => [t.slug, t.peruntukan?.label]),
    );
    expect(berlabel).toEqual({
      gotong: "Tema komunitas",
      keraton: "Tema budaya",
      pesisir: "Tema wilayah",
      rimba: "Tema wisata",
      sawah: "Tema wilayah",
      senja: "Tema wisata",
      wastra: "Tema budaya",
    });
    for (const t of daftarTemaTersedia()) {
      if (t.peruntukan) expect(t.peruntukan.cocokUntuk.length).toBeGreaterThan(10);
    }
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
