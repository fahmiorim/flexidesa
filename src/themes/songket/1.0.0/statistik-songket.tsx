import Link from "next/link";

import type { ThemeBarisStatistik, ThemeStatistikData, ThemeWilayahStatistik } from "../../types";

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
    <div className="block w-full [&_[id]]:scroll-mt-23" data-native="songket">
      <header className="relative overflow-hidden my-0 -mx-6 pt-8.5 px-6 pb-9.5 bg-(--sk-panel-pekat) text-[#ffffff] [&_.crumb]:text-[rgba(214,232,222,0.72)] [&_.crumb_a]:text-[rgba(226,240,232,0.92)] [&_.rubrik]:mt-3.5 max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-6 max-[620px]:px-4 max-[620px]:pb-7">
        <span
          className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_88%_8%,rgba(217,119,6,0.22)_0%,transparent_44%),radial-gradient(circle_at_6%_96%,rgba(16,185,129,0.16)_0%,transparent_44%)]"
          aria-hidden="true"
        />
        <div className="relative w-[min(1180px,100%)] mx-auto">
          <nav
            className="flex items-center gap-2 mb-3.5 text-[rgba(214,232,222,0.72)] text-xs font-semibold [&_a]:text-[rgba(214,232,222,0.9)] [&_[aria-current='page']]:text-[#fbd48d] crumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Data Statistik Desa</span>
          </nav>
          <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
            Data terbuka desa
          </p>
          <h1 className="mt-1.5 text-[#ffffff] text-[clamp(30px,4vw,44px)] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-[#fbd48d]">
            Statistik <em>{villageName ?? "Desa"}</em>
          </h1>
          <p className="mt-2 max-w-[64ch] text-[rgba(219,238,229,0.82)] text-sm leading-[1.7]">
            Kependudukan, sosial, ekonomi, dan wilayah
            {location ? ` ${location}` : ""} dalam satu ringkasan.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-3.5">
            <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
              Periode data · <b>{periode}</b>
            </span>
            {aksiCetak ? (
              <span className="inline-flex items-center [&_button]:py-2.5 [&_button]:px-4 [&_button]:border [&_button]:border-[rgba(255,255,255,0.24)] [&_button]:rounded-[12px] [&_button]:bg-[rgba(255,255,255,0.1)] [&_button]:text-[#ffffff] [&_button]:font-(--sk-kepala) [&_button]:text-xs [&_button]:font-bold [&_button]:cursor-pointer [&_button:hover]:bg-[rgba(255,255,255,0.18)]">
                {aksiCetak}
              </span>
            ) : null}
          </div>
          <nav
            className="flex flex-wrap gap-1.5 mt-4 [&_a]:py-[7px] [&_a]:px-3 [&_a]:border [&_a]:border-[rgba(255,255,255,0.18)] [&_a]:rounded-[10px] [&_a]:bg-[rgba(255,255,255,0.07)] [&_a]:text-[rgba(226,240,232,0.9)] [&_a]:text-xs [&_a]:font-semibold [&_a:hover]:bg-[rgba(255,255,255,0.16)] [&_a:hover]:text-[#ffffff]"
            aria-label="Bagian statistik"
          >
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

      <section
        id="penduduk"
        className="grid grid-cols-6 gap-3 w-[min(1180px,100%)] -mt-6.5 mx-[auto] mb-0 py-0 px-6 relative max-[900px]:grid-cols-3 max-[900px]:mt-5.5 max-[620px]:grid-cols-2 max-[620px]:py-0 max-[620px]:px-4"
        aria-label="Ringkasan angka kependudukan"
      >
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

      <div className="grid grid-cols-2 gap-4.5 w-[min(1180px,100%)] mt-5.5 mx-[auto] mb-0 [&_.statPanel]:w-auto max-[900px]:grid-cols-1 statGrid">
        <section
          className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
          aria-labelledby="songket-gender"
        >
          <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
            <div>
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Komposisi
              </p>
              <h2 id="songket-gender">Jenis kelamin</h2>
            </div>
          </header>
          {totalGender ? (
            <div className="flex flex-wrap items-center gap-6">
              <div
                className="relative flex-[none] w-42 h-42 rounded-full [&>_span]:absolute [&>_span]:inset-5 [&>_span]:flex [&>_span]:flex-col [&>_span]:items-center [&>_span]:justify-center [&>_span]:rounded-full [&>_span]:bg-(--sk-kartu) [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-mono) [&_strong]:text-[22px] [&_strong]:font-extrabold [&_small]:text-(--sk-redup) [&_small]:text-[11px] max-[620px]:w-36 max-[620px]:h-36"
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
              <ul className="flex flex-col gap-2.5 min-w-50 [&_li]:grid [&_li]:grid-cols-[auto_1fr] [&_li]:gap-y-1 [&_li]:gap-x-2.5 [&_li]:py-2.5 [&_li]:px-3 [&_li]:border [&_li]:border-(--sk-garis) [&_li]:rounded-[12px] [&_span]:text-(--sk-tinta) [&_span]:text-xs [&_span]:font-bold [&_strong]:col-[2] [&_strong]:text-(--sk-redup) [&_strong]:font-(--sk-mono) [&_strong]:text-xs">
                <li>
                  <i
                    className="w-2.5 h-2.5 mt-[3px] rounded-full bg-(--sk-pekat)"
                    aria-hidden="true"
                  />
                  <span>Laki-laki</span>
                  <strong>
                    {angka(penduduk.lakiLaki)} ({lakiPersen}%)
                  </strong>
                </li>
                <li>
                  <i
                    className="w-2.5 h-2.5 mt-[3px] rounded-full bg-(--sk-emas)"
                    aria-hidden="true"
                  />
                  <span>Perempuan</span>
                  <strong>
                    {angka(penduduk.perempuan)} ({perempuanPersen}%)
                  </strong>
                </li>
              </ul>
            </div>
          ) : (
            <p className="p-4.5 border border-dashed border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] text-(--sk-redup) text-[13px] leading-[1.6] [&_strong]:block [&_strong]:mb-1 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm">
              Data jenis kelamin belum tersedia.
            </p>
          )}
        </section>

        <section
          id="usia"
          className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
          aria-labelledby="songket-usia"
        >
          <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
            <div>
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Kelompok usia
              </p>
              <h2 id="songket-usia">Sebaran umur penduduk</h2>
            </div>
            <small className="text-(--sk-redup) text-[11px]">
              {angka(kelompokUsia.reduce((jumlah, row) => jumlah + row.total, 0))} penduduk
            </small>
          </header>
          <BilahStatistik rows={kelompokUsia} />
        </section>

        <section
          id="pendidikan"
          className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
          aria-labelledby="songket-pendidikan"
        >
          <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
            <div>
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Pendidikan
              </p>
              <h2 id="songket-pendidikan">Tingkat pendidikan</h2>
            </div>
            <small className="text-(--sk-redup) text-[11px]">Pendidikan terakhir tercatat</small>
          </header>
          <BilahStatistik rows={pendidikan} />
        </section>

        <section
          id="pekerjaan"
          className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
          aria-labelledby="songket-pekerjaan"
        >
          <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
            <div>
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Ekonomi warga
              </p>
              <h2 id="songket-pekerjaan">Mata pencaharian</h2>
            </div>
            <small className="text-(--sk-redup) text-[11px]">Pekerjaan yang tercatat</small>
          </header>
          <BilahStatistik rows={pekerjaan} />
        </section>
      </div>

      <section
        id="dusun"
        className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
        aria-labelledby="songket-dusun"
      >
        <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Wilayah administratif
            </p>
            <h2 id="songket-dusun">Penduduk per dusun</h2>
          </div>
          <small className="text-(--sk-redup) text-[11px]">
            {perDusun.length} dusun terdata · {angka(totalDusun)} jiwa
          </small>
        </header>
        {perDusun.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-140 border-collapse text-[13px] [&_thead_th]:bg-(--sk-tombol) [&_thead_th]:text-[#ffffff] [&_thead_th]:font-(--sk-kepala) [&_thead_th]:text-[11px] [&_thead_th]:font-bold [&_thead_th]:tracking-[0.05em] [&_thead_th]:text-left [&_thead_th]:uppercase [&_thead_th]:py-[11px] [&_thead_th]:px-3 [&_thead_th]:whitespace-nowrap [&_tbody_th]:py-2.5 [&_tbody_th]:px-3 [&_tbody_th]:border-b [&_tbody_th]:border-b-(--sk-garis) [&_tbody_th]:text-(--sk-tinta) [&_tbody_th]:text-left [&_tbody_td]:py-2.5 [&_tbody_td]:px-3 [&_tbody_td]:border-b [&_tbody_td]:border-b-(--sk-garis) [&_tbody_td]:text-(--sk-tinta) [&_tbody_td]:text-left [&_tbody_tr:nth-child(even)]:bg-[color-mix(in_srgb,var(--sk-pekat)_3%,transparent)] [&_tfoot_th]:py-[11px] [&_tfoot_th]:px-3 [&_tfoot_th]:bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] [&_tfoot_th]:text-(--sk-aksen-teks) [&_tfoot_th]:font-(--sk-mono) [&_tfoot_th]:text-xs [&_tfoot_th]:font-extrabold [&_tfoot_th]:text-left [&_tfoot_td]:py-[11px] [&_tfoot_td]:px-3 [&_tfoot_td]:bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] [&_tfoot_td]:text-(--sk-aksen-teks) [&_tfoot_td]:font-(--sk-mono) [&_tfoot_td]:text-xs [&_tfoot_td]:font-extrabold [&_tfoot_td]:text-left">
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
          <p className="p-4.5 border border-dashed border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] text-(--sk-redup) text-[13px] leading-[1.6] [&_strong]:block [&_strong]:mb-1 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm">
            Data dusun belum tersedia. Lengkapi wilayah dan domisili penduduk di Admin Desa.
          </p>
        )}
      </section>

      <div className="grid grid-cols-2 gap-4.5 w-[min(1180px,100%)] mt-5.5 mx-[auto] mb-0 [&_.statPanel]:w-auto max-[900px]:grid-cols-1 statGrid">
        <section
          id="peta"
          className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
          aria-labelledby="songket-peta"
        >
          <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
            <div>
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Peta desa
              </p>
              <h2 id="songket-peta">Batas wilayah</h2>
            </div>
            <Link
              className="text-(--sk-aksen-teks) text-xs font-bold whitespace-nowrap hover:text-[#b45309]"
              href="/wilayah"
            >
              Detail wilayah →
            </Link>
          </header>
          {areaBerpeta.length ? (
            <>
              <svg
                className="w-full h-auto rounded-[14px] bg-[color-mix(in_srgb,var(--sk-pekat)_5%,var(--sk-kartu))]"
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
              <ul className="flex flex-wrap gap-y-1.5 gap-x-3.5 [&_li]:inline-flex [&_li]:items-center [&_li]:gap-1.5 [&_li]:text-(--sk-redup) [&_li]:text-[11px] [&_li]:font-semibold [&_i]:w-2.5 [&_i]:h-2.5 [&_i]:rounded-[3px]">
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
            <div className="p-4.5 border border-dashed border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] text-(--sk-redup) text-[13px] leading-[1.6] [&_strong]:block [&_strong]:mb-1 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm">
              <strong>Data peta belum tersedia</strong>
              <p>Tambahkan polygon area dusun melalui modul GIS agar batas wilayah tampil.</p>
            </div>
          )}
        </section>

        <section
          className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
          aria-labelledby="songket-sosial"
        >
          <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
            <div>
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Perlindungan sosial
              </p>
              <h2 id="songket-sosial">Program bantuan</h2>
            </div>
          </header>
          <div className="grid grid-cols-2 gap-3 [&>_div]:p-4 [&>_div]:border [&>_div]:border-(--sk-garis) [&>_div]:rounded-[12px] [&>_div]:bg-[color-mix(in_srgb,var(--sk-emas)_8%,var(--sk-kartu))] [&_strong]:block [&_strong]:text-(--sk-aksen-teks) [&_strong]:font-(--sk-mono) [&_strong]:text-2xl [&_strong]:font-extrabold [&_span]:text-(--sk-redup) [&_span]:text-[11px] [&_span]:font-semibold max-[620px]:grid-cols-1">
            <div>
              <strong>{angka(bantuan.program)}</strong>
              <span>Program bantuan aktif</span>
            </div>
            <div>
              <strong>{angka(bantuan.peserta)}</strong>
              <span>Penerima terdata</span>
            </div>
          </div>
          <Link
            className="text-(--sk-aksen-teks) text-xs font-bold whitespace-nowrap hover:text-[#b45309]"
            href="/layanan"
          >
            Layanan warga →
          </Link>
        </section>
      </div>

      <section
        id="keuangan"
        className="flex flex-col gap-3.5 w-[min(1180px,100%)] mx-auto p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [.statPanel_+_&]:mt-4.5 [.statGrid_+_&]:mt-5.5 first-of-type:mt-5.5 max-[620px]:p-4.5 statPanel"
        aria-labelledby="songket-keuangan"
      >
        <header className="flex flex-wrap items-end justify-between gap-2.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Anggaran desa
            </p>
            <h2 id="songket-keuangan">Keuangan APBDes {keuangan.tahun}</h2>
          </div>
          <Link
            className="text-(--sk-aksen-teks) text-xs font-bold whitespace-nowrap hover:text-[#b45309]"
            href="/transparansi/apbdes"
          >
            Laporan lengkap →
          </Link>
        </header>
        {keuangan.tersedia ? (
          <div className="grid grid-cols-3 gap-3 [&>_div]:p-4 [&>_div]:border [&>_div]:border-(--sk-garis) [&>_div]:rounded-[12px] [&>_div]:bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_span]:block [&_span]:text-(--sk-redup) [&_span]:text-[11px] [&_span]:font-bold [&_span]:tracking-[0.04em] [&_span]:uppercase [&_strong]:block [&_strong]:mt-1 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-mono) [&_strong]:text-[15px] [&_strong]:font-bold max-[620px]:grid-cols-1">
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
          <p className="p-4.5 border border-dashed border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] text-(--sk-redup) text-[13px] leading-[1.6] [&_strong]:block [&_strong]:mb-1 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm">
            Data APBDes belum dipublikasikan.
          </p>
        )}
      </section>

      <section
        className="flex flex-wrap items-center justify-between gap-4.5 w-[min(1180px,100%)] mt-5.5 mx-[auto] mb-0 p-6 rounded-[calc(var(--sk-radius)_+_2px)] bg-(--sk-panel) text-[#ffffff] [&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[clamp(18px,2.1vw,23px)] [&_h2]:font-extrabold [&_p]:mt-1.5 [&_p]:max-w-[66ch] [&_p]:text-[rgba(221,240,231,0.82)] [&_p]:text-xs [&_p]:leading-[1.7] max-[620px]:p-5"
        aria-labelledby="songket-cta"
      >
        <div>
          <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
            Keterbukaan data
          </p>
          <h2 id="songket-cta">Data desa terbuka dan transparan</h2>
          <p>
            Data disajikan sebagai agregat dari data yang tercatat dan dipublikasikan pemerintah
            desa {villageName ?? "desa"}. Informasi ini tidak menampilkan identitas pribadi
            penduduk.
          </p>
        </div>
        {aksiCetak ? (
          <div className="[&_button]:py-3 [&_button]:px-5 [&_button]:border-0 [&_button]:rounded-[12px] [&_button]:bg-[color-mix(in_srgb,var(--sk-emas)_55%,#fde68a)] [&_button]:text-[#14180f] [&_button]:font-(--sk-kepala) [&_button]:text-[13px] [&_button]:font-extrabold [&_button]:cursor-pointer">
            {aksiCetak}
          </div>
        ) : null}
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
    <div className="flex flex-col gap-0.5 p-4 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)">
      <span
        className="inline-flex items-center justify-center w-8 h-8 mb-1.5 rounded-[10px] bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-(--sk-aksen-teks) text-sm"
        aria-hidden="true"
      >
        {ikon}
      </span>
      <strong className="text-(--sk-tinta) font-(--sk-mono) text-[clamp(19px,2vw,24px)] font-bold tracking-[-0.02em]">
        {nilai}
      </strong>
      <span className="text-(--sk-emas) text-[10px] font-extrabold tracking-[0.08em] uppercase">
        {satuan}
      </span>
      <span className="text-(--sk-redup) text-[11px] font-semibold leading-[1.4]">{label}</span>
    </div>
  );
}

