import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { SURFACE_WAJIB } from "./types";

const ROOT = process.cwd();
const paket: {
  slug:
    | "arunika"
    | "lumbung"
    | "balai"
    | "bening"
    | "terang"
    | "pesisir"
    | "wastra"
    | "warta"
    | "senja"
    | "gotong"
    | "cakrawala"
    | "rimba"
    | "kenanga"
    | "sawah"
    | "keraton"
    | "praja";
  pages: string;
  /** Utilitas latar/lebar per surface. */
  lebar: Record<string, string>;
}[] = [
  {
    slug: "arunika",
    pages: "src/themes/arunika/1.0.0/pages.tsx",
    lebar: {
      beranda: "w-[min(1240px,calc(100%-40px))]",
      profil: "w-[min(1180px,calc(100%-40px))]",
      konten: "w-[min(1180px,calc(100%-40px))]",
      data: "w-[min(1180px,calc(100%-40px))]",
      media: "w-[min(1180px,calc(100%-40px))]",
      layanan: "w-[min(1040px,calc(100%-40px))]",
    },
  },
  {
    slug: "lumbung",
    pages: "src/themes/lumbung/1.0.0/pages.tsx",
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
    slug: "balai",
    pages: "src/themes/balai/1.0.0/pages.tsx",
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
    slug: "bening",
    pages: "src/themes/bening/1.0.0/pages.tsx",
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
    slug: "terang",
    pages: "src/themes/terang/1.0.0/pages.tsx",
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
    slug: "pesisir",
    pages: "src/themes/pesisir/1.0.0/pages.tsx",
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
    slug: "wastra",
    pages: "src/themes/wastra/1.0.0/pages.tsx",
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
    slug: "warta",
    pages: "src/themes/warta/1.0.0/pages.tsx",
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
    slug: "senja",
    pages: "src/themes/senja/1.0.0/pages.tsx",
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
    slug: "gotong",
    pages: "src/themes/gotong/1.0.0/pages.tsx",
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
    pages: "src/themes/cakrawala/1.0.0/pages.tsx",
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
    slug: "rimba",
    pages: "src/themes/rimba/1.0.0/pages.tsx",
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
    slug: "kenanga",
    pages: "src/themes/kenanga/1.0.0/pages.tsx",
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
    slug: "sawah",
    pages: "src/themes/sawah/1.0.0/pages.tsx",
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
    slug: "keraton",
    pages: "src/themes/keraton/1.0.0/pages.tsx",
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
    slug: "praja",
    pages: "src/themes/praja/1.0.0/pages.tsx",
    lebar: {
      beranda: "w-[min(1240px,calc(100%-40px))]",
      profil: "w-[min(1180px,calc(100%-40px))]",
      konten: "w-[min(1180px,calc(100%-40px))]",
      data: "w-[min(1280px,calc(100%-40px))]",
      media: "w-[min(1320px,calc(100%-40px))]",
      layanan: "w-[min(1040px,calc(100%-40px))]",
    },
  },
];

function source(path: string) {
  return readFileSync(join(ROOT, path), "utf8");
}

describe("visual surface paket tema", () => {
  it.each(paket)("$slug memberi class visual pada keenam surface", (tema) => {
    const pages = source(tema.pages);
    // Paket Tailwind memakai utilitas, bukan CSS module: tiap surface
    // punya lebar efektif sendiri di SURFACE_CLASS pages.tsx.
    for (const surface of SURFACE_WAJIB) {
      expect(pages, `${tema.slug} pages harus memberi lebar ${surface}`).toContain(
        tema.lebar[surface],
      );
    }
  });

  it("Arunika menandai identitas paket, bukan varian layout, pada root tema", () => {
    expect(source("src/themes/arunika/1.0.0/layout.tsx")).toContain('data-tema="arunika"');
  });

  it("Lumbung menandai identitas paket pada root tema", () => {
    expect(source("src/themes/lumbung/1.0.0/layout.tsx")).toContain('data-tema="lumbung"');
  });

  it("Balai menandai identitas paket pada root tema", () => {
    expect(source("src/themes/balai/1.0.0/layout.tsx")).toContain('data-tema="balai"');
  });

  it("Bening dan Terang menandai identitas paket pada root tema", () => {
    expect(source("src/themes/bening/1.0.0/layout.tsx")).toContain('data-tema="bening"');
    expect(source("src/themes/terang/1.0.0/layout.tsx")).toContain('data-tema="terang"');
  });

  it("Pesisir, Wastra, Warta, Senja, Gotong, Cakrawala, Rimba, Kenanga, Sawah, Keraton, dan Praja menandai identitas paket pada root tema", () => {
    for (const slug of [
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
    ]) {
      expect(source(`src/themes/${slug}/1.0.0/layout.tsx`)).toContain(`data-tema="${slug}"`);
    }
  });

  it("semua paket tema memiliki kontrak layout mobile", () => {
    for (const slug of [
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
    ]) {
      const tsx = readdirSync(join(ROOT, `src/themes/${slug}/1.0.0`))
        .filter((nama) => nama.endsWith(".tsx"))
        .map((nama) => source(`src/themes/${slug}/1.0.0/${nama}`))
        .join("\n");
      expect(tsx, slug).toContain("max-[700px]:");
    }
  });
});
