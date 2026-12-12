import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeBerandaData, ThemeHeroProps } from "../../types";
import { BerandaCakrawala } from "./beranda";
import { FooterCakrawala } from "./footer";
import { HeroCakrawala } from "./hero";

const penuh: ThemeBerandaData = {
  villageId: 5,
  villageName: "Mangkai Lama",
  location: "Lima Puluh, Kabupaten Batu Bara",
  layananSurat: { online: true, jenisSurat: [], jamLayanan: null },
  statistik: { penduduk: 3582, keluarga: 345, dusun: 4, wargaTerdata: 3500 },
  idm: { tahun: 2025, skor: "0,750", status: "Maju", dimensi: [] },
  berita: [1, 2, 3, 4, 5].map((id) => ({
    id,
    slug: `berita-${id}`,
    judul: `Berita ${id}`,
    tanggal: "30 Apr 2025",
    gambarUrl: null,
  })),
  pengumuman: [{ id: 1, nama: "Jadwal Posyandu", keterangan: null, href: "/pengumuman" }],
  sambutan: { teks: "Selamat datang.", nama: "Budi", jabatan: "Kepala Desa", fotoUrl: null },
  profil: {
    teks: "Desa agraris.",
    gambarUrl: null,
    tautan: [{ href: "/visi-misi", label: "Visi & Misi", deskripsi: "Arah desa" }],
  },
  galeri: { albumSlug: "kegiatan", foto: [{ id: 1, url: "/f.jpg", judul: "Gotong royong" }] },
  agenda: [{ id: 9, judul: "Musdes", tanggal: "2026-12-20", jam: "09.00", lokasi: "Balai Desa" }],
  apbdes: {
    tahun: 2026,
    pendapatan: 1_250_000_000,
    belanja: 1_200_000_000,
    realisasiBelanja: 600_000_000,
  },
};

const kosong: ThemeBerandaData = {
  ...penuh,
  layananSurat: { online: false, jenisSurat: [], jamLayanan: null },
  idm: { tahun: 2025, skor: null, status: null, dimensi: [] },
  berita: [],
  pengumuman: [],
  galeri: { albumSlug: null, foto: [] },
  agenda: undefined,
  apbdes: null,
};

describe("BerandaCakrawala", { timeout: 15_000 }, () => {
  it("menampilkan tujuh blok dengan berita utama + tiga, agenda, APBDes, dan IDM", () => {
    const html = renderToStaticMarkup(<BerandaCakrawala {...penuh} />);
    expect(html).toContain('data-native="cakrawala"');
    expect(html).toContain("Berita 1");
    expect(html).toContain("Berita 4");
    expect(html).not.toContain("Berita 5");
    expect(html).toContain("Jadwal Posyandu");
    expect(html).toContain('href="/agenda/9"');
    expect(html).toContain("APBDes 2026");
    expect(html).toContain("Rp 1,25 M");
    expect(html).toContain("50%");
    expect(html).toContain("Maju");
    expect(html).toContain('href="/layanan/surat"');
    expect(html).toContain('href="/galeri/kegiatan"');
  });

  it("menyembunyikan kabar dan IDM saat kosong, dan surat mengarah ke info layanan", () => {
    const html = renderToStaticMarkup(<BerandaCakrawala {...kosong} />);
    expect(html).not.toContain('id="cakrawala-kabar"');
    expect(html).not.toContain("Indeks Desa Membangun");
    expect(html).not.toContain('href="/layanan/surat"');
    expect(html).toContain("Lihat transparansi anggaran");
    expect(html).toContain("Foto kegiatan desa belum tersedia.");
  });
});

describe("HeroCakrawala", { timeout: 15_000 }, () => {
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
      <HeroCakrawala {...hero} heroImageUrl="/foto-hero.jpg" />,
    );
    expect(denganFoto).toContain("/foto-hero.jpg");
    expect(denganFoto).toContain('data-hero="cakrawala"');
    const tanpaFoto = renderToStaticMarkup(<HeroCakrawala {...hero} />);
    expect(tanpaFoto).toContain("/themes/cakrawala/pemandangan-desa.webp");
    expect(tanpaFoto).toContain("/themes/cakrawala/kepala-desa.svg");
    expect(tanpaFoto).toContain("Ajukan Surat Online");
  });

  it("mengganti CTA bila surat tidak dilayani online", () => {
    const html = renderToStaticMarkup(
      <HeroCakrawala
        {...hero}
        layananSurat={{ online: false, jenisSurat: [], jamLayanan: null }}
      />,
    );
    expect(html).toContain("Info Layanan Surat");
    expect(html).not.toContain("Ajukan Surat Online");
  });
});

describe("FooterCakrawala", { timeout: 15_000 }, () => {
  it("menampilkan identitas dan kontak tanpa tautan kabupaten hardcode", () => {
    const html = renderToStaticMarkup(
      <FooterCakrawala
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
    expect(html).toContain('data-tema="cakrawala"');
    expect(html).toContain("Jl. Desa 1");
    expect(html).toContain("mailto:desa@contoh.id");
    expect(html).not.toMatch(/batubarakab|kabupaten batu bara/i);
  });
});
