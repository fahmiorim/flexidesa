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

  it("dropdown menu desktop terbuka saat diarahkan kursor atau difokus", () => {
    const sumber = readFileSync("src/app/public-site-layout.tsx", "utf8");
    expect(sumber).toContain('className="nav-grup');
    expect(sumber).toContain('aria-haspopup="true"');
    expect(css).toMatch(/\.nav-grup:hover > \.nav-panel/);
    expect(css).toMatch(/\.nav-grup:focus-within > \.nav-panel/);
  });

  it("header situs menandai slug tema untuk gaya navbar", () => {
    const sumber = readFileSync("src/app/public-site-layout.tsx", "utf8");
    expect(sumber).toContain("data-navbar={tema?.slug}");
  });
});
