import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { TEMA_REGISTRY } from "@/themes/registry";

const css = readFileSync("src/app/globals.css", "utf8");

describe("navbar per tema", () => {
  it("setiap tema punya gaya navbar sendiri", () => {
    for (const slug of Object.keys(TEMA_REGISTRY)) {
      expect(css, slug).toMatch(new RegExp(`header\\[data-navbar="${slug}"\\] \\{`));
    }
  });

  it("bentuk bilah navbar tidak seragam: ada dua tingkat, rapat kanan, kapsul, dan tab", () => {
    const bentuk = css.slice(css.indexOf("Bentuk bilah navbar per tema"));
    for (const slug of ["balai", "lumbung", "bening", "gotong", "sawah"]) {
      expect(bentuk, slug).toContain(`[data-navbar="${slug}"]`);
    }
  });

  it("dropdown desktop: hover hanya di perangkat berkursor, ketuk/klik lewat state", () => {
    const sumber = readFileSync("src/app/public-site-layout.tsx", "utf8");
    expect(sumber).toContain("<NavGrup");
    expect(css).toMatch(/\.nav-grup\[data-buka\] > \.nav-panel/);
    expect(css).toMatch(
      /@media \(hover: hover\) \{\s*header\[data-navbar\] \.nav-grup:hover > \.nav-panel/,
    );
  });

  it("Arunika dan Pesisir punya bentuk bilah sendiri", () => {
    expect(css).toMatch(/header\[data-navbar="arunika"\] \.nav-isi \{[^}]*border-radius: 20px/);
    expect(css).toMatch(/header\[data-navbar="pesisir"\] \{\s*position: fixed/);
    expect(css).toContain("animation-timeline: scroll(root)");
  });

  it("navbar ponsel tidak memotong tombol Masuk", () => {
    expect(css).toMatch(
      /@media \(max-width: 440px\)[\s\S]*?\.nav-masuk > span \{\s*position: absolute/,
    );
  });

  it("header situs menandai slug tema untuk gaya navbar", () => {
    const sumber = readFileSync("src/app/public-site-layout.tsx", "utf8");
    expect(sumber).toContain("data-navbar={tema?.slug}");
  });
});
