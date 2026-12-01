import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { PlatformLanding } from "./platform-landing";

describe("PlatformLanding", () => {
  it("menampilkan hero, pilar, fitur, akses, dan footer", () => {
    const html = renderToStaticMarkup(<PlatformLanding />);

    expect(html).toContain("Sistem Informasi Desa");
    expect(html).toContain("Modern, Terpadu,");
    expect(html).toContain("Mudah Digunakan.");
    expect(html).toContain("Website desa");
    expect(html).toContain("Layanan warga");
    expect(html).toContain("Administrasi desa");
    expect(html).toContain("Data penduduk");
    expect(html).toContain("Multi-tenant");
    expect(html).toContain("Warga desa");
    expect(html).toContain("Operator desa");
    expect(html).toContain("Pengelola platform");
    expect(html).toContain("Siap membawa desa");
    expect(html).toContain("FlexiDesa");
  });

  it("menautkan akses peran ke halaman masuk yang benar", () => {
    const html = renderToStaticMarkup(<PlatformLanding />);

    expect(html).toContain('href="/masuk"');
    expect(html).toContain('href="/super-admin"');
    expect(html).toContain("Masuk Super Admin");
  });
});
