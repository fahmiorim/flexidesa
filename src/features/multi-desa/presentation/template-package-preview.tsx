import type { CSSProperties } from "react";

import type { TokenTemplate } from "@/features/multi-desa/domain/template-website";
import { resolveTema } from "@/themes/registry";
import type {
  ThemeBerandaData,
  ThemeHeroProps,
  ThemeLayoutProps,
  ThemePageProps,
} from "@/themes/types";

import styles from "./template-package-preview.module.css";
import { TemplatePreview } from "./template-preview";

const DATA_CONTOH: ThemeBerandaData = {
  villageId: 0,
  villageName: "Desa Contoh",
  location: "Kecamatan Sejahtera, Kabupaten Batu Bara",
  statistik: { penduduk: 1248, keluarga: 386, dusun: 5, wargaTerdata: 1202 },
  idm: {
    tahun: 2025,
    skor: "0,742",
    status: "Desa Maju",
    dimensi: [
      { label: "Sosial", skor: "0,81" },
      { label: "Ekonomi", skor: "0,73" },
      { label: "Lingkungan", skor: "0,69" },
    ],
  },
  berita: [
    {
      id: 1,
      slug: "musyawarah-pembangunan-desa",
      judul: "Musyawarah Desa Bahas Prioritas Pembangunan Tahun Mendatang",
      tanggal: "18 November 2026",
      gambarUrl: null,
    },
    {
      id: 2,
      slug: "pelayanan-terpadu",
      judul: "Pelayanan Administrasi Terpadu Hadir Lebih Dekat dengan Warga",
      tanggal: "12 November 2026",
      gambarUrl: null,
    },
    {
      id: 3,
      slug: "gotong-royong",
      judul: "Warga dan Pemerintah Desa Gelar Gotong Royong Bersama",
      tanggal: "8 November 2026",
      gambarUrl: null,
    },
  ],
  pengumuman: [
    {
      id: 1,
      nama: "Jadwal pelayanan administrasi bulan ini",
      keterangan: "Pengumuman pemerintah desa",
      href: "/pengumuman",
    },
    {
      id: 2,
      nama: "Undangan musyawarah warga",
      keterangan: "Agenda desa",
      href: "/agenda",
    },
  ],
  sambutan: {
    teks: "Bersama membangun desa yang terbuka, maju, dan memberikan pelayanan terbaik bagi seluruh masyarakat.",
    nama: "Nama Kepala Desa",
    jabatan: "Kepala Desa",
    fotoUrl: null,
  },
  profil: {
    teks: "Desa Contoh terus mengembangkan potensi wilayah dan meningkatkan kualitas pelayanan publik melalui kolaborasi pemerintah desa dan masyarakat.",
    gambarUrl: null,
    tautan: [
      { href: "/profil", label: "Profil Desa", deskripsi: "Mengenal desa lebih dekat" },
      { href: "/wilayah", label: "Wilayah", deskripsi: "Informasi wilayah desa" },
      { href: "/potensi", label: "Potensi", deskripsi: "Unggulan dan sumber daya desa" },
    ],
  },
  galeri: { albumSlug: null, foto: [] },
};

const HERO_CONTOH: ThemeHeroProps = {
  villageId: 0,
  villageName: "Desa Contoh",
  location: "Kecamatan Sejahtera, Kabupaten Batu Bara",
  leaderName: "Nama Kepala Desa",
  leaderRole: "Kepala Desa",
  leaderPhotoUrl: null,
  heroImageUrl: null,
  judulHero: "Selamat Datang di",
  subHero: "Portal informasi resmi, layanan publik, dan kabar terbaru dari desa.",
  ctaUtama: { href: "/profil", label: "Jelajahi Desa" },
  ctaSekunder: { href: "/layanan", label: "Lihat Layanan" },
};

