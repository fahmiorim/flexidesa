import Link from "next/link";

import type { ThemeBarisStatistik, ThemeStatistikData, ThemeWilayahStatistik } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Statistik Desa `songket@1.0.0`.
 *
 * Aula data bergaya papan informasi desa: kepala halaman zamrud dengan
 * periode data, enam kartu kunci, donat komposisi gender, bilah kelompok
 * usia/pendidikan/pekerjaan, tabel penduduk per dusun lengkap dengan baris
 * total, peta wilayah GIS, lalu kartu sosial dan APBDes. Semua angka berasal
 * dari `ThemeStatistikData`; aksi halaman (tombol cetak) tetap diteruskan
 * route lewat `aksiCetak` agar tidak hilang.
 */
const WARNA_PETA = ["#065f46", "#0f766e", "#a16207", "#1d4ed8", "#7c3aed", "#b91c1c"];

export function StatistikSongket({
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
  const totalGender = penduduk.lakiLaki + penduduk.perempuan;
  const lakiPersen = totalGender ? Math.round((penduduk.lakiLaki / totalGender) * 100) : 0;
  const perempuanPersen = totalGender ? 100 - lakiPersen : 0;
  const rataKk = penduduk.keluarga
    ? Math.round(penduduk.total / Math.max(1, penduduk.keluarga))
    : 0;
  const totalDusun = perDusun.reduce((jumlah, row) => jumlah + row.total, 0);
  const totalLaki = perDusun.reduce((jumlah, row) => jumlah + row.lakiLaki, 0);
  const totalPerempuan = perDusun.reduce((jumlah, row) => jumlah + row.perempuan, 0);
  const totalKeluarga = perDusun.reduce((jumlah, row) => jumlah + row.keluarga, 0);
  const areaBerpeta = wilayah.filter((item) => item.pathD);

  return (
    <div className={styles.statistikHalaman} data-native="songket">
      <header className={styles.statHero}>
        <span className={styles.profilPola} aria-hidden="true" />
        <div className={styles.statHeroIsi}>
          <nav className={styles.crumb} aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Data Statistik Desa</span>
          </nav>
          <p className={styles.rubrik}>Data terbuka desa</p>
          <h1 className={styles.newsJudul}>
            Statistik <em>{villageName ?? "Desa"}</em>
          </h1>
          <p className={styles.newsSub}>
            Kependudukan, sosial, ekonomi, dan wilayah
            {location ? ` ${location}` : ""} dalam satu ringkasan.
          </p>
          <div className={styles.statHeroBawah}>
            <span className={styles.newsChip}>
              Periode data · <b>{periode}</b>
            </span>
            {aksiCetak ? <span className={styles.statAksi}>{aksiCetak}</span> : null}
          </div>
          <nav className={styles.statTabs} aria-label="Bagian statistik">
            <a href="#penduduk">Penduduk</a>
            <a href="#usia">Usia</a>
            <a href="#pendidikan">Pendidikan</a>
            <a href="#pekerjaan">Pekerjaan</a>
            <a href="#dusun">Dusun</a>
            <a href="#peta">Peta</a>
            <a href="#keuangan">Keuangan</a>
          </nav>
        </div>
      </header>

      <section id="penduduk" className={styles.statKpi} aria-label="Ringkasan angka kependudukan">
        <KartuKpi ikon="♟" angka={angka(penduduk.total)} satuan="Jiwa" label="Total penduduk" />
        <KartuKpi
          ikon="♂"
          angka={angka(penduduk.lakiLaki)}
          satuan="Jiwa"
          label={`Laki-laki (${lakiPersen}%)`}
        />
        <KartuKpi
          ikon="♀"
          angka={angka(penduduk.perempuan)}
          satuan="Jiwa"
          label={`Perempuan (${perempuanPersen}%)`}
        />
        <KartuKpi ikon="⌂" angka={angka(penduduk.keluarga)} satuan="KK" label="Kepala keluarga" />
        <KartuKpi
          ikon="⌖"
          angka={penduduk.areaGis ? angka(penduduk.areaGis) : "—"}
          satuan="Area"
          label="Area GIS terdata"
        />
        <KartuKpi
          ikon="▥"
          angka={rataKk ? angka(rataKk) : "—"}
          satuan="Jiwa/KK"
          label="Rata-rata anggota KK"
        />
      </section>

      <div className={styles.statGrid}>
        <section className={styles.statPanel} aria-labelledby="songket-gender">
          <header className={styles.statPanelKepala}>
            <div>
              <p className={styles.rubrik}>Komposisi</p>
              <h2 id="songket-gender">Jenis kelamin</h2>
            </div>
          </header>
          {totalGender ? (
            <div className={styles.statGender}>
              <div
                className={styles.statDonat}
                role="img"
                aria-label={`Laki-laki ${lakiPersen} persen, perempuan ${perempuanPersen} persen`}
                style={{
                  background: `conic-gradient(var(--sk-pekat) 0 ${lakiPersen}%, var(--sk-emas) ${lakiPersen}% 100%)`,
                }}
              >
                <span>
                  <strong>{angka(totalGender)}</strong>
                  <small>Jiwa</small>
                </span>
              </div>
              <ul className={styles.statLegenda}>
                <li>
                  <i className={styles.statTitikPekat} aria-hidden="true" />
                  <span>Laki-laki</span>
                  <strong>
                    {angka(penduduk.lakiLaki)} ({lakiPersen}%)
                  </strong>
                </li>
                <li>
                  <i className={styles.statTitikEmas} aria-hidden="true" />
                  <span>Perempuan</span>
                  <strong>
                    {angka(penduduk.perempuan)} ({perempuanPersen}%)
                  </strong>
                </li>
              </ul>
            </div>
          ) : (
            <p className={styles.statKosong}>Data jenis kelamin belum tersedia.</p>
          )}
        </section>

        <section id="usia" className={styles.statPanel} aria-labelledby="songket-usia">
          <header className={styles.statPanelKepala}>
            <div>
              <p className={styles.rubrik}>Kelompok usia</p>
              <h2 id="songket-usia">Sebaran umur penduduk</h2>
            </div>
            <small className={styles.statPanelCatatan}>
              {angka(kelompokUsia.reduce((jumlah, row) => jumlah + row.total, 0))} penduduk
            </small>
          </header>
          <BilahStatistik rows={kelompokUsia} />
        </section>

        <section id="pendidikan" className={styles.statPanel} aria-labelledby="songket-pendidikan">
          <header className={styles.statPanelKepala}>
            <div>
              <p className={styles.rubrik}>Pendidikan</p>
              <h2 id="songket-pendidikan">Tingkat pendidikan</h2>
            </div>
            <small className={styles.statPanelCatatan}>Pendidikan terakhir tercatat</small>
          </header>
          <BilahStatistik rows={pendidikan} />
        </section>

        <section id="pekerjaan" className={styles.statPanel} aria-labelledby="songket-pekerjaan">
          <header className={styles.statPanelKepala}>
            <div>
              <p className={styles.rubrik}>Ekonomi warga</p>
              <h2 id="songket-pekerjaan">Mata pencaharian</h2>
            </div>
            <small className={styles.statPanelCatatan}>Pekerjaan yang tercatat</small>
          </header>
          <BilahStatistik rows={pekerjaan} />
        </section>
      </div>

      <section id="dusun" className={styles.statPanel} aria-labelledby="songket-dusun">
        <header className={styles.statPanelKepala}>
          <div>
            <p className={styles.rubrik}>Wilayah administratif</p>
            <h2 id="songket-dusun">Penduduk per dusun</h2>
          </div>
          <small className={styles.statPanelCatatan}>
            {perDusun.length} dusun terdata · {angka(totalDusun)} jiwa
          </small>
        </header>
        {perDusun.length ? (
          <div className={styles.statTabelWrap}>
            <table className={styles.statTabel}>
              <thead>
                <tr>
                  <th scope="col">No</th>
                  <th scope="col">Nama dusun</th>
                  <th scope="col">Penduduk</th>
                  <th scope="col">Laki-laki</th>
                  <th scope="col">Perempuan</th>
                  <th scope="col">KK</th>
                </tr>
              </thead>
              <tbody>
                {perDusun.map((row, index) => (
                  <tr key={row.label}>
                    <td>{index + 1}</td>
                    <th scope="row">{row.label}</th>
                    <td>{angka(row.total)}</td>
                    <td>{angka(row.lakiLaki)}</td>
                    <td>{angka(row.perempuan)}</td>
                    <td>{angka(row.keluarga)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan={2}>
                    Total
                  </th>
                  <td>{angka(totalDusun)}</td>
                  <td>{angka(totalLaki)}</td>
                  <td>{angka(totalPerempuan)}</td>
                  <td>{angka(totalKeluarga)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        ) : (
          <p className={styles.statKosong}>
            Data dusun belum tersedia. Lengkapi wilayah dan domisili penduduk di Admin Desa.
          </p>
        )}
      </section>

      <div className={styles.statGrid}>
        <section id="peta" className={styles.statPanel} aria-labelledby="songket-peta">
          <header className={styles.statPanelKepala}>
            <div>
              <p className={styles.rubrik}>Peta desa</p>
              <h2 id="songket-peta">Batas wilayah</h2>
            </div>
            <Link className={styles.statTautan} href="/wilayah">
              Detail wilayah →
            </Link>
          </header>
          {areaBerpeta.length ? (
            <>
              <svg
                className={styles.statPeta}
                viewBox="0 0 400 260"
                role="img"
                aria-label="Peta batas area wilayah desa"
              >
                {areaBerpeta.map((area, index) => (
                  <path
                    key={area.nama}
                    d={area.pathD ?? undefined}
                    fill={WARNA_PETA[index % WARNA_PETA.length]}
                    fillOpacity="0.22"
                    stroke={WARNA_PETA[index % WARNA_PETA.length]}
                    strokeWidth="2.2"
                  />
                ))}
              </svg>
              <ul className={styles.statPetaLegenda}>
                {areaBerpeta.map((area: ThemeWilayahStatistik, index) => (
                  <li key={area.nama}>
                    <i
                      aria-hidden="true"
                      style={{ background: WARNA_PETA[index % WARNA_PETA.length] }}
                    />
                    {area.nama}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className={styles.statKosong}>
              <strong>Data peta belum tersedia</strong>
              <p>Tambahkan polygon area dusun melalui modul GIS agar batas wilayah tampil.</p>
            </div>
          )}
        </section>

        <section className={styles.statPanel} aria-labelledby="songket-sosial">
          <header className={styles.statPanelKepala}>
            <div>
              <p className={styles.rubrik}>Perlindungan sosial</p>
              <h2 id="songket-sosial">Program bantuan</h2>
            </div>
          </header>
          <div className={styles.statDuaAngka}>
            <div>
              <strong>{angka(bantuan.program)}</strong>
              <span>Program bantuan aktif</span>
            </div>
            <div>
              <strong>{angka(bantuan.peserta)}</strong>
              <span>Penerima terdata</span>
            </div>
          </div>
          <Link className={styles.statTautan} href="/layanan">
            Layanan warga →
          </Link>
        </section>
      </div>

      <section id="keuangan" className={styles.statPanel} aria-labelledby="songket-keuangan">
        <header className={styles.statPanelKepala}>
          <div>
            <p className={styles.rubrik}>Anggaran desa</p>
            <h2 id="songket-keuangan">Keuangan APBDes {keuangan.tahun}</h2>
          </div>
          <Link className={styles.statTautan} href="/transparansi/apbdes">
            Laporan lengkap →
          </Link>
        </header>
        {keuangan.tersedia ? (
          <div className={styles.statKeuangan}>
            <div>
              <span>Pendapatan</span>
              <strong>{keuangan.pendapatan}</strong>
            </div>
            <div>
              <span>Belanja</span>
              <strong>{keuangan.belanja}</strong>
            </div>
            <div>
              <span>Realisasi belanja</span>
              <strong>{keuangan.realisasiBelanja}</strong>
            </div>
          </div>
        ) : (
          <p className={styles.statKosong}>Data APBDes belum dipublikasikan.</p>
        )}
      </section>

      <section className={styles.statCta} aria-labelledby="songket-cta">
        <div>
          <p className={styles.rubrik}>Keterbukaan data</p>
          <h2 id="songket-cta">Data desa terbuka dan transparan</h2>
          <p>
            Data disajikan sebagai agregat dari data yang tercatat dan dipublikasikan pemerintah
            desa {villageName ?? "desa"}. Informasi ini tidak menampilkan identitas pribadi
            penduduk.
          </p>
        </div>
        {aksiCetak ? <div className={styles.statCtaAksi}>{aksiCetak}</div> : null}
      </section>
    </div>
  );
}

function KartuKpi({
  ikon,
  angka: nilai,
  satuan,
  label,
}: {
  ikon: string;
  angka: string;
  satuan: string;
  label: string;
}) {
  return (
    <div className={styles.statKpiKartu}>
      <span className={styles.statKpiIkon} aria-hidden="true">
        {ikon}
      </span>
      <strong className={styles.statKpiAngka}>{nilai}</strong>
      <span className={styles.statKpiSatuan}>{satuan}</span>
      <span className={styles.statKpiLabel}>{label}</span>
    </div>
  );
}

function BilahStatistik({ rows }: { rows: ThemeBarisStatistik[] }) {
  if (!rows.length) {
    return <p className={styles.statKosong}>Data belum tersedia atau belum diisi.</p>;
  }
  const maks = Math.max(1, ...rows.map((row) => row.total));
  return (
    <ul className={styles.statBilahDaftar}>
      {rows.map((row) => (
        <li key={row.label} className={styles.statBilahBaris}>
          <span className={styles.statBilahLabel}>{row.label}</span>
          <span className={styles.statBilahJalur} aria-hidden="true">
            <i style={{ width: `${Math.round((row.total / maks) * 100)}%` }} />
          </span>
          <strong className={styles.statBilahNilai}>{angka(row.total)}</strong>
        </li>
      ))}
    </ul>
  );
}

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}
