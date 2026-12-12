import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BerandaArunika } from "./arunika/1.0.0/beranda";
import { BerandaBalai } from "./balai/1.0.0/beranda";
import { BerandaBening } from "./bening/1.0.0/beranda";
import { BerandaCakrawala } from "./cakrawala/1.0.0/beranda";
import { BerandaGotong } from "./gotong/1.0.0/beranda";
import { BerandaKenanga } from "./kenanga/1.0.0/beranda";
import { BerandaKeraton } from "./keraton/1.0.0/beranda";
import { BerandaLumbung } from "./lumbung/1.0.0/beranda";
import { BerandaPesisir } from "./pesisir/1.0.0/beranda";
import { BerandaPraja } from "./praja/1.0.0/beranda";
import { BerandaRimba } from "./rimba/1.0.0/beranda";
import { BerandaSawah } from "./sawah/1.0.0/beranda";
import { BerandaSenja } from "./senja/1.0.0/beranda";
import { BerandaTerang } from "./terang/1.0.0/beranda";
import type { ThemeBerandaData } from "./types";
import { BerandaWarta } from "./warta/1.0.0/beranda";
import { BerandaWastra } from "./wastra/1.0.0/beranda";

/**
 * Kontrak bersama beranda 16 tema: tiap paket punya susunan sendiri, tetapi
 * semuanya menampilkan data tenant dengan tautan rute asli, menangani data
 * kosong, dan tidak membawa teks pratinjau/contoh.
 */

const penuh: ThemeBerandaData = {
  villageId: 5,
  villageName: "Desa Uji",
  location: "Kecamatan Uji, Kabupaten Uji",
  layananSurat: {
    online: true,
    jenisSurat: [{ nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] }],
    jamLayanan: "08.00–15.00",
  },
  statistik: { penduduk: 3582, keluarga: 345, dusun: 4, wargaTerdata: 3500 },
  idm: { tahun: 2025, skor: "0,750", status: "Maju", dimensi: [] },
  berita: [1, 2, 3, 4, 5].map((id) => ({
    id,
    slug: `berita-${id}`,
    judul: `Judul Berita ${id}`,
    tanggal: "30 Apr 2025",
    gambarUrl: id === 1 ? "/berita-1.jpg" : null,
  })),
  pengumuman: [
    { id: 1, nama: "Jadwal Posyandu", keterangan: "Balai dusun", href: "/pengumuman/1" },
  ],
  sambutan: {
    teks: "Selamat datang di desa.",
    nama: "Budi",
    jabatan: "Kepala Desa",
    fotoUrl: null,
  },
  profil: {
    teks: "Desa agraris yang tumbuh bersama warganya.",
    gambarUrl: null,
    tautan: [{ href: "/visi-misi", label: "Visi & Misi", deskripsi: "Arah desa" }],
  },
  galeri: {
    albumSlug: "kegiatan",
    foto: [1, 2, 3, 4].map((id) => ({ id, url: `/foto-${id}.jpg`, judul: `Foto ${id}` })),
  },
  agenda: [
    { id: 9, judul: "Musyawarah Desa", tanggal: "2026-12-20", jam: "09.00", lokasi: "Balai Desa" },
  ],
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

const TEMA = [
  ["arunika", BerandaArunika],
  ["balai", BerandaBalai],
  ["bening", BerandaBening],
  ["cakrawala", BerandaCakrawala],
  ["gotong", BerandaGotong],
  ["kenanga", BerandaKenanga],
  ["lumbung", BerandaLumbung],
  ["pesisir", BerandaPesisir],
  ["rimba", BerandaRimba],
  ["senja", BerandaSenja],
  ["terang", BerandaTerang],
  ["warta", BerandaWarta],
  ["wastra", BerandaWastra],
  ["sawah", BerandaSawah],
  ["keraton", BerandaKeraton],
  ["praja", BerandaPraja],
] as const;

/** Urutan id bagian (`id="<slug>-…"`) sebagai sidik jari susunan halaman. */
function susunan(html: string, slug: string): string {
  return [...html.matchAll(new RegExp(`id="${slug}-([a-z-]+)"`, "g"))]
    .map((m) => m[1] ?? "")
    .filter((id) => !id.endsWith("judul"))
    .join(">");
}

describe("beranda 16 tema", { timeout: 30_000 }, () => {
  it.each(TEMA)("%s menampilkan data lengkap dengan tautan rute asli", (slug, Beranda) => {
    const html = renderToStaticMarkup(<Beranda {...penuh} />);
    expect(html).toContain(`data-native="${slug}"`);
    expect(html).toContain("Judul Berita 1");
    expect(html).toContain('href="/berita/berita-1"');
    expect(html).toContain("Jadwal Posyandu");
    expect(html).toContain("Musyawarah Desa");
    expect(html).toContain('href="/agenda/9"');
    expect(html).toContain("APBDes 2026");
    expect(html).toContain("50%");
    expect(html).not.toMatch(/<main\b/);
  });

  it.each(TEMA)("%s tidak membawa teks pratinjau atau foto contoh", (slug, Beranda) => {
    for (const data of [penuh, kosong]) {
      const html = renderToStaticMarkup(<Beranda {...data} />).toLowerCase();
      expect(html).not.toContain("pratinjau");
      expect(html).not.toContain("foto contoh");
      expect(html).not.toContain("gambar contoh");
      expect(html).not.toContain("mangkai");
      expect(html).not.toContain(`href="#${slug}-preview`);
    }
  });

  it.each(TEMA)("%s tetap utuh saat data kosong", (_slug, Beranda) => {
    const html = renderToStaticMarkup(<Beranda {...kosong} />);
    expect(html).not.toContain("Judul Berita");
    expect(html).not.toContain("Indeks Desa Membangun");
    expect(html).not.toContain('href="/layanan/surat"');
    expect(html).not.toContain("NaN");
    expect(html).not.toContain("undefined");
  });

  it("susunan bagian tiap tema berbeda satu sama lain", () => {
    const sidik = TEMA.map(([slug, Beranda]) =>
      susunan(renderToStaticMarkup(<Beranda {...penuh} />), slug),
    );
    expect(new Set(sidik).size).toBe(TEMA.length);
  });

  it.each(TEMA)("%s menaruh layanan dan pengumuman sebelum galeri", (_slug, Beranda) => {
    const html = renderToStaticMarkup(<Beranda {...penuh} />);
    const galeri = html.indexOf("/foto-1.jpg");
    expect(galeri).toBeGreaterThan(-1);
    expect(html.indexOf("Surat Keterangan Domisili")).toBeLessThan(galeri);
    expect(html.indexOf("Jadwal Posyandu")).toBeLessThan(galeri);
  });

  it.each(["rimba", "wastra", "kenanga"] as const)(
    "%s membuka beranda dengan layanan desa",
    (slug) => {
      const Beranda = TEMA.find(([s]) => s === slug)![1];
      expect(susunan(renderToStaticMarkup(<Beranda {...penuh} />), slug)).toMatch(/^layanan>/);
    },
  );
});
