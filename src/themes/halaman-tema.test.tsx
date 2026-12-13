import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TEMA_REGISTRY } from "./registry";
import type {
  ThemeAlbumDetailData,
  ThemeBeritaData,
  ThemeDefinition,
  ThemeGaleriData,
  ThemeProfilData,
  ThemeStatistikData,
} from "./types";

/**
 * Kontrak bersama halaman dalam 16 tema: Profil, Berita, Statistik, Galeri,
 * dan detail album. Tiap paket menyusun halamannya sendiri, tetapi semuanya
 * wajib mempertahankan anchor bab, filter URL, paginasi, pesan kosong, dan
 * tautan rute asli. Bagian akhir menjaga agar susunan tiap halaman tidak
 * kembali seragam antar tema.
 */

const contohProfil: ThemeProfilData = {
  villageName: "Mangkai Lama",
  location: "Lima Puluh, Kabupaten Batu Bara, Sumatera Utara",
  heroImageUrl: null,
  tentang: {
    teks: "Mangkai Lama adalah desa agraris di pesisir timur Sumatera Utara dengan hamparan sawah, kebun kelapa, dan tradisi gotong royong yang kuat.",
    kepalaDesaNama: "H. Ahmad Syafii",
    kepalaDesaJabatan: "Kepala Desa",
    fotoUrl: null,
    fotoAlt: "Kepala Desa Mangkai Lama",
  },
  fakta: { tahunBerdiri: "1912", penduduk: "3.582", keluarga: "1.045", luasWilayah: "1.240 Ha" },
  sejarah: {
    teks: "Desa ini dibuka oleh para perantau yang menetap di tepi sungai dan membuka sawah.\n\nNama Mangkai diambil dari pohon yang dulu tumbuh di tepi kampung.",
    fotoUrl: null,
  },
  visi: "Terwujudnya Mangkai Lama yang mandiri, sejahtera, dan berbudaya gotong royong.",
  misi: [
    "Meningkatkan kualitas pelayanan publik yang cepat dan terbuka.",
    "Mengembangkan pertanian dan UMKM berbasis potensi lokal.",
    "Membangun infrastruktur desa yang merata.",
  ],
  wilayah: {
    kecamatan: "Lima Puluh",
    kabupaten: "Batu Bara",
    provinsi: "Sumatera Utara",
    dusun: ["Dusun I", "Dusun II", "Dusun III", "Dusun IV"],
    mapUrl: "https://www.google.com/maps?q=3.17,99.4",
  },
  potensi: [
    { judul: "Padi sawah", ringkasan: "Dua kali panen setahun.", lokasi: "Dusun II" },
    { judul: "Gula aren", ringkasan: "Olahan rumah tangga PKK.", lokasi: "Dusun III" },
    { judul: "Kelapa", ringkasan: null, lokasi: null },
  ],
  sarana: [
    { nama: "Kantor Desa", keterangan: "Pelayanan administrasi", lokasi: "Dusun I" },
    { nama: "Puskesmas Pembantu", keterangan: null, lokasi: "Dusun II" },
    { nama: "SD Negeri 01", keterangan: "6 rombel", lokasi: null },
  ],
  dataUmum: { penduduk: "3.582", keluarga: "1.045", dusun: "4" },
};

const item = (id: number, judul: string) => ({
  id,
  slug: `berita-${id}`,
  judul,
  ringkasan: "Warga bersama perangkat desa menuntaskan pekerjaan lebih cepat dari jadwal.",
  kategori: id % 2 ? "Pembangunan" : "Kesehatan",
  tanggal: "12 Des 2026",
  gambarUrl: null,
  dibaca: 120 + id * 7,
});

