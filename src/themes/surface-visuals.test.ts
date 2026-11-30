import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { SURFACE_WAJIB } from "./types";

const ROOT = process.cwd();
const paket = [
  {
    slug: "arunika",
    prefix: "surface",
    pages: "src/themes/arunika/1.0.0/pages.tsx",
    css: "src/themes/arunika/1.0.0/theme.module.css",
  },
  {
    slug: "cakrawala",
    prefix: "surface",
    pages: "src/themes/cakrawala/1.0.0/pages.tsx",
    css: "src/themes/cakrawala/1.0.0/theme.module.css",
  },
  {
    slug: "samudra",
    prefix: "permukaan",
    pages: "src/themes/samudra/1.0.0/pages.tsx",
    css: "src/themes/samudra/1.0.0/theme.module.css",
  },
  {
    slug: "songket",
    prefix: "surface",
    pages: "src/themes/songket/1.0.0/pages.tsx",
    css: "src/themes/songket/1.0.0/theme.module.css",
  },
  {
    slug: "senja",
    prefix: "surface",
    pages: "src/themes/senja/1.0.0/pages.tsx",
    css: "src/themes/senja/1.0.0/theme.module.css",
  },
] as const;

function source(path: string) {
  return readFileSync(join(ROOT, path), "utf8");
}

function kapitalisasi(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

describe("visual surface paket tema", () => {
  it.each(paket)("$slug memberi class visual pada keenam surface", (tema) => {
    const pages = source(tema.pages);
    const css = source(tema.css);

    for (const surface of SURFACE_WAJIB) {
      const className = `${tema.prefix}${kapitalisasi(surface)}`;
      expect(pages, `${tema.slug} pages harus memakai styles.${className}`).toContain(
        `styles.${className}`,
      );
      expect(css, `${tema.slug} CSS harus mendefinisikan .${className}`).toContain(`.${className}`);
    }
  });

  it("Arunika menandai identitas paket, bukan varian layout, pada root tema", () => {
    expect(source("src/themes/arunika/1.0.0/layout.tsx")).toContain('data-tema="arunika"');
  });

  it("semua paket tema memiliki kontrak layout mobile", () => {
    const breakpoint = {
      arunika: ["@media (max-width: 700px)"],
      cakrawala: ["@media (max-width: 900px)", "@media (max-width: 620px)"],
      samudra: ["@media (max-width: 900px)", "@media (max-width: 620px)"],
      songket: ["@media (max-width: 900px)", "@media (max-width: 620px)"],
      senja: ["@media (max-width: 900px)", "@media (max-width: 620px)"],
    } as const;
    for (const tema of paket) {
      const css = source(tema.css);
      for (const query of breakpoint[tema.slug]) {
        expect(css, `${tema.slug} harus punya breakpoint ${query}`).toContain(query);
      }
    }
    const preview = source(
      "src/features/multi-desa/presentation/template-package-preview.module.css",
    );
    expect(preview).toContain("@media (max-width: 620px)");
    expect(preview).toContain(".siteHeader nav");
  });
});
