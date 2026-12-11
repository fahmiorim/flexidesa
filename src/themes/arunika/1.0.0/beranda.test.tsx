import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeBerandaData } from "../../types";
import { BerandaArunika } from "./beranda";

const penuh: ThemeBerandaData = {
  villageId: 5,
  villageName: "Mangkai Lama",
  location: "Lima Puluh, Kabupaten Batu Bara",
  layananSurat: {
    online: true,
    jenisSurat: [
      { nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] },
      { nama: "Surat Keterangan Usaha", lampiran: ["KTP"] },
    ],
    jamLayanan: "Senin–Jumat 08.00–15.00",
  },
  statistik: { penduduk: 3582, keluarga: 345, dusun: 4, wargaTerdata: 3582 },
  idm: { tahun: 2025, skor: "0,750", status: "Maju", dimensi: [] },
  berita: [
    {
      id: 1,
      slug: "berita-unggulan-desa",
      judul: "Berita Unggulan Desa",
      tanggal: "30 Apr 2025",
      gambarUrl: "/media/berita-utama.jpg",
    },
    {
      id: 2,
      slug: "berita-kedua",
      judul: "Berita Kedua Desa",
      tanggal: "28 Apr 2025",
      gambarUrl: null,
    },
    {
      id: 3,
      slug: "berita-ketiga",
      judul: "Berita Ketiga Desa",
      tanggal: "25 Apr 2025",
      gambarUrl: null,
    },
  ],
  pengumuman: [
    { id: 1, nama: "Musyawarah Desa Bulan Mei", keterangan: "2025", href: "/pengumuman" },
    { id: 2, nama: "Jadwal Pelayanan Libur", keterangan: null, href: "/pengumuman" },
  ],
  sambutan: {
    teks: "Selamat datang di portal resmi Desa Mangkai Lama.",
    nama: "Budi Santoso",
    jabatan: "Kepala Desa",
    fotoUrl: null,
  },
  profil: {
    teks: "Desa Mangkai Lama adalah desa di Kecamatan Lima Puluh.",
    gambarUrl: "/media/profil.jpg",
    tautan: [
      { href: "/visi-misi", label: "Visi & Misi", deskripsi: "Arah pembangunan Mangkai Lama" },
      { href: "/profil#potensi", label: "Potensi Desa", deskripsi: "Potensi unggulan desa" },
      {
        href: "/pemerintahan",
        label: "Struktur Pemerintahan",
        deskripsi: "Susunan perangkat desa",
      },
    ],
  },
  galeri: {
    albumSlug: "kegiatan",
    foto: [
      { id: 1, url: "/media/galeri-1.jpg", judul: "Kegiatan satu" },
      { id: 2, url: "/media/galeri-2.jpg", judul: "Kegiatan dua" },
    ],
  },
  agenda: [
    {
      id: 7,
      judul: "Musyawarah Rencana Pembangunan",
      tanggal: "2025-05-12",
      jam: "09.00",
      lokasi: "Balai Desa",
    },
    { id: 8, judul: "Posyandu Balita", tanggal: "2025-05-15", jam: null, lokasi: null },
  ],
  apbdes: {
    tahun: 2025,
    pendapatan: 1_250_000_000,
    belanja: 1_200_000_000,
    realisasiBelanja: 600_000_000,
  },
};

const sepi: ThemeBerandaData = {
  ...penuh,
  layananSurat: { online: false, jenisSurat: [], jamLayanan: null },
  statistik: { penduduk: 0, keluarga: 0, dusun: 0, wargaTerdata: 0 },
  idm: { tahun: 2025, skor: null, status: null, dimensi: [] },
  berita: [],
  pengumuman: [],
  profil: { ...penuh.profil, gambarUrl: null },
  galeri: { albumSlug: null, foto: [] },
  agenda: [],
  apbdes: null,
};

