import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { TEMA_REGISTRY } from "@/themes/registry";

const css = readFileSync("src/app/globals.css", "utf8");
const admin = readFileSync("src/app/(auth)/masuk-admin/page.tsx", "utf8");
const warga = readFileSync("src/app/(auth)/masuk/page.tsx", "utf8");

describe("halaman masuk mengikuti tema desa", () => {
  it("halaman admin dan warga memasang tema publik desa", () => {
    expect(admin).toContain('data-login="admin" data-tema={tema?.slug}');
    expect(warga).toContain('data-login="warga" data-tema={tema?.slug}');
    expect(admin).toContain("muatTemaPublik(desa.id).catch(() => null)");
    expect(warga).toContain("muatTemaPublik(desa.id).catch(() => null)");
  });

  it("setiap tema punya gaya khas di halaman masuk", () => {
    for (const slug of Object.keys(TEMA_REGISTRY)) {
      expect(css, slug).toContain(`[data-login][data-tema="${slug}"]`);
    }
  });

  it("warna formulir memakai token tema, bukan warna tetap", () => {
    expect(css).toMatch(
      /\[data-login\]\[data-tema\] \.login-form-stack \.login-submit \{[^}]*var\(--ed-primary\)/,
    );
  });
});
