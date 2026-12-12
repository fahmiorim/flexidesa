import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeHeroProps } from "../../types";
import { FooterTerang } from "./footer";
import { HeroTerang } from "./hero";

describe("HeroTerang", { timeout: 15_000 }, () => {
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
    const html = renderToStaticMarkup(<HeroTerang {...hero} />);
    expect(html).toContain("/themes/terang/pemandangan-desa.webp");
    expect(html).toContain("/themes/terang/kepala-desa.svg");
    expect(html).toContain("Ajukan Surat Online");
  });

  it("menaruh kartu kepala desa di bawah foto, bukan di atasnya", () => {
    const html = renderToStaticMarkup(<HeroTerang {...hero} />);
    const media = html.slice(html.indexOf('data-hero-media="terang"'));
    expect(media).not.toMatch(/absolute -bottom/);
    expect(html).toContain("max-[700px]:aspect-[16/9]");
  });

  it("mengganti CTA bila surat tidak dilayani online", () => {
    const html = renderToStaticMarkup(
      <HeroTerang {...hero} layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }} />,
    );
    expect(html).toContain("Info Layanan Surat");
    expect(html).not.toContain("Ajukan Surat Online");
  });
});

describe("FooterTerang", { timeout: 15_000 }, () => {
  it("menampilkan identitas dan kontak tanpa tautan kabupaten hardcode", () => {
    const html = renderToStaticMarkup(
      <FooterTerang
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
    expect(html).toContain('data-tema="terang"');
    expect(html).toContain("Jl. Desa 1");
    expect(html).toContain("mailto:desa@contoh.id");
    expect(html).not.toMatch(/batubarakab|kabupaten batu bara/i);
  });
});
