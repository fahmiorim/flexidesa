import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ProfilDanGaleri } from "./bagian-profil";

type Props = ComponentProps<typeof ProfilDanGaleri>;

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

const foto = [
  fixture<Props["photos"][number]>({
    id: 1,
    gambar: "/media/galeri-1.jpg",
    judul: "Kegiatan satu",
    keterangan: null,
  }),
];

const dasar: Props = {
  desa,
  profilSejarah: "Sejarah singkat Desa Mangkai Lama.",
  intro: "Selamat datang di portal resmi Desa Mangkai Lama.",
  profileImage: "/media/profil.jpg",
  albumSlug: "kegiatan",
  photos: foto,
};

describe("ProfilDanGaleri", () => {
  it("menampilkan profil, tautan menu, dan galeri bila ada isi", () => {
    const markup = renderToStaticMarkup(<ProfilDanGaleri {...dasar} />);
    expect(markup).toContain("Profil Desa");
    expect(markup).toContain("Sejarah singkat Desa Mangkai Lama.");
    expect(markup).toContain("Visi &amp; Misi");
    expect(markup).toContain("Galeri Kegiatan Desa");
    expect(markup).toContain("/media/galeri-1.jpg");
  });

  it("tautan menu memakai penempatan grid eksplisit (deskripsi tidak terjepit di kolom sempit)", () => {
    const markup = renderToStaticMarkup(<ProfilDanGaleri {...dasar} />);
    expect(markup).toContain("col-start-1 row-span-2");
    expect(markup).toContain("col-start-2 row-start-1");
    expect(markup).toContain("col-start-2 row-start-2");
    expect(markup).toContain("col-start-3 row-span-2");
  });

  it("tanpa foto profil: panel instruksi admin hilang, kartu tetap tampil satu kolom", () => {
    const markup = renderToStaticMarkup(<ProfilDanGaleri {...dasar} profileImage={null} />);
    expect(markup).toContain("Profil Desa");
    expect(markup).toContain("Sejarah singkat Desa Mangkai Lama.");
    expect(markup).not.toContain("Foto Desa");
    expect(markup).not.toContain("Tambahkan foto pada galeri atau slider");
  });

  it("tanpa foto galeri: seksi galeri hilang sepenuhnya", () => {
    const markup = renderToStaticMarkup(
      <ProfilDanGaleri {...dasar} albumSlug={null} photos={[]} />,
    );
    expect(markup).toContain("Profil Desa");
    expect(markup).not.toContain("Galeri Kegiatan Desa");
    expect(markup).not.toContain("Belum ada foto galeri");
  });
});
