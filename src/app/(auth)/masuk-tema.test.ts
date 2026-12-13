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

  it("login warga punya susunan tata letak sendiri di setiap tema", () => {
    const awal = css.indexOf("Susunan halaman masuk warga per tema");
    expect(awal).toBeGreaterThan(-1);
    const bagian = css.slice(awal);
    const susunan = new Set<string>();
    for (const slug of Object.keys(TEMA_REGISTRY)) {
      const pola = new RegExp(
        `\\[data-login="warga"\\]\\[data-tema="${slug}"\\][^{]*\\{([^}]*)\\}`,
        "g",
      );
      const aturan = [...bagian.matchAll(pola)].map((m) => m[1]!.replace(/\s+/g, " ").trim());
      expect(aturan.length, slug).toBeGreaterThan(3);
      expect(
        aturan.some((a) => /grid-template-(columns|areas)|grid-area|display: contents/.test(a)),
        slug,
      ).toBe(true);
      susunan.add(aturan.join("|"));
    }
    expect(susunan.size).toBe(Object.keys(TEMA_REGISTRY).length);
  });

  it("halaman login warga memberi penanda bagian untuk susunan tema", () => {
    for (const kait of ["isi-panel", "isi", "desk", "fitur-daftar", "kaki-panel"]) {
      expect(warga).toContain(`data-lg="${kait}"`);
    }
  });
});
