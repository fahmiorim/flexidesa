import Link from "next/link";

import type { ThemeJenisSurat, ThemeSuratData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Layanan Surat `songket@1.0.0`.
 *
 * Meja layanan surat: kepala halaman zamrud berpola dengan ilustrasi
 * formulir, empat jaminan layanan, indeks jenis surat aktif (kode, masa
 * berlaku, jumlah lampiran), lalu formulir pengajuan interaktif yang tetap
 * berasal dari route lewat slot `formulir` — sehingga pencarian surat,
 * pemilihan kategori, langkah pengajuan, dan FAQ tidak diduplikasi atau
 * hilang.
 */
const MANFAAT = [
  { ikon: "ϟ", judul: "Mudah", teks: "Mulai pengajuan melalui Area Warga." },
  { ikon: "◷", judul: "Terarah", teks: "Ikuti tahapan pengajuan yang tersedia." },
  { ikon: "✓", judul: "Transparan", teks: "Informasi proses dapat dipantau melalui akun." },
  { ikon: "⌂", judul: "Layanan desa", teks: "Informasi layanan resmi pemerintah desa." },
];

const SATUAN: Readonly<Record<string, string>> = {
  d: "hari",
  w: "minggu",
  M: "bulan",
  y: "tahun",
};

export function SuratSongket({ villageName, location, jenisSurat, formulir }: ThemeSuratData) {
  return (
    <div className={styles.suratHalaman} data-native="songket">
      <header className={styles.suratHero}>
        <span className={styles.profilPola} aria-hidden="true" />
        <div className={styles.suratHeroIsi}>
          <nav className={styles.crumb} aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/layanan">Layanan</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Layanan Surat Online</span>
          </nav>

          <div className={styles.suratHeroGrid}>
            <div>
              <p className={styles.suratEyebrow}>Pelayanan administrasi desa</p>
              <h1 className={styles.newsJudul}>
                Layanan <em>Surat Online</em>
              </h1>
              <p className={styles.newsSub}>
                Pilih jenis surat, cek syarat, lalu ajukan lewat Area Warga
                {villageName ? ` ${villageName}` : ""}
                {location ? ` · ${location}` : ""}.
              </p>
              <div className={styles.suratAksi}>
                <a className={styles.suratTombolUtama} href="#pilih-surat">
                  Pilih jenis surat <span aria-hidden="true">→</span>
                </a>
                <Link className={styles.suratTombolKedua} href="/masuk">
                  Masuk / daftar akun
                </Link>
              </div>
            </div>

            <div className={styles.suratArt} aria-hidden="true">
              <div className={styles.suratKertas}>
                <b>Formulir surat</b>
                <i />
                <i />
                <i />
                <i />
                <span>✓</span>
              </div>
              <span className={styles.suratCentang}>✓</span>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.suratManfaat} aria-label="Jaminan layanan">
        {MANFAAT.map((item) => (
          <article className={styles.suratManfaatItem} key={item.judul}>
            <span className={styles.suratManfaatIkon} aria-hidden="true">
              {item.ikon}
            </span>
            <div>
              <b>{item.judul}</b>
              <small>{item.teks}</small>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.suratJenis} aria-labelledby="songket-jenis-surat">
        <header className={styles.suratJenisKepala}>
          <div>
            <p className={styles.rubrik}>Jenis layanan</p>
            <h2 id="songket-jenis-surat">Surat yang dapat diajukan</h2>
          </div>
          <span className={styles.galCount}>{jenisSurat.length} jenis surat aktif</span>
        </header>

        {jenisSurat.length ? (
          <ul className={styles.suratJenisGrid}>
            {jenisSurat.map((item) => (
              <li key={item.id}>
                <a className={styles.suratJenisKartu} href="#pilih-surat">
                  <span className={styles.suratJenisKode}>{item.kode}</span>
                  <strong>{item.nama}</strong>
                  <small className={styles.suratJenisMeta}>
                    {masaBerlaku(item)}
                    {item.lampiran.length
                      ? ` · ${item.lampiran.length} lampiran`
                      : " · tanpa lampiran"}
                  </small>
                  {item.klasifikasi ? (
                    <small className={styles.suratJenisCatatan}>{item.klasifikasi}</small>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.galKosong}>
            Belum ada jenis surat yang dipublikasikan. Hubungi kantor desa untuk informasi layanan.
          </p>
        )}
      </section>

      <div className={styles.suratFormulir}>{formulir}</div>
    </div>
  );
}

function masaBerlaku(item: ThemeJenisSurat): string {
  if (!item.masaBerlakuBulan) return "Masa berlaku tidak dibatasi";
  const satuan = item.satuanMasaBerlaku
    ? (SATUAN[item.satuanMasaBerlaku] ?? item.satuanMasaBerlaku)
    : "bulan";
  return `Berlaku ${item.masaBerlakuBulan} ${satuan}`;
}
