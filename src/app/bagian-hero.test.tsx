import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { HeroBeranda } from "./bagian-hero";

type Props = ComponentProps<typeof HeroBeranda>;

/**
 * Fixture parsial untuk test markup: hero hanya membaca sebagian kecil data
 * identitas dan perangkat, jadi field lain diisi lewat assertion ini.
 */
function fixture<T>(nilai: Partial<T>): T {
  return nilai as T;
}

const desa = fixture<Props["desa"]>({
  id: 1,
  namaDesa: "Desa Contoh",
  namaKecamatan: "Sei Balai",
  namaKabupaten: "Batu Bara",
  namaPropinsi: "Sumatera Utara",
  logo: null,
});

const leader = fixture<NonNullable<Props["leader"]>>({
  id: 9,
  nama: "Budi",
  gelarDepan: null,
  gelarBelakang: null,
  jabatan: "Kepala Desa",
  foto: null,
  urut: 1,
});

describe("HeroBeranda varian template", () => {
  it("memakai varian klasik secara bawaan", () => {
    const markup = renderToStaticMarkup(
      <HeroBeranda desa={desa} leader={leader} heroImage={null} />,
    );
    expect(markup).toContain('data-varian="klasik"');
    expect(markup).not.toContain("heroLeader");
  });

  it("meneruskan varian template ke markup hero", () => {
    const markup = renderToStaticMarkup(
      <HeroBeranda desa={desa} leader={leader} heroImage={null} varian="modern" />,
    );
    expect(markup).toContain('data-varian="modern"');
    expect(markup).toContain("Kepala Desa");
  });

  it("tanpa foto kepala desa memakai monogram, bukan kotak penanda kosong", () => {
    const markup = renderToStaticMarkup(
      <HeroBeranda desa={desa} leader={leader} heroImage={null} />,
    );
    expect(markup).toContain(">B<");
    expect(markup).not.toContain("Belum tersedia");
    expect(markup).not.toContain("Foto Kepala Desa");
  });

  it("desa belum online: slot CTA utama menjadi kartu info layanan surat", () => {
    const markup = renderToStaticMarkup(
      <HeroBeranda
        desa={desa}
        leader={leader}
        heroImage={null}
        layananSurat={{
          online: false,
          jenisSurat: [{ nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] }],
          jamLayanan: "Senin–Jumat 08.00–15.00",
        }}
      />,
    );
    expect(markup).toContain("Layanan Surat di Kantor Desa");
    expect(markup).toContain("Surat Keterangan Domisili");
    expect(markup).toContain("Senin–Jumat 08.00–15.00");
    expect(markup).toContain('href="/layanan"');
    expect(markup).not.toContain("Ajukan Surat Online");
    expect(markup).toContain("Lihat Profil Desa");
  });

  it("desa online: tombol Ajukan Surat Online tetap tampil", () => {
    const markup = renderToStaticMarkup(
      <HeroBeranda
        desa={desa}
        leader={leader}
        heroImage={null}
        layananSurat={{
          online: true,
          jenisSurat: [{ nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] }],
          jamLayanan: "Senin–Jumat 08.00–15.00",
        }}
      />,
    );
    expect(markup).toContain("Ajukan Surat Online");
    expect(markup).toContain('href="/layanan/surat"');
  });
});