const contohBerita: ThemeBeritaData = {
  villageName: "Mangkai Lama",
  location: "Lima Puluh",
  query: "",
  kategori: "",
  total: 14,
  halaman: 1,
  jumlahHalaman: 3,
  unggulan: item(1, "Gotong royong perbaikan jalan dusun II rampung lebih cepat"),
  daftar: [
    item(2, "Posyandu balita digelar serentak di empat dusun"),
    item(3, "Panen raya padi sawah meningkat 12 persen"),
    item(4, "Pelatihan UMKM olahan aren untuk ibu-ibu PKK"),
    item(5, "Musyawarah desa bahas RKPDes 2027"),
  ],
  kategoriDaftar: [
    { nama: "Semua Berita", slug: "", jumlah: 14 },
    { nama: "Pembangunan", slug: "pembangunan", jumlah: 6 },
    { nama: "Kesehatan", slug: "kesehatan", jumlah: 5 },
  ],
  populer: [
    item(3, "Panen raya padi sawah meningkat 12 persen"),
    item(2, "Posyandu balita digelar serentak"),
  ],
  agenda: [
    {
      id: 1,
      judul: "Musyawarah Desa RKPDes 2027",
      keterangan: null,
      tanggal: "20 Des 2026",
      jam: "09.00",
      lokasi: "Balai Desa",
    },
  ],
};

const contohStatistik: ThemeStatistikData = {
  villageName: "Mangkai Lama",
  location: "Lima Puluh",
  periode: "Desember 2026",
  penduduk: { total: 3582, lakiLaki: 1810, perempuan: 1772, keluarga: 1045, areaGis: 2 },
  bantuan: { program: 4, peserta: 312 },
  keuangan: {
    tahun: "2026",
    pendapatan: "Rp 1.482.000.000",
    belanja: "Rp 1.455.000.000",
    realisasiBelanja: "Rp 1.010.000.000",
    tersedia: true,
  },
  kelompokUsia: [
    { label: "0–14", total: 920 },
    { label: "15–64", total: 2380 },
    { label: "65+", total: 282 },
  ],
  pendidikan: [
    { label: "SD", total: 1100 },
    { label: "SMP", total: 820 },
    { label: "SMA", total: 960 },
    { label: "Diploma/Sarjana", total: 210 },
  ],
  pekerjaan: [
    { label: "Petani", total: 1240 },
    { label: "Wiraswasta", total: 410 },
    { label: "Buruh", total: 380 },
  ],
  perDusun: [
    { label: "Dusun I", total: 980, lakiLaki: 495, perempuan: 485, keluarga: 290 },
    { label: "Dusun II", total: 870, lakiLaki: 440, perempuan: 430, keluarga: 250 },
  ],
  wilayah: [
    { nama: "Dusun I", pathD: "M20 20 L200 20 L200 240 L20 240 Z" },
    { nama: "Dusun II", pathD: "M200 20 L380 20 L380 240 L200 240 Z" },
  ],
};

const contohGaleri: ThemeGaleriData = {
  villageName: "Mangkai Lama",
  location: "Lima Puluh",
  query: "",
  tipe: "semua",
  kategori: "",
  heroCoverUrl: null,
  album: [1, 2, 3].map((id) => ({
    id,
    slug: `album-${id}`,
    nama: ["HUT RI ke-81", "Gotong royong jalan", "Panen raya"][id - 1] ?? "Album",
    kategori: id === 1 ? "Perayaan" : "Kegiatan",
    jumlahFoto: 6 + id,
    sampulUrl: "/themes/uji/pemandangan-desa.webp",
    tanggal: "17 Agu 2026",
  })),
  kategoriDaftar: [
    { nama: "Perayaan", jumlah: 1 },
    { nama: "Kegiatan", jumlah: 2 },
  ],
  foto: [1, 2, 3, 4, 5, 6].map((id) => ({
    id,
    url: "/themes/uji/pemandangan-desa.webp",
    judul: `Dokumentasi ${id}`,
    albumSlug: "album-1",
    albumNama: "HUT RI ke-81",
  })),
  totalFoto: 21,
  video: [],
};

const contohAlbum: ThemeAlbumDetailData = {
  villageName: "Mangkai Lama",
  location: "Lima Puluh",
  album: {
    slug: "album-1",
    nama: "HUT RI ke-81",
    keterangan: "Lomba dan pawai warga di lapangan desa.",
    kategori: "Perayaan",
    sampulUrl: null,
    tanggal: "17 Agu 2026",
  },
  foto: [1, 2, 3].map((id) => ({
    id,
    url: "/themes/uji/pemandangan-desa.webp",
    judul: `Lomba ${id}`,
    keterangan: id === 1 ? "Panjat pinang" : null,
  })),
};

