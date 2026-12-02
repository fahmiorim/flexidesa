import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeBarisStatistik, ThemeStatistikData, ThemeWilayahStatistik } from "../../types";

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

const CRUMB = "m-0 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-(--sj-redup)";
const CRUMB_TAUTAN = "text-(--sj-oranye) no-underline hover:underline";
const JUDUL_BAGIAN =
  "m-0 font-(--sj-kepala) text-[28px] leading-[1.2] font-bold text-(--sj-teks) text-balance";
const BAGIAN =
  "flex flex-col gap-[18px] rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-7 shadow-(--sj-bayang) max-[620px]:p-5";
const KPI_KARTU = "flex flex-col gap-1 rounded-[14px] bg-(--sj-krem) p-5";
const KPI_LABEL = "text-[13px] text-(--sj-redup)";
const KPI_ANGKA = "font-(--sj-kepala) text-[30px]";
const SEL_TABEL = "border-b border-b-(--sj-garis) px-3 py-[11px]";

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
    <div className="flex flex-col gap-5" data-native="senja">
      <nav className={CRUMB} aria-label="Breadcrumb">
        <Link href="/" className={CRUMB_TAUTAN}>
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Statistik Desa</span>
      </nav>

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-(--sj-oranye)">
            Data desa
          </p>
          <h1 className="m-0 font-(--sj-kepala) text-[34px] text-balance">
            Statistik {villageName ?? "Desa"}
          </h1>
          <p className="mt-2 leading-[1.6] text-(--sj-redup)">
            {location ? `${location} · ` : ""}Periode {periode}
          </p>
        </div>
        {aksiCetak ? <span className="flex gap-2.5">{aksiCetak}</span> : null}
      </header>

      <section className={BAGIAN} aria-labelledby="senja-stat-penduduk">
        <h2 id="senja-stat-penduduk" className={JUDUL_BAGIAN}>
          Penduduk
        </h2>
        <div className="grid grid-cols-3 gap-[14px] max-[900px]:grid-cols-1">
          <div className={KPI_KARTU}>
            <span className={KPI_LABEL}>Total penduduk</span>
            <strong className={KPI_ANGKA}>{formatNumber(penduduk.total)}</strong>
            <small className={KPI_LABEL}>jiwa</small>
          </div>
          <div className={KPI_KARTU}>
            <span className={KPI_LABEL}>Kepala keluarga</span>
            <strong className={KPI_ANGKA}>{formatNumber(penduduk.keluarga)}</strong>
            <small className={KPI_LABEL}>keluarga</small>
          </div>
          <div className={KPI_KARTU}>
            <span className={KPI_LABEL}>Luas wilayah (GIS)</span>
            <strong className={KPI_ANGKA}>{formatNumber(penduduk.areaGis)}</strong>
            <small className={KPI_LABEL}>hektare</small>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-7">
          <div
            className="relative grid size-[180px] place-content-center rounded-full text-center before:absolute before:inset-7 before:rounded-full before:bg-(--sj-permukaan) before:content-['']"
            role="img"
            aria-label={`Laki-laki ${lakiPersen} persen, perempuan ${perempuanPersen} persen`}
            style={{
              background: `conic-gradient(var(--sj-pekat) 0 ${lakiPersen}%, var(--sj-amber) ${lakiPersen}% 100%)`,
            }}
          >
            <span className="relative z-[1] font-(--sj-kepala) text-[28px] font-bold">
              {formatNumber(penduduk.total)}
            </span>
            <small className="relative z-[1] text-[13px] text-(--sj-redup)">jiwa</small>
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            <li className="flex items-center gap-2.5 text-[15px]">
              <i className="size-3 rounded-full bg-(--sj-pekat)" aria-hidden="true" />
              Laki-laki
              <strong className="ml-auto">
                {formatNumber(penduduk.lakiLaki)} ({lakiPersen}%)
              </strong>
            </li>
            <li className="flex items-center gap-2.5 text-[15px]">
              <i className="size-3 rounded-full bg-(--sj-amber)" aria-hidden="true" />
              Perempuan
              <strong className="ml-auto">
                {formatNumber(penduduk.perempuan)} ({perempuanPersen}%)
              </strong>
            </li>
          </ul>
        </div>
      </section>

      <section className={BAGIAN} aria-labelledby="senja-stat-bantuan">
        <h2 id="senja-stat-bantuan" className={JUDUL_BAGIAN}>
          Bantuan sosial
        </h2>
        <div className="grid grid-cols-3 gap-[14px] max-[900px]:grid-cols-1">
          <div className={KPI_KARTU}>
            <span className={KPI_LABEL}>Program bantuan</span>
            <strong className={KPI_ANGKA}>{formatNumber(bantuan.program)}</strong>
            <small className={KPI_LABEL}>program aktif</small>
          </div>
          <div className={KPI_KARTU}>
            <span className={KPI_LABEL}>Penerima bantuan</span>
            <strong className={KPI_ANGKA}>{formatNumber(bantuan.peserta)}</strong>
            <small className={KPI_LABEL}>peserta</small>
          </div>
        </div>
      </section>

      {keuangan.tersedia ? (
        <section className={BAGIAN} aria-labelledby="senja-stat-keuangan">
          <h2 id="senja-stat-keuangan" className={JUDUL_BAGIAN}>
            Keuangan desa {keuangan.tahun}
          </h2>
          <div className="grid grid-cols-3 gap-[14px] max-[900px]:grid-cols-1">
            <div className={KPI_KARTU}>
              <span className={KPI_LABEL}>Pendapatan</span>
              <strong className={KPI_ANGKA}>{keuangan.pendapatan}</strong>
            </div>
            <div className={KPI_KARTU}>
              <span className={KPI_LABEL}>Belanja</span>
              <strong className={KPI_ANGKA}>{keuangan.belanja}</strong>
            </div>
            <div className={KPI_KARTU}>
              <span className={KPI_LABEL}>Realisasi belanja</span>
              <strong className={KPI_ANGKA}>{keuangan.realisasiBelanja}</strong>
            </div>
          </div>
        </section>
      ) : null}

      <section className={BAGIAN} aria-labelledby="senja-stat-kelompok">
        <h2 id="senja-stat-kelompok" className={JUDUL_BAGIAN}>
          Komposisi penduduk
        </h2>
        <div className="grid grid-cols-3 gap-7 max-[900px]:grid-cols-1">
          <div>
            <h3 className="m-0 mb-[14px] font-(--sj-kepala) text-[18px]">Kelompok usia</h3>
            <BilahStatistik rows={kelompokUsia} />
          </div>
          <div>
            <h3 className="m-0 mb-[14px] font-(--sj-kepala) text-[18px]">Pendidikan</h3>
            <BilahStatistik rows={pendidikan} />
          </div>
          <div>
            <h3 className="m-0 mb-[14px] font-(--sj-kepala) text-[18px]">Pekerjaan</h3>
            <BilahStatistik rows={pekerjaan} />
          </div>
        </div>
      </section>

      {perDusun.length > 0 ? (
        <section className={BAGIAN} aria-labelledby="senja-stat-dusun">
          <h2 id="senja-stat-dusun" className={JUDUL_BAGIAN}>
            Penduduk per dusun
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr>
                  <th
                    className={`${SEL_TABEL} text-left text-[13px] uppercase tracking-[0.06em] text-(--sj-oranye)`}
                  >
                    Dusun
                  </th>
                  <th
                    className={`${SEL_TABEL} text-right text-[13px] uppercase tracking-[0.06em] text-(--sj-oranye)`}
                  >
                    Total
                  </th>
                  <th
                    className={`${SEL_TABEL} text-right text-[13px] uppercase tracking-[0.06em] text-(--sj-oranye)`}
                  >
                    Laki-laki
                  </th>
                  <th
                    className={`${SEL_TABEL} text-right text-[13px] uppercase tracking-[0.06em] text-(--sj-oranye)`}
                  >
                    Perempuan
                  </th>
                  <th
                    className={`${SEL_TABEL} text-right text-[13px] uppercase tracking-[0.06em] text-(--sj-oranye)`}
                  >
                    Keluarga
                  </th>
                </tr>
              </thead>
              <tbody>
                {perDusun.map((dusun) => (
                  <tr key={dusun.label}>
                    <th scope="row" className={`${SEL_TABEL} text-left font-semibold`}>
                      {dusun.label}
                    </th>
                    <td className={`${SEL_TABEL} text-right`}>{formatNumber(dusun.total)}</td>
                    <td className={`${SEL_TABEL} text-right`}>{formatNumber(dusun.lakiLaki)}</td>
                    <td className={`${SEL_TABEL} text-right`}>{formatNumber(dusun.perempuan)}</td>
                    <td className={`${SEL_TABEL} text-right`}>{formatNumber(dusun.keluarga)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {wilayah.length > 0 ? (
        <section className={BAGIAN} aria-labelledby="senja-stat-peta">
          <h2 id="senja-stat-peta" className={JUDUL_BAGIAN}>
            Peta wilayah
          </h2>
          <PetaWilayah wilayah={wilayah} />
        </section>
      ) : null}

      {aksiCetak ? <div className="flex justify-center">{aksiCetak}</div> : null}
    </div>
  );
}

function BilahStatistik({ rows }: { rows: ThemeBarisStatistik[] }) {
  const maks = Math.max(1, ...rows.map((row) => row.total));
  if (rows.length === 0)
    return <p className="m-0 text-[14px] text-(--sj-redup)">Belum ada data.</p>;
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {rows.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[minmax(0,1fr)_72px] items-center gap-x-2.5 gap-y-1 text-[14px]"
        >
          <span className="col-span-full">{row.label}</span>
          <span className="h-[9px] overflow-hidden rounded-full bg-[#ffedd5]">
            <i
              className="block h-full rounded-full bg-[linear-gradient(90deg,var(--sj-oranye),var(--sj-amber))]"
              style={{ width: `${Math.round((row.total / maks) * 100)}%` }}
            />
          </span>
          <strong className="text-right">{formatNumber(row.total)}</strong>
        </li>
      ))}
    </ul>
  );
}

function PetaWilayah({ wilayah }: { wilayah: ThemeWilayahStatistik[] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] items-start gap-6 max-[900px]:grid-cols-1">
      <svg
        className="h-auto w-full rounded-[14px] bg-(--sj-krem)"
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
      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px]">
        {wilayah.map((item, index) => (
          <li key={item.nama} className="flex items-center gap-2.5">
            <i
              className="size-3 rounded-[4px]"
              style={{ background: WARNA_PETA[index % WARNA_PETA.length] }}
              aria-hidden="true"
            />
            {item.nama}
          </li>
        ))}
      </ul>
    </div>
  );
}
