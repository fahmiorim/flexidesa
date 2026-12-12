import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeHeroProps } from "../../types";
import { FooterBening } from "./footer";
import { HeroBening } from "./hero";

describe("HeroBening", { timeout: 15_000 }, () => {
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

  it("tidak memuat foto hero dan memakai ilustrasi kepala desa bawaan", () => {
    const html = renderToStaticMarkup(<HeroBening {...hero} heroImageUrl="/foto-hero.jpg" />);
    expect(html).not.toContain("/foto-hero.jpg");
    expect(html).not.toContain("pemandangan-desa");
    expect(html).toContain("/themes/bening/kepala-desa.svg");
    expect(html).toContain("Ajukan Surat Online");
  });

  it("memakai motif riak SVG dan tepi gelombang, bukan gambar raster", () => {
    const html = renderToStaticMarkup(<HeroBening {...hero} />);
    expect(html).toContain('data-hero-kolam="bening"');
    expect(html.match(/<ellipse/g)?.length).toBeGreaterThanOrEqual(5);
    expect(html).toContain("bening-tepi");
    expect(html).not.toMatch(/\.(webp|jpe?g|png)"/);
  });

  it("mengganti CTA bila surat tidak dilayani online", () => {
    const html = renderToStaticMarkup(
      <HeroBening {...hero} layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }} />,
    );
    expect(html).toContain("Info Layanan Surat");
    expect(html).not.toContain("Ajukan Surat Online");
  });
});

describe("FooterBening", { timeout: 15_000 }, () => {
  it("menampilkan identitas dan kontak tanpa tautan kabupaten hardcode", () => {
    const html = renderToStaticMarkup(
      <FooterBening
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
    expect(html).toContain('data-tema="bening"');
    expect(html).toContain("Jl. Desa 1");
    expect(html).toContain("mailto:desa@contoh.id");
    expect(html).not.toMatch(/batubarakab|kabupaten batu bara/i);
  });
});
