import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeBarisStatistik, ThemeStatistikData, ThemeWilayahStatistik } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Statistik Desa native `senja@1.0.0`.
 *
 * Dasbor demografi bernuansa senja: ringkasan penduduk dengan donat
 * laki-laki/perempuan, bantuan sosial, keuangan APBDes, bilah kelompok
 * usia/pendidikan/pekerjaan, tabel penduduk per dusun, dan peta wilayah.
 * Aksi halaman (misalnya tombol cetak) tetap disediakan route lewat
 * `aksiCetak` agar tidak hilang.
 */
const WARNA_PETA = ["#c2410c", "#ea580c", "#f59e0b", "#7c2d12", "#fb923c", "#fdba74", "#9a3412"];

export function StatistikSenja({
  villageName,
  location,
  periode,
  penduduk,
  bantuan,
  keuangan,
  kelompokUsia,
  pendidikan,
  pekerjaan,
  perDusun,
  wilayah,
  aksiCetak,
}: ThemeStatistikData) {
  const totalJenisKelamin = Math.max(1, penduduk.lakiLaki + penduduk.perempuan);
  const lakiPersen = Math.round((penduduk.lakiLaki / totalJenisKelamin) * 100);
  const perempuanPersen = 100 - lakiPersen;

  return (
    <div className={styles.stat} data-native="senja">
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Statistik Desa</span>
      </nav>

      <header className={styles.statKepala}>
        <div>
          <p className={styles.rubrik}>Data desa</p>
          <h1 className={styles.statJudul}>Statistik {villageName ?? "Desa"}</h1>
          <p className={styles.statSub}>
            {location ? `${location} · ` : ""}Periode {periode}
          </p>
        </div>
        {aksiCetak ? <span className={styles.statAksi}>{aksiCetak}</span> : null}
      </header>

      <section className={styles.statBagian} aria-labelledby="senja-stat-penduduk">
        <h2 id="senja-stat-penduduk" className={styles.judulBagian}>
          Penduduk
        </h2>
        <div className={styles.statKpiGrid}>
          <div className={styles.statKpi}>
            <span>Total penduduk</span>
            <strong>{formatNumber(penduduk.total)}</strong>
            <small>jiwa</small>
          </div>
          <div className={styles.statKpi}>
            <span>Kepala keluarga</span>
            <strong>{formatNumber(penduduk.keluarga)}</strong>
            <small>keluarga</small>
          </div>
          <div className={styles.statKpi}>
            <span>Luas wilayah (GIS)</span>
            <strong>{formatNumber(penduduk.areaGis)}</strong>
            <small>hektare</small>
          </div>
        </div>

        <div className={styles.statDonatWrap}>
          <div
            className={styles.statDonat}
            role="img"
            aria-label={`Laki-laki ${lakiPersen} persen, perempuan ${perempuanPersen} persen`}
            style={{
              background: `conic-gradient(var(--sj-pekat) 0 ${lakiPersen}%, var(--sj-amber) ${lakiPersen}% 100%)`,
            }}
          >
            <span>{formatNumber(penduduk.total)}</span>
            <small>jiwa</small>
          </div>
          <ul className={styles.statLegenda}>
            <li>
              <i className={styles.statTitikPekat} aria-hidden="true" />
              Laki-laki
              <strong>
                {formatNumber(penduduk.lakiLaki)} ({lakiPersen}%)
              </strong>
            </li>
            <li>
              <i className={styles.statTitikAmber} aria-hidden="true" />
              Perempuan
              <strong>
                {formatNumber(penduduk.perempuan)} ({perempuanPersen}%)
              </strong>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.statBagian} aria-labelledby="senja-stat-bantuan">
        <h2 id="senja-stat-bantuan" className={styles.judulBagian}>
          Bantuan sosial
        </h2>
        <div className={styles.statKpiGrid}>
          <div className={styles.statKpi}>
            <span>Program bantuan</span>
            <strong>{formatNumber(bantuan.program)}</strong>
            <small>program aktif</small>
          </div>
          <div className={styles.statKpi}>
            <span>Penerima bantuan</span>
            <strong>{formatNumber(bantuan.peserta)}</strong>
            <small>peserta</small>
          </div>
        </div>
      </section>

      {keuangan.tersedia ? (
        <section className={styles.statBagian} aria-labelledby="senja-stat-keuangan">
          <h2 id="senja-stat-keuangan" className={styles.judulBagian}>
            Keuangan desa {keuangan.tahun}
          </h2>
          <div className={styles.statKeuanganGrid}>
            <div className={styles.statKpi}>
              <span>Pendapatan</span>
              <strong>{keuangan.pendapatan}</strong>
            </div>
            <div className={styles.statKpi}>
              <span>Belanja</span>
              <strong>{keuangan.belanja}</strong>
            </div>
            <div className={styles.statKpi}>
              <span>Realisasi belanja</span>
              <strong>{keuangan.realisasiBelanja}</strong>
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.statBagian} aria-labelledby="senja-stat-kelompok">
        <h2 id="senja-stat-kelompok" className={styles.judulBagian}>
          Komposisi penduduk
        </h2>
        <div className={styles.statBilahGrid}>
          <div>
            <h3>Kelompok usia</h3>
            <BilahStatistik rows={kelompokUsia} />
          </div>
          <div>
            <h3>Pendidikan</h3>
            <BilahStatistik rows={pendidikan} />
          </div>
          <div>
            <h3>Pekerjaan</h3>
            <BilahStatistik rows={pekerjaan} />
          </div>
        </div>
      </section>

      {perDusun.length > 0 ? (
        <section className={styles.statBagian} aria-labelledby="senja-stat-dusun">
          <h2 id="senja-stat-dusun" className={styles.judulBagian}>
            Penduduk per dusun
          </h2>
          <div className={styles.statTabelWrap}>
            <table className={styles.statTabel}>
              <thead>
                <tr>
                  <th>Dusun</th>
                  <th>Total</th>
                  <th>Laki-laki</th>
                  <th>Perempuan</th>
                  <th>Keluarga</th>
                </tr>
              </thead>
              <tbody>
                {perDusun.map((dusun) => (
                  <tr key={dusun.label}>
                    <th scope="row">{dusun.label}</th>
                    <td>{formatNumber(dusun.total)}</td>
                    <td>{formatNumber(dusun.lakiLaki)}</td>
                    <td>{formatNumber(dusun.perempuan)}</td>
                    <td>{formatNumber(dusun.keluarga)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {wilayah.length > 0 ? (
        <section className={styles.statBagian} aria-labelledby="senja-stat-peta">
          <h2 id="senja-stat-peta" className={styles.judulBagian}>
            Peta wilayah
          </h2>
          <PetaWilayah wilayah={wilayah} />
        </section>
      ) : null}

      {aksiCetak ? <div className={styles.statCtaAksi}>{aksiCetak}</div> : null}
    </div>
  );
}

function BilahStatistik({ rows }: { rows: ThemeBarisStatistik[] }) {
  const maks = Math.max(1, ...rows.map((row) => row.total));
  if (rows.length === 0) return <p className={styles.statKosong}>Belum ada data.</p>;
  return (
    <ul className={styles.statBilah}>
      {rows.map((row) => (
        <li key={row.label} className={styles.statBilahBaris}>
          <span className={styles.statBilahLabel}>{row.label}</span>
          <span className={styles.statBilahLuar}>
            <i style={{ width: `${Math.round((row.total / maks) * 100)}%` }} />
          </span>
          <strong>{formatNumber(row.total)}</strong>
        </li>
      ))}
    </ul>
  );
}

function PetaWilayah({ wilayah }: { wilayah: ThemeWilayahStatistik[] }) {
  return (
    <div className={styles.statPetaWrap}>
      <svg
        className={styles.statPeta}
        viewBox="0 0 400 260"
        role="img"
        aria-label="Peta wilayah desa"
      >
        {wilayah.map((item, index) =>
          item.pathD ? (
            <path
              key={item.nama}
              d={item.pathD}
              fill={WARNA_PETA[index % WARNA_PETA.length]}
              stroke={WARNA_PETA[index % WARNA_PETA.length]}
            />
          ) : null,
        )}
      </svg>
      <ul className={styles.statPetaLegenda}>
        {wilayah.map((item, index) => (
          <li key={item.nama}>
            <i style={{ background: WARNA_PETA[index % WARNA_PETA.length] }} aria-hidden="true" />
            {item.nama}
          </li>
        ))}
      </ul>
    </div>
  );
}