type Lengkap = Required<
  Pick<ThemeDefinition, "profil" | "berita" | "statistik" | "galeri" | "galeriAlbum">
>;

const TEMA = Object.entries(TEMA_REGISTRY).map(([slug, def]) => [slug, def as Lengkap] as const);

it("ke-16 tema punya halaman dalam sendiri", () => {
  expect(TEMA).toHaveLength(16);
  for (const [, t] of TEMA) {
    for (const k of ["profil", "berita", "statistik", "galeri", "galeriAlbum"] as const) {
      expect(typeof t[k]).toBe("function");
    }
  }
});

describe.each(TEMA)("halaman dalam %s", { timeout: 15_000 }, (_slug, t) => {
  it("Profil memuat semua bab dengan anchor halaman bersama", () => {
    const html = renderToStaticMarkup(<t.profil {...contohProfil} />);
    for (const id of [
      "tentang",
      "sejarah",
      "visi-misi",
      "wilayah",
      "potensi",
      "sarana-prasarana",
    ]) {
      expect(html).toContain(`id="${id}"`);
    }
    // Setiap tautan bab harus punya tujuan; "Data Umum" boleh dilewati paket
    // yang sudah menampilkan angka desa di kepala halaman.
    for (const [, id] of html.matchAll(/<a href="#([a-z-]+)">/g)) {
      expect(html).toContain(`id="${id}"`);
    }
    if (html.includes('id="data-umum"')) expect(html).toContain('href="/statistik"');
    expect(html).toContain("Mengenal");
    expect(html).toContain("Gula aren");
  });

  it("Profil kosong menampilkan pesan, bukan daftar", () => {
    const html = renderToStaticMarkup(
      <t.profil
        {...contohProfil}
        potensi={[]}
        sarana={[]}
        misi={[]}
        sejarah={{ teks: "", fotoUrl: null }}
      />,
    );
    expect(html).toContain("Potensi desa belum dicatat");
    expect(html).toContain("Data sarana belum tersedia");
    expect(html).toContain("Misi desa belum diisi.");
  });

  it("Berita mempertahankan pencarian, kategori, dan paginasi", () => {
    const html = renderToStaticMarkup(
      <t.berita {...contohBerita} kategori="kesehatan" query="posyandu" halaman={2} />,
    );
    expect(html).toContain('action="/berita"');
    expect(html).toContain('name="kategori" value="kesehatan"');
    expect(html).toContain('href="/berita?q=posyandu&amp;kategori=kesehatan&amp;page=3"');
    expect(html).toContain('href="/berita?q=posyandu&amp;kategori=pembangunan"');
    expect(html).toContain("Hapus filter");
    expect(html).toContain('href="/agenda/1"');
  });

  it("Berita kosong dengan filter menawarkan reset", () => {
    const html = renderToStaticMarkup(
      <t.berita
        {...contohBerita}
        query="xyz"
        unggulan={null}
        daftar={[]}
        total={0}
        jumlahHalaman={1}
      />,
    );
    expect(html).toContain("Berita tidak ditemukan");
    expect(html).not.toContain('aria-label="Halaman berita"');
  });

  it("Statistik menampilkan ringkasan, APBDes, grafik, dusun, dan peta", () => {
    const html = renderToStaticMarkup(
      <t.statistik {...contohStatistik} aksiCetak={<button type="button">Cetak</button>} />,
    );
    expect(html).toContain("3.582");
    expect(html).toContain("Rp 1.482.000.000");
    expect(html).toContain("Diploma/Sarjana");
    expect(html).toContain("Dusun II");
    expect(html).toContain('viewBox="0 0 400 260"');
    expect(html).toContain("Cetak");
  });

  it("Statistik tanpa anggaran tetap menautkan transparansi", () => {
    const html = renderToStaticMarkup(
      <t.statistik
        {...contohStatistik}
        keuangan={{ ...contohStatistik.keuangan, tersedia: false }}
        wilayah={[]}
      />,
    );
    expect(html).toContain("belum diterbitkan");
    expect(html).toContain('href="/transparansi/apbdes"');
    expect(html).not.toContain('<svg viewBox="0 0 400 260"');
  });

  it("Galeri memfilter berdasarkan tipe dan kategori lewat URL", () => {
    const html = renderToStaticMarkup(
      <t.galeri {...contohGaleri} tipe="foto" kategori="Perayaan" />,
    );
    expect(html).toContain('href="/galeri?tipe=album&amp;kategori=Perayaan"');
    expect(html).toContain("Momen terbaru");
    expect(html).not.toContain("Cerita dari kegiatan desa");
    expect(html).toContain('href="/galeri/album-1"');
  });

  it("Galeri kosong dan detail album", () => {
    const kosong = renderToStaticMarkup(
      <t.galeri {...contohGaleri} album={[]} foto={[]} video={[]} />,
    );
    expect(kosong).toContain("Galeri masih kosong");
    const album = renderToStaticMarkup(<t.galeriAlbum {...contohAlbum} />);
    expect(album).toContain("Panjat pinang");
    expect(album).toContain('href="/galeri"');
  });
});

