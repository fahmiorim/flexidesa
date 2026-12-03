import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BeritaPengumuman } from "./bagian-konten";

type Props = ComponentProps<typeof BeritaPengumuman>;

function fixture<T>(nilai: Partial<T>): T {
  return nilai as T;
}

const desa = fixture<Props["desa"]>({
  id: 5,
  namaDesa: "Mangkai Lama",
  namaKecamatan: "Lima Puluh",
  namaKabupaten: "Batu Bara",
  namaPropinsi: "Sumatera Utara",
  logo: null,
});

const berita = [
  fixture<Props["berita"][number]>({
    id: 1,
    slug: "berita-unggulan-desa",
    judul: "Berita Unggulan Desa",
    gambar: "/media/berita-utama.jpg",
    terbitPada: new Date("2025-04-30T00:00:00Z"),
    createdAt: new Date("2025-04-30T00:00:00Z"),
  }),
  fixture<Props["berita"][number]>({
    id: 2,
    slug: "berita-kedua",
    judul: "Berita Kedua Desa",
    gambar: null,
    terbitPada: new Date("2025-04-28T00:00:00Z"),
    createdAt: new Date("2025-04-28T00:00:00Z"),
  }),
];

const pengumuman = [
  fixture<Props["announcements"][number]>({
    id: 1,
    nama: "Musyawarah Desa Bulan Mei",
    keterangan: "2025",
    tahun: 2025,
    tautan: "/pengumuman",
  }),
];

describe("BeritaPengumuman (model konten Lapis 2)", () => {
  it("menampilkan berita dan pengumuman bila ada isi", () => {
    const markup = renderToStaticMarkup(
      <BeritaPengumuman desa={desa} berita={berita} announcements={pengumuman} />,
    );
    expect(markup).toContain("Berita Terbaru");
    expect(markup).toContain("Berita Unggulan Desa");
    expect(markup).toContain("Pengumuman");
    expect(markup).toContain("Musyawarah Desa Bulan Mei");
    expect(markup).not.toContain("Belum ada");
  });

  it("judul berita unggulan memakai teks putih eksplisit di atas scrim elemen nyata", () => {
    const markup = renderToStaticMarkup(
      <BeritaPengumuman desa={desa} berita={berita} announcements={pengumuman} />,
    );
    expect(markup).toContain('text-white">Berita Unggulan Desa</strong>');
    expect(markup).toContain("linear-gradient(to_top,rgba(7,24,45,0.92)");
    expect(markup).not.toContain("after:bg-[linear-gradient");
  });

  it("tanpa berita dan pengumuman seluruh seksi hilang", () => {
    const markup = renderToStaticMarkup(
      <BeritaPengumuman desa={desa} berita={[]} announcements={[]} />,
    );
    expect(markup).toBe("");
  });

  it("hanya berita: kartu pengumuman hilang", () => {
    const markup = renderToStaticMarkup(
      <BeritaPengumuman desa={desa} berita={berita} announcements={[]} />,
    );
    expect(markup).toContain("Berita Terbaru");
    expect(markup).not.toContain("Pengumuman");
    expect(markup).not.toContain("Belum ada");
  });

  it("hanya pengumuman: kartu berita hilang", () => {
    const markup = renderToStaticMarkup(
      <BeritaPengumuman desa={desa} berita={[]} announcements={pengumuman} />,
    );
    expect(markup).toContain("Pengumuman");
    expect(markup).not.toContain("Berita Terbaru");
    expect(markup).not.toContain("Belum ada");
  });
});
