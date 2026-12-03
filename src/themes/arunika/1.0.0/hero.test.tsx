import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeHeroProps } from "../../types";
import { HeroArunika } from "./hero";

const props: ThemeHeroProps = {
  villageId: 2,
  villageName: "Perkebunan Limau Manis",
  location: "Lima Puluh, Kabupaten Batu Bara",
  leaderName: "Budi Santoso",
  leaderRole: "Kepala Desa",
  leaderPhotoUrl: null,
  heroImageUrl: null,
  judulHero: "Sistem Informasi Desa",
  subHero: "Media informasi, layanan publik, dan keterbukaan data.",
  ctaUtama: { href: "/layanan/surat", label: "Ajukan Surat Online" },
  ctaSekunder: { href: "/profil", label: "Lihat Profil Desa" },
};

describe("HeroArunika", () => {
  it("menampilkan judul, nama desa, subjudul, dan kedua aksi", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain('data-hero="arunika"');
    expect(markup).toContain("Portal Resmi Perkebunan Limau Manis");
    expect(markup).toContain("Sistem Informasi Desa");
    expect(markup).toContain("Media informasi, layanan publik");
    expect(markup).toContain('href="/layanan/surat"');
    expect(markup).toContain("Ajukan Surat Online");
    expect(markup).toContain('href="/profil"');
    expect(markup).toContain("Lihat Profil Desa");
    expect(markup).toContain("Budi Santoso");
    expect(markup).toContain("Kepala Desa");
  });

  it("tanpa foto kepala desa memakai monogram, bukan kotak penanda kosong", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain(">BS<");
    expect(markup).not.toContain("Belum tersedia");
    expect(markup).not.toContain("Foto Kepala Desa");
  });

  it("dengan foto kepala desa menampilkan foto dan tanpa monogram", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika {...props} leaderPhotoUrl="/media/kepala-desa.jpg" />,
    );
    expect(markup).toContain("/media/kepala-desa.jpg");
    expect(markup).not.toContain(">BS<");
  });

  it("dengan foto utama menampilkan gambar hero", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} heroImageUrl="/media/hero.jpg" />);
    expect(markup).toContain("/media/hero.jpg");
  });

  it("tanpa kepala desa memakai nama desa untuk monogram dan teks cadangan", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika {...props} leaderName={null} leaderRole={null} />,
    );
    expect(markup).toContain(">PL<");
    expect(markup).toContain("Pemerintah Desa");
    expect(markup).not.toContain("Belum tersedia");
  });

  it("desa belum online: slot CTA utama menjadi kartu info layanan surat", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika
        {...props}
        layananSurat={{
          online: false,
          jenisSurat: [
            { nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] },
            { nama: "Surat Keterangan Usaha", lampiran: [] },
          ],
          jamLayanan: "Senin–Jumat 08.00–15.00",
        }}
      />,
    );
    expect(markup).toContain("Layanan Surat di Kantor Desa");
    expect(markup).toContain("Surat Keterangan Domisili");
    expect(markup).toContain("syarat: KTP, KK");
    expect(markup).toContain("Senin–Jumat 08.00–15.00");
    expect(markup).toContain('href="/layanan"');
    expect(markup).not.toContain("Ajukan Surat Online");
    expect(markup).toContain("Lihat Profil Desa");
  });

  it("tombol sekunder tetap berbentuk pil saat kartu offline tampil", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika {...props} layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }} />,
    );
    expect(markup).toContain("flex flex-wrap items-center gap-3");
    expect(markup).toContain("self-center");
    expect(markup).toContain("Layanan Surat di Kantor Desa");
    expect(markup).toContain("Lihat Profil Desa");
  });

  it("hero memakai tipografi display lebih besar dan kartu kepala desa meregang", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain("clamp(40px,5.5vw,64px)");
    expect(markup).toContain("items-stretch gap-10");
    expect(markup).toContain("justify-between");
  });

  it("desa online: tombol Ajukan Surat Online tetap tampil", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika
        {...props}
        layananSurat={{
          online: true,
          jenisSurat: [{ nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] }],
          jamLayanan: "Senin–Jumat 08.00–15.00",
        }}
      />,
    );
    expect(markup).toContain("Ajukan Surat Online");
    expect(markup).toContain('href="/layanan/surat"');
    expect(markup).not.toContain("Layanan Surat di Kantor Desa");
  });
});
