import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeHeroProps } from "../../types";
import { FooterKeraton } from "./footer";
import { HeroKeraton } from "./hero";

describe("HeroKeraton", { timeout: 15_000 }, () => {
  const hero: ThemeHeroProps = {
    villageId: 5,
    villageName: "Mangkai Lama",
    location: "Lima Puluh",
    leaderName: null,
    leaderRole: null,
    leaderPhotoUrl: null,
    heroImageUrl: null,
    judulHero: "Sistem Informasi Desa",
    subHero: "Sub",
    ctaUtama: { href: "/layanan/surat", label: "Ajukan Surat Online" },
    ctaSekunder: { href: "/profil", label: "Lihat Profil Desa" },
  };

  it("memakai foto hero desa bila ada dan foto bawaan paket bila kosong", () => {
    const denganFoto = renderToStaticMarkup(
      <HeroKeraton {...hero} heroImageUrl="/foto-hero.jpg" />,
    );
    expect(denganFoto).toContain("/foto-hero.jpg");
    expect(denganFoto).toContain('data-hero="keraton"');
    const tanpaFoto = renderToStaticMarkup(<HeroKeraton {...hero} />);
    expect(tanpaFoto).toContain("/themes/keraton/pemandangan-desa.webp");
    expect(tanpaFoto).toContain("/themes/keraton/kepala-desa.svg");
    expect(tanpaFoto).toContain("Ajukan Surat Online");
  });

  it("mengganti CTA bila surat tidak dilayani online", () => {
    const html = renderToStaticMarkup(
      <HeroKeraton {...hero} layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }} />,
    );
    expect(html).toContain("Info Layanan Surat");
    expect(html).not.toContain("Ajukan Surat Online");
  });
});

describe("FooterKeraton", { timeout: 15_000 }, () => {
  it("menampilkan identitas dan kontak tanpa tautan kabupaten hardcode", () => {
    const html = renderToStaticMarkup(
      <FooterKeraton
        villageName="Mangkai Lama"
        location="Lima Puluh"
        logoUrl={null}
        judul="Sistem Informasi Desa"
        tagline="Tagline"
        alamat="Jl. Desa 1"
        telepon="0812"
        email="desa@contoh.id"
      />,
    );
    expect(html).toContain('data-tema="keraton"');
    expect(html).toContain("Jl. Desa 1");
    expect(html).toContain("mailto:desa@contoh.id");
    expect(html).not.toMatch(/batubarakab|kabupaten batu bara/i);
  });
});
