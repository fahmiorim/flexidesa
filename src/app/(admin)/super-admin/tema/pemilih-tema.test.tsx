import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { PemilihTema } from "./pemilih-tema";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

const token = {
  primary: "#2563eb",
  secondary: "#1e40af",
  accent: "#f59e0b",
  background: "#f8fafc",
  surface: "#ffffff",
  text: "#0f172a",
  fontHeading: "sans",
  radius: "sedang",
  style: "terang",
};

const tema = [
  {
    slug: "arunika",
    nama: "Arunika",
    kategori: "umum",
    deskripsi: "Tema umum.",
    tags: [],
    preview: null,
    tokens: token,
    peruntukan: null,
    jumlahDesa: 1,
  },
  {
    slug: "pesisir",
    nama: "Pesisir",
    kategori: "wisata",
    deskripsi: "Tema desa pantai.",
    tags: [],
    preview: null,
    tokens: token,
    peruntukan: { label: "Desa pesisir", cocokUntuk: "desa pantai" },
    jumlahDesa: 0,
  },
] as never;

const desa = [
  { id: 1, namaDesa: "Desa A", temaSlug: "arunika", temaNama: "Arunika" },
  { id: 2, namaDesa: "Desa B", temaSlug: null, temaNama: null },
];

describe("PemilihTema", () => {
  it("memilih desa dari tautan dan menandai tema yang sedang dipakai", () => {
    const html = renderToStaticMarkup(
      <PemilihTema aksi={vi.fn()} desa={desa} desaAwal="1" tema={tema} />,
    );

    expect(html).toContain('name="villageId" value="1"');
    expect(html).toContain("Dipakai desa ini");
    expect(html).toContain("Belum ada tema");
    expect(html).toContain("Wisata");
    expect(html).toContain("(sudah dipakai)");
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*type="submit"/);
  });

  it("desa tanpa tema langsung bisa diterapkan", () => {
    const html = renderToStaticMarkup(
      <PemilihTema aksi={vi.fn()} desa={desa} desaAwal="2" tema={tema} />,
    );

    expect(html).toContain('name="villageId" value="2"');
    expect(html).not.toContain("Dipakai desa ini");
    expect(html).not.toContain("(sudah dipakai)");
  });
});
