import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Footer `songket@1.0.0`.
 *
 * Pita zamrud pekat berpola songket tipis: wordmark desa dengan lambang,
 * tagline, kolom navigasi, kolom informasi, dan blok kontak yang memakai
 * alamat/telepon/email tenant. Baris bawah memuat hak cipta, widget paket
 * (jam/statistik), dan lencana layanan. Semua data berasal dari
 * `ThemeFooterProps` yang sama dengan footer bersama.
 */
const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/potensi", label: "Potensi Desa" },
  { href: "/galeri", label: "Galeri" },
];

const INFORMASI = [
  { href: "/berita", label: "Berita Desa" },
  { href: "/pengumuman", label: "Pengumuman" },
  { href: "/agenda", label: "Agenda Kegiatan" },
  { href: "/transparansi/apbdes", label: "Transparansi APBDes" },
  { href: "/statistik", label: "Statistik Desa" },
];

const LAYANAN = [
  { href: "/layanan/surat", label: "Pengajuan Surat" },
  { href: "/layanan", label: "Indeks Layanan" },
  { href: "/pengaduan/baru", label: "Pengaduan Warga" },
  { href: "/pengaduan/lacak", label: "Lacak Permohonan" },
  { href: "/kontak", label: "Kontak Desa" },
];

export function FooterSongket({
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
  return (
    <footer className={styles.footer} data-tema="songket" data-native="songket">
      <span className={styles.footerPola} aria-hidden="true" />

      <div className={styles.footerAtas}>
        <div className={styles.footerMerk}>
          <span className={styles.footerLambang}>
            {logoUrl ? (
              <Image src={logoUrl} alt="" width={44} height={44} unoptimized />
            ) : (
              <i aria-hidden="true">❖</i>
            )}
          </span>
          <div>
            <small>Pemerintah desa</small>
            <strong>{villageName ?? "Desa"}</strong>
            <p>{judul}</p>
          </div>
        </div>
        <p className={styles.footerTagline}>{tagline}</p>
      </div>

      <div className={styles.footerIsi}>
        <nav className={styles.footerKolom} aria-label="Menu situs">
          <strong>Menu</strong>
          {MENU.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className={styles.footerKolom} aria-label="Informasi desa">
          <strong>Informasi</strong>
          {INFORMASI.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className={styles.footerKolom} aria-label="Layanan warga">
          <strong>Layanan</strong>
          {LAYANAN.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.footerKontak}>
          <strong>Kontak</strong>
          <p>
            <span aria-hidden="true">⌖</span>
            {alamat || location || "Alamat kantor desa belum tersedia"}
          </p>
          {telepon ? (
            <p>
              <span aria-hidden="true">✆</span>
              <a href={`tel:${telepon}`}>{telepon}</a>
            </p>
          ) : null}
          {email ? (
            <p>
              <span aria-hidden="true">✉</span>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.footerBawah}>
        <span>
          © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"} · Seluruh hak cipta
          dilindungi
        </span>
        <span className={styles.footerWidget}>{widget ?? null}</span>
        <span className={styles.footerLencana}>Transparan · Informatif · Melayani</span>
      </div>
    </footer>
  );
}
