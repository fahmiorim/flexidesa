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
  statistik: { penduduk: 1234, keluarga: 345, dusun: 4, wargaTerdata: 1234 },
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
};

const sepi: ThemeBerandaData = {
  ...penuh,
  layananSurat: { online: false, jenisSurat: [], jamLayanan: null },
  statistik: { penduduk: 0, keluarga: 0, dusun: 0, wargaTerdata: 0 },
  idm: { tahun: 2025, skor: null, status: null, dimensi: [] },
  berita: [],
  pengumuman: [],
  galeri: { albumSlug: null, foto: [] },
};

describe("BerandaArunika", () => {
  it("menampilkan semua lapis bila data lengkap", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain('data-native="arunika"');
    expect(markup).toContain("Layanan Warga");
    expect(markup).toContain("Ajukan Surat Online");
    expect(markup).toContain("1.234");
    expect(markup).toContain("Skor IDM 2025");
    expect(markup).toContain("0,750");
    expect(markup).toContain("Berita Unggulan Desa");
    expect(markup).toContain("Musyawarah Desa Bulan Mei");
    expect(markup).toContain("Selamat datang di portal resmi Desa Mangkai Lama.");
    expect(markup).toContain("Profil Mangkai Lama");
    expect(markup).toContain("Visi &amp; Misi");
    expect(markup).toContain("Galeri Kegiatan Desa");
    expect(markup).toContain("Tautan Resmi");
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

  it("statistik kosong: sambutan berdampingan dengan panel kepala desa, tidak meregang", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...sepi} />);
    expect(markup).toContain("grid-cols-[1.25fr_0.9fr]");
    expect(markup).toContain('id="arunika-kepala-desa"');
    expect(markup).toContain("Budi Santoso");
    expect(markup).not.toContain("Statistik Desa");
  });

  it("kartu layanan memakai jarak lebih rapat", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("grid grid-cols-3 gap-3");
  });

  it("desa sepi: seksi kosong hilang sepenuhnya, lapis 1 tetap tampil", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...sepi} />);
    expect(markup).toContain("Layanan Warga");
    expect(markup).toContain("Dari Kepala Desa");
    expect(markup).toContain("Profil Mangkai Lama");
    expect(markup).toContain("Tautan Resmi");
    expect(markup).not.toContain("Statistik Desa");
    expect(markup).not.toContain("Skor IDM");
    expect(markup).not.toContain("Berita Terbaru");
    expect(markup).not.toContain("Pengumuman");
    expect(markup).not.toContain("Galeri Kegiatan Desa");
    expect(markup).not.toContain("Belum ada");
    expect(markup).not.toContain("Belum ditetapkan");
  });

  it("desa belum online: slot surat menjadi kartu info (jenis, syarat, jam)", () => {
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
    expect(markup).not.toContain("Ajukan Surat Online");
  });

  it("tanpa info layanan surat memakai CTA online lama", () => {
    const tanpaLayanan: ThemeBerandaData = { ...penuh, layananSurat: undefined };
    const markup = renderToStaticMarkup(<BerandaArunika {...tanpaLayanan} />);
    expect(markup).toContain("Ajukan Surat Online");
    expect(markup).toContain('href="/layanan/surat"');
  });

  it("sambutan tanpa foto memakai monogram, bukan kotak penanda kosong", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain(">BS<");
    expect(markup).not.toContain("Belum tersedia");
  });

  it("tautan profil memakai penempatan grid eksplisit (judul dan deskripsi satu kolom)", () => {
    const markup = renderToStaticMarkup(<BerandaArunika {...penuh} />);
    expect(markup).toContain("col-start-2 row-start-1");
    expect(markup).toContain("col-start-2 row-start-2");
    expect(markup).toContain("col-start-1 row-span-2");
  });
});
