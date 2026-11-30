import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { TemaRenderer } from "@/themes/renderer";
import { resolveTema } from "@/themes/registry";
import { opsiYa, validasiOpsiTenant, warnaDasarDari, type SurfaceKey } from "@/themes/types";

import { FooterTemaPublik } from "../public-theme-footer";
import styles from "./galeri.module.css";

type GalleryShellProps = {
  villageName: string;
  /** Bila diisi, shell memuat tema aktif desa agar tampilan mengikuti template. */
  villageId?: number;
  /** Surface tema yang dirender; detail galeri memakai surface media. */
  surface?: SurfaceKey;
  /** Lokasi desa (kecamatan, kabupaten, provinsi) untuk layout dan footer tema. */
  location?: string;
  /** Logo desa untuk footer tema; null bila tidak ada. */
  logoUrl?: string | null;
  /** Kontak desa untuk footer tema; null bila tidak ada. */
  alamat?: string | null;
  telepon?: string | null;
  email?: string | null;
  /** Path halaman saat ini, diteruskan ke tema agar penanda aktifnya benar. */
  activePath?: string;
  children?: ReactNode;
};

export async function GalleryShell({
  villageName,
  villageId,
  surface = "media",
  location = "",
  logoUrl = null,
  alamat = null,
  telepon = null,
  email = null,
  activePath = "/galeri",
  children,
}: GalleryShellProps) {
  const tema = typeof villageId === "number" ? await muatTemaPublik(villageId) : null;
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const opsiTema = definisiTema ? validasiOpsiTenant(definisiTema.opsi, tema?.templateOptions) : {};
  const warnaDasar = warnaDasarDari(opsiTema) ?? tema?.primary;
  const tampilkanMasuk = opsiYa(opsiTema, "pintasan_masuk");
  return (
    <main
      className={styles.site}
      data-tema={tema?.slug}
      data-gelap={tema?.style === "gelap" ? "ya" : undefined}
      data-varian={tema?.layout ?? "klasik"}
    >
      {tema ? (
        <style>{`main[class*="site"]{--public-primary:${warnaDasar};--public-secondary:${tema.secondary};--public-accent:${tema.accent};--public-background:${tema.background};--public-surface:${tema.surface};--public-text:${tema.text};--public-heading-font:${tema.fontHeading === "serif" ? "Georgia,serif" : "inherit"};--public-radius:${tema.radius}}main[class*="site"]{background-color:var(--public-background)!important;color:var(--public-text)!important}main[class*="site"] h1,main[class*="site"] h2,main[class*="site"] h3{font-family:var(--public-heading-font)}main[class*="site"] a:hover{color:var(--public-accent)}main[class*="site"] [class*="card"]{border-radius:var(--public-radius);background-color:var(--public-surface)}${
          tema.style === "gelap"
            ? 'main[class*="site"]{background-color:var(--public-background)!important;color:var(--public-text)!important}main[class*="site"] :is(p,li,dt,dd,th,td,label,small){color:var(--public-text)!important}'
            : ""
        }`}</style>
      ) : null}
      <header className={styles.header} data-varian={tema?.layout ?? "klasik"}>
        <div className={styles.container + " " + styles.headerInner}>
          <Link href="/" className={styles.brand}>
            {tema?.logoTampil !== false ? (
              <Image src="/images/logo.png" alt="" width={42} height={42} />
            ) : null}
            <span>
              <strong>{tema?.judulHero || villageName}</strong>
              <small>Galeri Desa</small>
            </span>
          </Link>
          <nav aria-label="Navigasi utama">
            <Link href="/">Beranda</Link>
            <Link href="/profil">Profil Desa</Link>
            <Link href="/berita">Berita</Link>
            <Link href="/agenda">Agenda</Link>
          </nav>
          {tampilkanMasuk ? (
            <Link href="/masuk" className={styles.login}>
              Masuk ↗
            </Link>
          ) : null}
        </div>
      </header>

      {typeof villageId === "number" ? (
        <TemaRenderer
          villageId={villageId}
          villageName={villageName}
          location={location}
          activePath={activePath}
          surface={surface}
        >
          {children}
        </TemaRenderer>
      ) : (
        children
      )}

      {tema && typeof villageId === "number" && definisiTema?.footer ? (
        <FooterTemaPublik
          tema={tema}
          definisi={definisiTema}
          data={{ villageId, villageName, location, logoUrl, alamat, telepon, email }}
        />
      ) : (
        <footer className={styles.footer}>
          <div className={styles.container}>
            <strong>{villageName}</strong>
            <span>
              © {new Date().getFullYear()} · Pemerintah {villageName}
            </span>
          </div>
        </footer>
      )}
    </main>
  );
}
