import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeSuratData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Layanan Surat native `senja@1.0.0`.
 *
 * Kanvas formulir hangat bernuansa senja: pengantar layanan, empat jaminan
 * layanan, indeks jenis surat aktif (kode, masa berlaku, jumlah lampiran),
 * lalu formulir pengajuan interaktif yang tetap berasal dari route lewat
 * slot `formulir` — sehingga pencarian surat, validasi, dan pengiriman
 * pengajuan tidak berubah.
 */
const JAMINAN = [
  { ikon: "✓", label: "Proses transparan", teks: "Setiap pengajuan dapat dilacak statusnya." },
  { ikon: "◷", label: "Diproses 1–3 hari kerja", teks: "Berkas lengkap diproses tanpa antre." },
  { ikon: "✉", label: "Pemberitahuan otomatis", teks: "Status terbaru dikirim ke pemohon." },
  { ikon: "▣", label: "Dokumen resmi", teks: "Surat diterbitkan dengan nomor dan tanda tangan." },
];

export function SuratSenja({ villageName, location, jenisSurat, formulir }: ThemeSuratData) {
  return (
    <div className={styles.surat} data-native="senja">
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Layanan Surat</span>
      </nav>

      <header className={styles.suratKepala}>
        <p className={styles.rubrik}>Layanan warga</p>
        <h1 className={styles.suratJudul}>Layanan surat {villageName ?? "Desa"}</h1>
        <p className={styles.suratSub}>
          {location ? `${location} · ` : ""}Ajukan surat keterangan secara daring — pilih jenis
          surat, isi formulir, lalu pantau statusnya.
        </p>
      </header>

      <ul className={styles.suratJaminan}>
        {JAMINAN.map((item) => (
          <li key={item.label}>
            <span aria-hidden="true">{item.ikon}</span>
            <strong>{item.label}</strong>
            <small>{item.teks}</small>
          </li>
        ))}
      </ul>

      <div className={styles.suratGrid}>
        <section className={styles.suratIndeks} aria-labelledby="senja-surat-jenis">
          <h2 id="senja-surat-jenis" className={styles.judulBagian}>
            Jenis surat tersedia
          </h2>
          {jenisSurat.length > 0 ? (
            <ul className={styles.suratDaftar}>
              {jenisSurat.map((surat) => (
                <li key={surat.id} className={styles.suratKartu}>
                  <span className={styles.suratKode}>{surat.kode}</span>
                  <strong>{surat.nama}</strong>
                  {surat.klasifikasi ? <span>{surat.klasifikasi}</span> : null}
                  <small>
                    Masa berlaku {surat.masaBerlakuBulan} {surat.satuanMasaBerlaku ?? "bulan"} ·{" "}
                    {formatNumber(surat.lampiran.length)} lampiran
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.suratKosong}>Belum ada jenis surat yang diterbitkan.</p>
          )}
        </section>

        <div className={styles.suratFormulir}>{formulir}</div>
      </div>
    </div>
  );
}