/** Urutan blok beserta varian dan pembagian kolomnya: identitas susunan sebuah halaman. */
function susunan(html: string) {
  return [...html.matchAll(/<[a-z]+\b[^>]*\bdata-(?:varian|tata)="([a-z0-9-]+)"[^>]*>/g)]
    .map((m) => {
      const kelas = /class="([^"]*)"/.exec(m[0])?.[1] ?? "";
      const blok = kelas
        .split(" ")
        .filter((k) => k.startsWith("hal-") && !/^hal-(bagian|panel)$/.test(k));
      return `${blok.join(".")}:${m[1]}`;
    })
    .join(" > ");
}

describe("susunan halaman dalam berbeda antar tema", () => {
  const halaman = {
    profil: (t: Lengkap) => <t.profil {...contohProfil} />,
    berita: (t: Lengkap) => <t.berita {...contohBerita} />,
    statistik: (t: Lengkap) => <t.statistik {...contohStatistik} />,
    galeri: (t: Lengkap) => (
      <t.galeri
        {...contohGaleri}
        video={[
          {
            id: 1,
            judul: "Video",
            url: "https://www.youtube.com/embed/x",
            keterangan: null,
            provider: "youtube",
            tanggal: null,
          },
        ]}
      />
    ),
  };
  it.each(Object.entries(halaman))("%s", (_nama, render) => {
    const peta = new Map<string, string>();
    for (const [slug, t] of TEMA) {
      const s = susunan(renderToStaticMarkup(render(t)));
      expect(s.split(" > ").length, slug).toBeGreaterThan(3);
      const kembar = peta.get(s);
      expect(kembar, `${slug} bersusunan sama dengan ${kembar}`).toBeUndefined();
      peta.set(s, slug);
    }
  });
});

describe("footer berbeda antar tema", () => {
  it("kerangka elemen footer tidak ada yang kembar", { timeout: 30_000 }, () => {
    const peta = new Map<string, string>();
    for (const [slug, def] of Object.entries(TEMA_REGISTRY)) {
      const Footer = def.footer;
      if (!Footer) continue;
      const html = renderToStaticMarkup(
        <Footer
          villageName="Desa Uji"
          location="Kecamatan Uji"
          logoUrl={null}
          judul="Sistem Informasi Desa"
          tagline="Tagline desa"
          alamat="Jl. Desa 1"
          telepon="0812"
          email="desa@contoh.id"
        />,
      );
      expect(html, slug).toContain("Jl. Desa 1");
      const kerangka = [...html.matchAll(/<([a-z]+)/g)].map((m) => m[1]).join(" ");
      const kembar = peta.get(kerangka);
      expect(kembar, `footer ${slug} berkerangka sama dengan ${kembar}`).toBeUndefined();
      peta.set(kerangka, slug);
    }
  });
});
