import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { SURFACE_WAJIB } from "./types";

const ROOT = process.cwd();
const paket: {
  slug: "arunika" | "cakrawala" | "samudra" | "songket" | "senja";
  prefix: string;
  pages: string;
  /** Path CSS module; kosong bila tema memakai utilitas Tailwind. */
  css?: string;
  tailwind?: boolean;
  /** Utilitas latar per surface (paket Tailwind yang membedakan surface lewat latar). */
  surfaceKelas?: Record<string, string>;
  /** Lebar kanvas per surface (paket Tailwind tanpa surfaceKelas). */
  lebar?: Record<string, string>;
}[] = [
  {
    slug: "arunika",
    prefix: "surface",
    pages: "src/themes/arunika/1.0.0/pages.tsx",
    tailwind: true,
    lebar: {
      beranda: "w-[min(1240px,calc(100%-40px))]",
      profil: "w-[min(1180px,calc(100%-40px))]",
      konten: "w-[min(1180px,calc(100%-40px))]",
      data: "w-[min(1280px,calc(100%-40px))]",
      media: "w-[min(1320px,calc(100%-40px))]",
      layanan: "w-[min(1040px,calc(100%-40px))]",
    },
  },
  {
    slug: "cakrawala",
    prefix: "surface",
    pages: "src/themes/cakrawala/1.0.0/pages.tsx",
    tailwind: true,
    lebar: {
      beranda: "w-[min(1360px,calc(100%-48px))]",
      profil: "w-[min(1240px,calc(100%-48px))]",
      konten: "w-[min(1120px,calc(100%-48px))]",
      data: "w-[min(1320px,calc(100%-48px))]",
      media: "w-[min(1360px,calc(100%-48px))]",
      layanan: "w-[min(1080px,calc(100%-48px))]",
    },
  },
  {
    slug: "samudra",
    prefix: "permukaan",
    pages: "src/themes/samudra/1.0.0/pages.tsx",
    tailwind: true,
  },
  {
    slug: "songket",
    prefix: "surface",
    pages: "src/themes/songket/1.0.0/pages.tsx",
    tailwind: true,
    lebar: {
      beranda: "pt-0 pb-0 [&_.surfacePita]:hidden",
      profil: "[&>_*:not(.surfacePita)]:w-[min(1080px,100%)]",
      konten: "[&>_*:not(.surfacePita)]:w-[min(1120px,100%)]",
      data: "[&>_*:not(.surfacePita)]:w-[min(1180px,100%)]",
      media: "[&>_*:not(.surfacePita)]:w-[min(1240px,100%)]",
      layanan: "[&>_*:not(.surfacePita)]:w-[min(1140px,100%)]",
    },
  },
  {
    slug: "senja",
    prefix: "surface",
    pages: "src/themes/senja/1.0.0/pages.tsx",
    css: "src/themes/senja/1.0.0/vars.css",
    tailwind: true,
    surfaceKelas: {
      beranda: "bg-(--sj-kanvas)",
      profil: "bg-(--sj-krem)",
      konten: "bg-(--sj-kanvas)",
      data: "bg-(--sj-krem)",
      media: "bg-(--sj-kanvas)",
      layanan: "bg-(--sj-kanvas)",
    },
  },
];

function source(path: string) {
  return readFileSync(join(ROOT, path), "utf8");
}

function kapitalisasi(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

describe("visual surface paket tema", () => {
  it.each(paket)("$slug memberi class visual pada keenam surface", (tema) => {
    const pages = source(tema.pages);

    if (tema.tailwind) {
      // Paket Tailwind memakai utilitas, bukan CSS module.
      if (tema.surfaceKelas) {
        // Senja: tiap surface punya latar sendiri di SURFACE_CLASS pages.tsx.
        for (const surface of SURFACE_WAJIB) {
          expect(pages, `${tema.slug} pages harus memakai ${tema.surfaceKelas[surface]}`).toContain(
            tema.surfaceKelas[surface],
          );
        }
        return;
      }
      // Paket Tailwind memakai utilitas, bukan CSS module: tiap surface
      // punya lebar efektif sendiri di SURFACE_CLASS pages.tsx.
      const lebar: Record<string, string> = tema.lebar ?? {
        beranda: "w-[min(1180px,calc(100%-40px))]",
        profil: "w-[min(74rem,calc(100%-40px))]",
        konten: "w-[min(68rem,calc(100%-40px))]",
        data: "w-[min(78rem,calc(100%-40px))]",
        media: "w-[min(82rem,calc(100%-40px))]",
        layanan: "w-[min(66rem,calc(100%-40px))]",
      };
      for (const surface of SURFACE_WAJIB) {
        expect(pages, `${tema.slug} pages harus memberi lebar ${surface}`).toContain(
          lebar[surface],
        );
      }
      return;
    }

    const css = source(tema.css!);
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
      if (tema.tailwind) {
        // Breakpoint hidup sebagai varian Tailwind di file .tsx paket.
        const tsx = readdirSync(join(ROOT, `src/themes/${tema.slug}/1.0.0`))
          .filter((nama) => nama.endsWith(".tsx"))
          .map((nama) => source(`src/themes/${tema.slug}/1.0.0/${nama}`))
          .join("\n");
        for (const query of breakpoint[tema.slug]) {
          const varian = `max-[${query.replace("@media (max-width: ", "").replace(")", "")}]:`;
          expect(tsx, `${tema.slug} harus punya varian ${varian}`).toContain(varian);
        }
        continue;
      }
      const css = source(tema.css!);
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
