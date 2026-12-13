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

  it("header situs menandai slug tema untuk gaya navbar", () => {
    const sumber = readFileSync("src/app/public-site-layout.tsx", "utf8");
    expect(sumber).toContain("data-navbar={tema?.slug}");
  });
});
