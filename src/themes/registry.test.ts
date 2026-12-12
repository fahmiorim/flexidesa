import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { TENANT_TEMPLATE } from "@/features/multi-desa/domain/tenant-template-data";

import {
  ALIAS_SLUG_TEMA,
  daftarKunciRegistry,
  resolveTema,
  slugTerdaftar,
  TEMA_REGISTRY,
  validasiRegistry,
} from "./registry";
import { SURFACE_WAJIB } from "./types";

describe("registry tema", () => {
  it("memvalidasi semua paket: surface wajib lengkap", () => {
    expect(validasiRegistry()).toEqual([]);
  });

  it("tema bawaan provisioning tenant tersedia di registry", () => {
    expect(resolveTema(TENANT_TEMPLATE.tema.slug, TENANT_TEMPLATE.tema.versi)).not.toBeNull();
  });

  it("mendaftarkan ketiga belas paket tema", () => {
    expect(daftarKunciRegistry()).toEqual([
      "arunika@1.0.0",
      "lumbung@1.0.0",
      "balai@1.0.0",
      "bening@1.0.0",
      "terang@1.0.0",
      "pesisir@1.0.0",
      "wastra@1.0.0",
      "warta@1.0.0",
      "senja@1.0.0",
      "gotong@1.0.0",
      "cakrawala@1.0.0",
      "rimba@1.0.0",
      "kenanga@1.0.0",
    ]);
    expect(slugTerdaftar()).toEqual(
      new Set([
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
      ]),
    );
  });

  it("manifest setiap paket harus cocok dengan slug dan versi registry", () => {
    for (const [key, paket] of Object.entries(TEMA_REGISTRY)) {
      expect(`${paket.manifest.slug}@${paket.manifest.version}`).toBe(key);
      expect(paket.manifest.kompatibilitas.trim().length).toBeGreaterThan(0);
      expect(new Set(paket.manifest.surfaces).size).toBe(paket.manifest.surfaces.length);
    }
  });

  it("menolak slug/versi asing (tidak terdaftar)", async () => {
    const { resolveTema } = await import("./registry");
    expect(resolveTema("kejahatan", "9.9.9")).toBeNull();
    expect(resolveTema("arunika", "9.9.9")).toBeNull();
    expect(resolveTema("nirwana", "1.0.0")).toBeNull();
    expect(resolveTema(null, null)).toBeNull();
  });

  it("tidak memiliki alias slug", () => {
    expect(ALIAS_SLUG_TEMA).toEqual({});
  });

  it("paket tema tidak membawa config opsi per desa", () => {
    expect(existsSync(join(__dirname, "arunika/1.0.0/config.json"))).toBe(false);
    expect(existsSync(join(__dirname, "lumbung/1.0.0/config.json"))).toBe(false);
  });

  it("semua surface wajib didefinisikan", () => {
    for (const d of SURFACE_WAJIB) expect(d).toBeDefined();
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

  it("lumbung menyediakan hero, beranda, footer, dan halaman native", () => {
    const paket = TEMA_REGISTRY["lumbung@1.0.0"];
    for (const kunci of ["profil", "berita", "statistik", "galeri", "galeriAlbum"] as const) {
      expect(typeof paket?.[kunci], `lumbung ${kunci}`).toBe("function");
    }
    expect(typeof paket?.hero, "lumbung hero").toBe("function");
    expect(typeof paket?.beranda, "lumbung beranda").toBe("function");
    expect(typeof paket?.footer, "lumbung footer").toBe("function");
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
