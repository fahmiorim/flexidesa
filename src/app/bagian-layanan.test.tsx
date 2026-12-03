import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BannerIdm } from "./bagian-layanan";

type Props = ComponentProps<typeof BannerIdm>;

function fixture<T>(nilai: Partial<T>): T {
  return nilai as T;
}

const rekapTerisi = fixture<Props["rekapIdm"]>({
  tahun: 2025,
  dimensi: [
    { id: "iks", kode: "iks", label: "Sosial", jumlahIndikator: 3, skor: 0.8 },
    { id: "ike", kode: "ike", label: "Ekonomi", jumlahIndikator: 3, skor: 0.7 },
    { id: "ikl", kode: "ikl", label: "Lingkungan", jumlahIndikator: 3, skor: 0.75 },
  ],
  skor: 0.75,
  status: "Maju",
  jumlahIndikator: 9,
});

const rekapKosong = fixture<Props["rekapIdm"]>({
  tahun: 2025,
  dimensi: [
    { id: "iks", kode: "iks", label: "Sosial", jumlahIndikator: 0, skor: null },
    { id: "ike", kode: "ike", label: "Ekonomi", jumlahIndikator: 0, skor: null },
    { id: "ikl", kode: "ikl", label: "Lingkungan", jumlahIndikator: 0, skor: null },
  ],
  skor: null,
  status: null,
  jumlahIndikator: 0,
});

describe("BannerIdm (model konten Lapis 2)", () => {
  it("menampilkan skor dan status bila IDM terisi", () => {
    const markup = renderToStaticMarkup(
      <BannerIdm namaDesa="Mangkai Lama" rekapIdm={rekapTerisi} tahunIdm={2025} />,
    );
    expect(markup).toContain("Status IDM Mangkai Lama");
    expect(markup).toContain("0,750");
    expect(markup).toContain("Maju");
    expect(markup).toContain("Lihat Status IDM");
  });

  it("IDM belum diisi: banner hilang sepenuhnya, tanpa teks belum diisi", () => {
    const markup = renderToStaticMarkup(
      <BannerIdm namaDesa="Mangkai Lama" rekapIdm={rekapKosong} tahunIdm={2025} />,
    );
    expect(markup).toBe("");
  });
});
