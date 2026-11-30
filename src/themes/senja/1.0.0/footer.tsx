import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Footer native `senja@1.0.0`.
 *
 * Panel senja pekat bergradasi dengan garis cakrawala amber: merek desa
 * (logo, judul, tagline), navigasi utama, tautan informasi, kontak kantor,
 * dan widget jam. Dipakai `FooterTemaPublik` ketika tenant memakai tema ini.
 */
const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/berita", label: "Berita" },
  { href: "/statistik", label: "Statistik" },
  { href: "/galeri", label: "Galeri" },
  { href: "/layanan/surat", label: "Layanan Surat" },
];

const INFORMASI = [
  { href: "/pengaduan/baru", label: "Lapor & Aspirasi" },
  { href: "/pengaduan/lacak", label: "Lacak Permohonan" },
  { href: "/dokumen", label: "Dokumen Publik" },
  { href: "/transparansi/apbdes", label: "Transparansi APBDes" },
  { href: "/agenda", label: "Agenda Kegiatan" },
];

export function FooterSenja({
  villageName,
  location,
  logoUrl,
  judul,
  tagline,
  alamat,
  telepon,
  email,
  widget,
}: ThemeFooterProps) {
  const tahun = new Date().getFullYear();
  return (
    <footer className={styles.footer} data-native="senja" aria-label="Footer situs desa">
      <span className={styles.footerCakrawala} aria-hidden="true" />
      <div className={styles.footerDalam}>
        <div className={styles.footerMerek}>
          {logoUrl ? (
            <span className={styles.footerLogo}>
              <Image src={logoUrl} alt={villageName ?? "Logo desa"} fill unoptimized sizes="56px" />
            </span>
          ) : (
            <span className={styles.footerLogo} aria-hidden="true">
              <b>{(villageName ?? "D").trim().charAt(0)}</b>
            </span>
          )}
          <div>
            <strong className={styles.footerJudul}>{judul}</strong>
            {location ? <span className={styles.footerLokasi}>{location}</span> : null}
          </div>
          <p className={styles.footerTagline}>{tagline}</p>
          {widget ? <span className={styles.footerJam}>{widget}</span> : null}
        </div>

        <nav className={styles.footerKolom} aria-label="Menu utama">
          <strong className={styles.footerJudulKolom}>Menu</strong>
          <ul>
            {MENU.map((item) => (
              <li key={item.href}>
                <Link className={styles.footerTautan} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.footerKolom} aria-label="Informasi layanan">
          <strong className={styles.footerJudulKolom}>Informasi</strong>
          <ul>
            {INFORMASI.map((item) => (
              <li key={item.href}>
                <Link className={styles.footerTautan} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.footerKolom}>
          <strong className={styles.footerJudulKolom}>Kontak Kantor</strong>
          <ul className={styles.footerKontak}>
            {alamat ? <li>{alamat}</li> : null}
            {telepon ? (
              <li>
                <a href={`tel:${telepon.replace(/[^0-9+]/g, "")}`}>{telepon}</a>
              </li>
            ) : null}
            {email ? (
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            ) : null}
            {!alamat && !telepon && !email ? (
              <li>Kantor desa — jam layanan 08.00–15.00 WIB</li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className={styles.footerBawah}>
        <span>
          © {tahun} {villageName ?? "Pemerintah Desa"}. Hak cipta dilindungi undang-undang.
        </span>
        <span className={styles.footerSenja}>Senja · Tema resmi FlexiDesa</span>
      </div>
    </footer>
  );
}
