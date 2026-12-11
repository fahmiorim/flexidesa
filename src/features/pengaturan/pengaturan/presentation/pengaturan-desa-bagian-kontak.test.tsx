import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TabKontak } from "./pengaturan-desa-bagian-kontak";
import { blankKontak } from "./pengaturan-desa-types";

describe("TabKontak: tautan kabupaten", () => {
  it("menampilkan dan memuat ulang URL resmi kabupaten/kota", () => {
    const markup = renderToStaticMarkup(
      createElement(TabKontak, {
        contact: { ...blankKontak, tautanKabupaten: "https://pemkab.contoh.id" },
        setContact: () => {},
        faqKontak: [],
        setFaqKontak: () => {},
        busy: false,
        save: async () => true,
      }),
    );

    expect(markup).toContain("Website Resmi Kabupaten/Kota");
    expect(markup).toContain('type="url"');
    expect(markup).toContain('value="https://pemkab.contoh.id"');
  });
});