function BilahStatistik({ rows }: { rows: ThemeBarisStatistik[] }) {
  if (!rows.length) {
    return (
      <p className="p-4.5 border border-dashed border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] text-(--sk-redup) text-[13px] leading-[1.6] [&_strong]:block [&_strong]:mb-1 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm">
        Data belum tersedia atau belum diisi.
      </p>
    );
  }
  const maks = Math.max(1, ...rows.map((row) => row.total));
  return (
    <ul className="flex flex-col gap-2.5">
      {rows.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[minmax(96px,0.9fr)_minmax(0,1.6fr)_auto] items-center gap-2.5 max-[620px]:grid-cols-[minmax(80px,1fr)_minmax(0,1.1fr)_auto]"
        >
          <span className="text-(--sk-tinta) text-xs font-semibold overflow-hidden text-ellipsis whitespace-nowrap">
            {row.label}
          </span>
          <span
            className="block h-2.5 rounded-full bg-[color-mix(in_srgb,var(--sk-pekat)_8%,transparent)] overflow-hidden [&_i]:block [&_i]:h-full [&_i]:rounded-full [&_i]:bg-(--sk-panel)"
            aria-hidden="true"
          >
            <i style={{ width: `${Math.round((row.total / maks) * 100)}%` }} />
          </span>
          <strong className="text-(--sk-aksen-teks) font-(--sk-mono) text-xs font-bold text-right">
            {angka(row.total)}
          </strong>
        </li>
      ))}
    </ul>
  );
}

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}
