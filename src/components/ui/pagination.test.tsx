import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("membangun tautan halaman dari string tanpa fungsi", () => {
    const html = renderToStaticMarkup(
      <Pagination
        hrefBase="/super-admin/audit"
        hrefQuery="q=cari&desa=3"
        page={2}
        pageCount={5}
        summary={<span>Ringkasan</span>}
      />,
    );

    // Halaman 1 tanpa parameter page; filter dipertahankan.
    expect(html).toContain('href="/super-admin/audit?q=cari&amp;desa=3"');
    expect(html).not.toContain("page=1");
    // Halaman lain membawa page + filter.
    expect(html).toContain('href="/super-admin/audit?q=cari&amp;desa=3&amp;page=3"');
    expect(html).toContain('href="/super-admin/audit?q=cari&amp;desa=3&amp;page=5"');
  });

  it("halaman tanpa filter memakai path polos untuk halaman 1", () => {
    const html = renderToStaticMarkup(
      <Pagination hrefBase="/super-admin/audit" page={1} pageCount={3} />,
    );

    expect(html).toContain('href="/super-admin/audit"');
    expect(html).toContain('href="/super-admin/audit?page=2"');
  });

  it("mode klik memakai tombol tanpa tautan", () => {
    const html = renderToStaticMarkup(
      <Pagination onPageChange={() => {}} page={1} pageCount={3} />,
    );

    expect(html).toContain("<button");
    expect(html).not.toContain("<a");
  });
});
