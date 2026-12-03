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
  it("menampilkan judul, nama desa, subjudul, dan kedua aksi mockup", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain('data-hero="arunika"');
    expect(markup).toContain("Portal Resmi Pemerintah Desa Perkebunan Limau Manis");
    expect(markup).toContain("Sistem Informasi Desa");
    expect(markup).toContain("Media informasi, layanan publik");
    expect(markup).toContain('href="/layanan"');
    expect(markup).toContain("Layanan Warga");
    expect(markup).toContain('href="/profil"');
    expect(markup).toContain("Profil Desa");
    expect(markup).toContain("Budi Santoso");
    expect(markup).toContain("Kepala Desa");
  });

  it("menampilkan empat butir kepercayaan di bawah aksi", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain("Transparan");
    expect(markup).toContain("Cepat");
    expect(markup).toContain("Melayani");
    expect(markup).toContain("Berkembang");
    expect(markup).toContain("Desa Mandiri");
    expect(markup).not.toContain("Menuju Desa Mandiri");
  });

  it("kartu kepala desa mengikuti tinggi konten, tidak meregang", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain("self-start");
    expect(markup).not.toContain("justify-between");
  });

  it("tanpa foto kepala desa memakai foto pejabat tanpa muka (gambar kiriman pengguna), bukan monogram", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain("/themes/arunika/kepala-desa.webp");
    expect(markup).not.toContain(">BS<");
    expect(markup).not.toContain("Belum tersedia");
    expect(markup).not.toContain("Foto Kepala Desa");
  });

  it("dengan foto kepala desa menampilkan foto dan tanpa ilustrasi cadangan", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika {...props} leaderPhotoUrl="/media/kepala-desa.jpg" />,
    );
    expect(markup).toContain("/media/kepala-desa.jpg");
    expect(markup).not.toContain("/themes/arunika/kepala-desa.webp");
  });

  it("tanpa foto utama memakai foto pemandangan desa", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain("/themes/arunika/pemandangan-desa.webp");
  });

  it("dengan foto utama menampilkan gambar hero asli", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} heroImageUrl="/media/hero.jpg" />);
    expect(markup).toContain("/media/hero.jpg");
    expect(markup).not.toContain("/themes/arunika/pemandangan-desa.webp");
  });

  it("tanpa kepala desa memakai nama desa dan teks cadangan", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika {...props} leaderName={null} leaderRole={null} />,
    );
    expect(markup).toContain("Perkebunan Limau Manis");
    expect(markup).toContain("Pemerintah Desa");
    expect(markup).not.toContain("Belum tersedia");
  });

  it("hero tidak lagi menampilkan kartu surat; aksi mengikuti mockup", () => {
    const markup = renderToStaticMarkup(
      <HeroArunika
        {...props}
        layananSurat={{
          online: false,
          jenisSurat: [{ nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] }],
          jamLayanan: "Senin–Jumat 08.00–15.00",
        }}
      />,
    );
    expect(markup).not.toContain("Layanan Surat di Kantor Desa");
    expect(markup).not.toContain("Ajukan Surat Online");
    expect(markup).toContain("Layanan Warga");
    expect(markup).toContain("Profil Desa");
  });

  it("hero memakai tipografi display lebih besar", () => {
    const markup = renderToStaticMarkup(<HeroArunika {...props} />);
    expect(markup).toContain("clamp(40px,5.5vw,64px)");
    expect(markup).toContain("items-stretch gap-10");
  });
});