describe("BerandaArunika", () => {
  it("menampilkan semua lapis bila data lengkap", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain('data-native="arunika"');
    expect(markup).toContain("Layanan untuk Masyarakat");
    expect(markup).toContain("Pengajuan Surat Online");
    expect(markup).toContain("Direktori Desa");
    expect(markup).toContain('href="/pemerintahan"');
    expect(markup).toContain("3.582");
    expect(markup).toContain("Skor IDM 2025");
    expect(markup).toContain("0,750");
    expect(markup).toContain("Berita Unggulan Desa");
    expect(markup).toContain("Musyawarah Desa Bulan Mei");
    expect(markup).toContain("Dari Kepala Desa");
    expect(markup).toContain("Selamat datang di portal resmi Desa Mangkai Lama.");
    expect(markup).toContain("Budi Santoso");
    expect(markup).toContain("/themes/arunika/kepala-desa.webp");
    expect(markup).toContain("Mengenal Desa Mangkai Lama");
    expect(markup).toContain("Visi &amp; Misi");
    expect(markup).toContain("Galeri Kegiatan Desa");
    expect(markup).toContain("/media/galeri-1.jpg");
    expect(markup).not.toContain("Belum ada");
    expect(markup).not.toContain("Belum ditetapkan");
    expect(markup).not.toContain("Belum tersedia");
    expect(markup).not.toContain("Tambahkan foto");
  });

  it("judul berita unggulan memakai teks putih eksplisit di atas scrim elemen nyata", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain('text-white line-clamp-3">Berita Unggulan Desa</strong>');
    expect(markup).toContain("linear-gradient(to_top,rgba(7,24,45,0.92)");
    expect(markup).not.toContain("after:bg-[linear-gradient");
  });

  it("kartu berita utama memakai rasio 4:3 dan judul samping dipotong dua baris", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("aspect-[4/3]");
    expect(markup).toContain("line-clamp-2");
    expect(markup).toContain("line-clamp-3");
  });

  it("foto berita dan profil yang kosong memakai aset pemandangan universal", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...sepi} />);
    expect(markup).toContain("/themes/arunika/pemandangan-desa.webp");
  });

  it("blok data selalu tampil: metrik kosong tampil 0, APBDes mengajak ke transparansi, IDM tersembunyi", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...sepi} />);
    expect(markup).toContain("Desa dalam Angka");
    expect(markup).toContain("Jumlah Penduduk");
    expect(markup).toContain("Kepala Keluarga");
    expect(markup).toContain("Warga Terdata");
    expect(markup).not.toContain("km²");
    expect(markup).toContain('href="/transparansi/apbdes"');
    expect(markup).toContain("dapat dilihat di halaman");
    expect(markup).not.toContain("Skor IDM");
    expect(markup).not.toContain("Agenda Desa");
  });

  it("menampilkan agenda dan ringkasan APBDes bila ada", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("Agenda Desa");
    expect(markup).toContain('href="/agenda/7"');
    expect(markup).toContain("09.00 · Balai Desa");
    expect(markup).toContain("APBDes 2025");
    expect(markup).toContain("Rp 1,25 M");
    expect(markup).toContain("50%");
  });

  it("agenda tetap tampil walau berita dan pengumuman kosong", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...sepi} agenda={penuh.agenda} />);
    expect(markup).toContain("Agenda Desa");
    expect(markup).not.toContain("Kabar Terbaru dari Desa");
  });

  it("urutan selaras Lumbung & Balai: kabar, data, lalu sambutan", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    const kabar = markup.indexOf("Kabar Terbaru dari Desa");
    const data = markup.indexOf("Desa dalam Angka");
    const sambutan = markup.indexOf("Dari Kepala Desa");
    expect(kabar).toBeLessThan(data);
    expect(data).toBeLessThan(sambutan);
  });

  it("desa sepi: berita dan pengumuman hilang, galeri tetap tampil dengan placeholder", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...sepi} />);
    expect(markup).toContain("Layanan untuk Masyarakat");
    expect(markup).toContain("Mengenal Desa Mangkai Lama");
    expect(markup).toContain("Galeri Kegiatan Desa");
    expect(markup).toContain("FOTO TIDAK TERSEDIA");
    expect(markup).not.toContain("/media/galeri-1.jpg");
    expect(markup).not.toContain("Kabar Terbaru dari Desa");
    expect(markup).not.toContain("Pengumuman");
    expect(markup).not.toContain("Belum ada");
    expect(markup).not.toContain("Belum ditetapkan");
  });

  it("desa belum online: kartu besar surat menjadi kartu info (jenis, syarat, jam)", () => {
    const offline: ThemeBerandaData = {
      ...penuh,
      layananSurat: {
        online: false,
        jenisSurat: [
          { nama: "Surat Keterangan Domisili", lampiran: ["KTP", "KK"] },
          { nama: "Surat Keterangan Usaha", lampiran: ["KTP"] },
        ],
        jamLayanan: "Senin–Jumat 08.00–15.00",
      },
    };
    const markup = renderToStaticMarkup(<BerandaArunika {...offline} />);
    expect(markup).toContain("Layanan Surat di Kantor Desa");
    expect(markup).toContain("Surat Keterangan Domisili");
    expect(markup).toContain("syarat: KTP, KK");
    expect(markup).toContain("Senin–Jumat 08.00–15.00");
    expect(markup).toContain('href="/layanan"');
    expect(markup).toContain("Ajukan Surat");
    expect(markup).not.toContain("Pengajuan Surat Online");
    expect(markup).not.toContain("Ajukan Surat Online");
  });

  it("tanpa info layanan surat memakai CTA online lama", () => {
    const tanpaLayanan: ThemeBerandaData = { ...penuh, layananSurat: undefined };
    const markup = renderToStaticMarkup(<BerandaArunika {...tanpaLayanan} />);
    expect(markup).toContain("Pengajuan Surat Online");
    expect(markup).toContain('href="/layanan/surat"');
  });

  it("kartu layanan memakai grid empat kolom ala mockup", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("grid grid-cols-4 gap-3");
  });

  it("sambutan memakai foto kepala desa asli bila ada", () => {
    const berfoto: ThemeBerandaData = {
      ...penuh,
      sambutan: { ...penuh.sambutan, fotoUrl: "/media/kepala-desa.jpg" },
    };
    const markup = renderToStaticMarkup(<BerandaArunika {...berfoto} />);
    expect(markup).toContain("/media/kepala-desa.jpg");
    expect(markup).not.toContain("/themes/arunika/kepala-desa.webp");
  });

  it("sambutan memakai dua kolom: teks di kiri, foto kepala desa di kanan", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("grid-cols-[minmax(0,1fr)_260px]");
    expect(markup).toContain("<figcaption");
    expect(markup).toContain("/themes/arunika/kepala-desa.webp");
  });

  it("tanda tangan sambutan tidak ganda bila nama dan jabatan kosong", () => {
    const tanpaNama: ThemeBerandaData = {
      ...penuh,
      sambutan: { ...penuh.sambutan, nama: null, jabatan: null },
    };
    const markup = renderToStaticMarkup(<BerandaArunika {...tanpaNama} />);
    expect(markup).toContain("Dari Kepala Desa");
    expect((markup.match(/Kepala Desa/g) ?? []).length).toBe(2);
  });

  it("sambutan tampil setelah berita dan sebelum profil", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    const berita = markup.indexOf("Berita Unggulan Desa");
    const sambutan = markup.indexOf("Dari Kepala Desa");
    const profil = markup.indexOf("Mengenal Desa Mangkai Lama");
    expect(berita).toBeGreaterThan(-1);
    expect(sambutan).toBeGreaterThan(berita);
    expect(profil).toBeGreaterThan(sambutan);
  });

  it("tautan profil memakai penempatan grid eksplisit (judul dan deskripsi satu kolom)", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("col-start-2 row-start-1");
    expect(markup).toContain("col-start-2 row-start-2");
    expect(markup).toContain("col-start-1 row-span-2");
  });
});
