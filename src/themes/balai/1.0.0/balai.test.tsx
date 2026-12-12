import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeHeroProps } from "../../types";
import { FooterBalai } from "./footer";
import { HeroBalai } from "./hero";

describe("HeroBalai", { timeout: 15_000 }, () => {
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

  it("memakai foto bawaan paket dan CTA surat online", () => {
    const html = renderToStaticMarkup(<HeroBalai {...hero} />);
    expect(html).toContain("pemandangan-desa.webp");
    expect(html).toContain("kepala-desa.svg");
    expect(html).toContain("Ajukan Surat Online");
  });

  it("tetap menampilkan foto dan kartu kepala desa versi ringkas di ponsel", () => {
    const html = renderToStaticMarkup(<HeroBalai {...hero} />);
    const media = html.slice(html.indexOf('data-hero-media="balai"') - 40);
    expect(media).not.toMatch(/^[^>]*max-\[700px\]:hidden/);
    expect(html).toContain("max-[700px]:aspect-[16/9]");
    expect(html).toContain("max-[700px]:size-11");
  });

  it("mengganti CTA bila surat tidak dilayani online", () => {
    const html = renderToStaticMarkup(
      <HeroBalai {...hero} layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }} />,
    );
    expect(html).toContain("Info Layanan Surat");
    expect(html).not.toContain("Ajukan Surat Online");
  });
});

describe("FooterBalai", { timeout: 15_000 }, () => {
  it("menampilkan identitas dan kontak tanpa tautan kabupaten hardcode", () => {
    const html = renderToStaticMarkup(
      <FooterBalai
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
    expect(html).toContain('data-tema="balai"');
    expect(html).toContain("Jl. Desa 1");
    expect(html).toContain("mailto:desa@contoh.id");
    expect(html).not.toMatch(/batubarakab|kabupaten batu bara/i);
  });
});
