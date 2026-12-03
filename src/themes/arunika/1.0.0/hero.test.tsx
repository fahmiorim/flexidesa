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
});
