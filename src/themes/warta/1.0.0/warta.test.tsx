import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeHeroProps } from "../../types";
import { FooterWarta } from "./footer";
import { HeroWarta } from "./hero";

describe("HeroWarta", { timeout: 15_000 }, () => {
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

  it("menampilkan kop koran dan foto hero hanya bila desa mengunggahnya", () => {
    const tanpaFoto = renderToStaticMarkup(<HeroWarta {...hero} />);
    expect(tanpaFoto).toContain("Warta Mangkai Lama");
    expect(tanpaFoto).toContain("Dari Meja Kepala Desa");
    expect(tanpaFoto).not.toContain("pemandangan-desa");
    expect(tanpaFoto).toContain("/themes/warta/kepala-desa.svg");
    expect(tanpaFoto).toContain("Ajukan Surat Online");
    const denganFoto = renderToStaticMarkup(<HeroWarta {...hero} heroImageUrl="/foto-hero.jpg" />);
    expect(denganFoto).toContain("/foto-hero.jpg");
  });

  it("mengganti CTA bila surat tidak dilayani online", () => {
    const html = renderToStaticMarkup(
      <HeroWarta {...hero} layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }} />,
    );
    expect(html).toContain("Info Layanan Surat");
    expect(html).not.toContain("Ajukan Surat Online");
  });
});

describe("FooterWarta", { timeout: 15_000 }, () => {
  it("menampilkan identitas dan kontak tanpa tautan kabupaten hardcode", () => {
    const html = renderToStaticMarkup(
      <FooterWarta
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
    expect(html).toContain('data-tema="warta"');
    expect(html).toContain("Jl. Desa 1");
    expect(html).toContain("mailto:desa@contoh.id");
    expect(html).not.toMatch(/batubarakab|kabupaten batu bara/i);
  });
});
