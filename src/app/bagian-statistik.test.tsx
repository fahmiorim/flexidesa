import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { SambutanStatistik } from "./bagian-statistik";

type Props = ComponentProps<typeof SambutanStatistik>;

function fixture<T>(nilai: Partial<T>): T {
  return nilai as T;
}

const leader = fixture<NonNullable<Props["leader"]>>({
  id: 9,
  nama: "Budi Santoso",
  gelarDepan: null,
  gelarBelakang: null,
  jabatan: "Kepala Desa",
  foto: null,
  urut: 1,
});

const statistikTerisi = fixture<Props["statistik"]>({
  total: 1234,
  keluarga: 345,
  perDusun: [
    { label: "Dusun 1", total: 700, keluarga: 200 },
    { label: "Dusun 2", total: 534, keluarga: 145 },
  ],
});

const statistikKosong = fixture<Props["statistik"]>({
  total: 0,
  keluarga: 0,
  perDusun: [],
});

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

describe("SambutanStatistik (model konten Lapis 2)", () => {
  it("menampilkan sambutan, statistik, dan ubin IDM bila ada isi", () => {
    const markup = renderToStaticMarkup(
      <SambutanStatistik
        intro="Selamat datang di Desa Mangkai Lama."
        leader={leader}
        statistik={statistikTerisi}
        rekapIdm={rekapTerisi}
        tahunIdm={2025}
      />,
    );
    expect(markup).toContain("Sambutan Kepala Desa");
    expect(markup).toContain("Selamat datang di Desa Mangkai Lama.");
    expect(markup).toContain("Statistik Desa");
    expect(markup).toContain("1.234");
    expect(markup).toContain("Skor IDM 2025");
    expect(markup).toContain("0,750");
  });

  it("desa sepi: kartu statistik hilang, sambutan tetap tampil", () => {
    const markup = renderToStaticMarkup(
      <SambutanStatistik
        intro="Selamat datang di Desa Mangkai Lama."
        leader={leader}
        statistik={statistikKosong}
        rekapIdm={rekapKosong}
        tahunIdm={2025}
      />,
    );
    expect(markup).toContain("Sambutan Kepala Desa");
    expect(markup).toContain("Selamat datang di Desa Mangkai Lama.");
    expect(markup).not.toContain("Statistik Desa");
    expect(markup).not.toContain("Skor IDM");
    expect(markup).not.toContain("Belum ditetapkan");
  });

  it("statistik terisi tetapi IDM kosong: ubin IDM hilang tanpa bar Belum ditetapkan", () => {
    const markup = renderToStaticMarkup(
      <SambutanStatistik
        intro="Selamat datang di Desa Mangkai Lama."
        leader={leader}
        statistik={statistikTerisi}
        rekapIdm={rekapKosong}
        tahunIdm={2025}
      />,
    );
    expect(markup).toContain("Statistik Desa");
    expect(markup).toContain("1.234");
    expect(markup).not.toContain("Skor IDM");
    expect(markup).not.toContain("Belum ditetapkan");
  });
});