export function TemplatePackagePreview({
  slug,
  version,
  name,
  tokens,
  fallbackPreview,
}: {
  slug: string;
  version: string;
  name: string;
  tokens: TokenTemplate;
  fallbackPreview?: string | null;
}) {
  const paket = resolveTema(slug, version);

  if (!paket) {
    return <TemplatePreview name={name} tokens={tokens} preview={fallbackPreview} />;
  }

  const tema = {
    primary: tokens.primary,
    secondary: tokens.secondary,
    accent: tokens.accent,
    background: tokens.background,
    surface: tokens.surface,
    text: tokens.text,
    judulHero: tokens.judulHero,
    fontHeading: tokens.fontHeading,
    radius: tokens.radius,
    layout: tokens.layout,
    style: tokens.style,
  } satisfies NonNullable<ThemeLayoutProps["tema"]>;

  const style = {
    "--public-primary": tokens.primary,
    "--public-secondary": tokens.secondary,
    "--public-accent": tokens.accent,
    "--public-background": tokens.background,
    "--public-surface": tokens.surface,
    "--public-text": tokens.text,
    "--public-heading-font":
      tokens.fontHeading === "serif"
        ? "Georgia, serif"
        : "Inter, ui-sans-serif, system-ui, sans-serif",
    "--public-radius":
      tokens.radius === "kecil" ? "10px" : tokens.radius === "besar" ? "22px" : "15px",
  } as CSSProperties;

  const Layout = paket.layout;
  const Hero = paket.hero;
  const Beranda = paket.beranda;
  const Footer = paket.footer;
  const Page = paket.pages.beranda;

  const layoutProps: Omit<ThemeLayoutProps, "children"> = {
    villageId: 0,
    villageName: DATA_CONTOH.villageName,
    location: DATA_CONTOH.location,
    activePath: "/",
    opsi: paket.defaultOpsi(),
    widgets: paket.widgets,
    tema,
  };

  const pageProps: Omit<ThemePageProps, "children"> = {
    villageId: 0,
    villageName: DATA_CONTOH.villageName,
    location: DATA_CONTOH.location,
    activePath: "/",
    opsi: paket.defaultOpsi(),
    widgets: paket.widgets,
  };

  return (
    <section
      aria-label={`Pratinjau langsung paket tema ${name}`}
      className={styles.frame}
      data-template={slug}
      style={style}
    >
      <div className={styles.browserBar} aria-hidden="true">
        <i />
        <i />
        <i />
        <span>pratinjau.flexidesa.id</span>
      </div>
      <header
        className={styles.siteHeader}
        data-gelap={tokens.style === "gelap" ? "ya" : undefined}
        data-varian={tokens.layout}
      >
        <div className={styles.brand}>
          <span className={styles.logo}>F</span>
          <span>
            <strong>Desa Contoh</strong>
            <small>Kabupaten Batu Bara</small>
          </span>
        </div>
        <nav aria-label="Navigasi contoh">
          <span className={styles.active}>Beranda</span>
          <span>Profil</span>
          <span>Informasi</span>
          <span>Layanan</span>
        </nav>
        <span className={styles.login}>Masuk</span>
      </header>
      <div className={styles.page}>
        <main className={styles.site} data-tema={slug}>
          {Hero ? <Hero {...HERO_CONTOH} /> : null}
          <Layout {...layoutProps}>
            {Beranda ? (
              <Beranda {...DATA_CONTOH} />
            ) : (
              <Page {...pageProps}>
                <div className={styles.fallbackContent}>
                  <p>PORTAL RESMI DESA</p>
                  <h2>Selamat datang di Desa Contoh</h2>
                  <span>Contoh komposisi halaman untuk paket tema ini.</span>
                </div>
              </Page>
            )}
          </Layout>
        </main>
      </div>
      {Footer ? (
        <Footer
          villageName={DATA_CONTOH.villageName}
          location={DATA_CONTOH.location}
          logoUrl={null}
          judul={tokens.judulHero || "Sistem Informasi Desa"}
          tagline={
            tokens.taglineFooter ||
            "Portal informasi resmi desa untuk pelayanan publik yang transparan, informatif, dan mudah diakses masyarakat."
          }
          alamat="Alamat kantor desa contoh"
          telepon="0812-0000-0000"
          email="desa@example.test"
          widget={null}
        />
      ) : (
        <footer className={styles.sharedFooter}>
          <div>
            <strong>{tokens.judulHero || "Sistem Informasi Desa"}</strong>
            <b>{DATA_CONTOH.villageName}</b>
            <span>{tokens.taglineFooter || "Portal informasi resmi dan layanan publik desa."}</span>
          </div>
          <div>
            <strong>Menu</strong>
            <span>Profil Desa · Informasi · Layanan · Kontak</span>
          </div>
          <div>
            <strong>Kontak Desa</strong>
            <span>{DATA_CONTOH.location}</span>
            <span>desa@example.test</span>
          </div>
        </footer>
      )}
      <footer className={styles.previewNote}>
        Render komponen tema asli · Data ilustrasi, bukan data tenant
      </footer>
    </section>
  );
}
