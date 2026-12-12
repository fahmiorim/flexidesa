import Link from "next/link";

import type { ThemeBarisStatistik, ThemeStatistikData } from "../../types";
import {
  angka,
  HURUF_JUDUL,
  KARTU,
  KepalaSeksi,
  Kosong,
  REDUP,
  SpandukHalaman,
  TAUTAN,
} from "./ui";

/**
 * Statistik Desa `sawah@1.0.0`: spanduk dengan tombol cetak milik route,
 * ringkasan penduduk + perbandingan gender, kartu APBDes & bantuan, tiga
 * grafik batang (usia, pendidikan, pekerjaan), tabel per dusun, dan peta
 * wilayah GIS bila tersedia.
 */

const WARNA_BILAH = { usia: "bg-[#2f6b2a]", pendidikan: "bg-[#c8961e]", pekerjaan: "bg-[#17351a]" };

function persen(bagian: number, total: number) {
  return total ? Math.round((bagian / total) * 100) : 0;
}

function GrafikBatang({
  judul,
  baris,
  warna,
  urutkan,
}: {
  judul: string;
  baris: ThemeBarisStatistik[];
  warna: string;
  urutkan?: boolean;
}) {
  const data = (urutkan ? [...baris].sort((a, b) => b.total - a.total) : baris)
    .filter((row) => row.label)
    .slice(0, 10);
  const maks = Math.max(1, ...data.map((row) => row.total));
  const total = data.reduce((sum, row) => sum + row.total, 0);
  return (
    <section aria-label={judul} className={`${KARTU} p-6 break-inside-avoid`}>
      <h3 className={`m-0 ${HURUF_JUDUL} text-[19px] font-bold`}>{judul}</h3>
      {data.length && total > 0 ? (
        <ul className="m-0 mt-5 grid list-none gap-3 p-0">
          {data.map((row) => (
            <li key={row.label} className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate" title={row.label}>
                  {row.label}
                </span>
                <strong className="flex-none tabular-nums">{angka(row.total)}</strong>
              </div>
              <div className="h-2.5 overflow-hidden rounded-[10px] bg-[#eef0e2]" aria-hidden="true">
                <div
                  className={`h-full rounded-[10px] ${warna} print:[print-color-adjust:exact]`}
                  style={{ width: `${Math.max(2, (row.total / maks) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`m-0 mt-3 text-sm ${REDUP}`}>Data belum tersedia.</p>
      )}
    </section>
  );
}

export function StatistikSawah(props: StatistikProps) {
  const nama = props.villageName ?? "Desa";
  const { penduduk, keuangan, bantuan } = props;
  const lakiPersen = persen(penduduk.lakiLaki, penduduk.lakiLaki + penduduk.perempuan);
  const perempuanPersen = penduduk.lakiLaki + penduduk.perempuan ? 100 - lakiPersen : 0;
  const peta = props.wilayah.filter((area) => area.pathD);
  const ringkas = [
    { label: "Penduduk", nilai: penduduk.total },
    { label: "Kepala keluarga", nilai: penduduk.keluarga },
    { label: "Laki-laki", nilai: penduduk.lakiLaki },
    { label: "Perempuan", nilai: penduduk.perempuan },
  ];

  return (
    <div className="grid min-w-0 gap-12 [&>*]:min-w-0">
      <SpandukHalaman
        gambarUrl={null}
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik Desa" }]}
        eyebrow={`Data per ${props.periode}`}
        judul="Statistik"
        aksen={nama}
        deskripsi="Gambaran kependudukan, anggaran, dan wilayah desa dari data yang dikelola pemerintah desa."
        aksi={
          props.aksiCetak ? (
            <div className="print:hidden [&_button]:min-h-11 [&_button]:rounded-[10px] [&_button]:bg-[#2f6b2a] [&_button]:px-5 [&_button]:font-semibold [&_button]:text-white [--public-accent:#ffffff]">
              {props.aksiCetak}
            </div>
          ) : null
        }
      />

      <section aria-labelledby="judul-penduduk">
        <KepalaSeksi id="judul-penduduk" eyebrow="Kependudukan" judul="Warga desa dalam angka" />
        <dl className="m-0 grid grid-cols-4 gap-4 max-[860px]:grid-cols-2">
          {ringkas.map((item) => (
            <div key={item.label} className={`${KARTU} p-5`}>
              <dt className={`text-sm ${REDUP}`}>{item.label}</dt>
              <dd
                className={`m-0 mt-1 ${HURUF_JUDUL} text-[32px] font-bold text-[#2f6b2a] tabular-nums`}
              >
                {angka(item.nilai)}
              </dd>
            </div>
          ))}
        </dl>
        <div className={`${KARTU} mt-4 p-5`}>
          <div className="flex justify-between text-sm font-bold">
            <span>Laki-laki {lakiPersen}%</span>
            <span>Perempuan {perempuanPersen}%</span>
          </div>
          <div
            role="img"
            aria-label={`Laki-laki ${lakiPersen} persen, perempuan ${perempuanPersen} persen`}
            className="mt-2 flex h-3 overflow-hidden rounded-[10px] bg-[#eef0e2]"
          >
            <div
              className="bg-[#2f6b2a] print:[print-color-adjust:exact] [--public-accent:#ffffff]"
              style={{ width: `${lakiPersen}%` }}
            />
            <div
              className="bg-[#e8c35a] print:[print-color-adjust:exact]"
              style={{ width: `${perempuanPersen}%` }}
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="judul-anggaran"
        className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] gap-5 max-[860px]:grid-cols-1"
      >
        <div className="rounded-[16px] bg-[#17351a] p-7 text-[#ffffff] print:[print-color-adjust:exact] [--public-accent:#f3dc95]">
          <p className="m-0 text-[12px] font-bold uppercase tracking-[0.16em] text-[#e8c35a]">
            APBDes {keuangan.tahun}
          </p>
          <h2
            id="judul-anggaran"
            className={`m-0 mt-1 ${HURUF_JUDUL} text-[26px] font-bold text-[#ffffff]`}
          >
            Anggaran desa
          </h2>
          {keuangan.tersedia ? (
            <dl className="m-0 mt-5 grid grid-cols-3 gap-4 max-[600px]:grid-cols-1">
              {[
                { label: "Pendapatan", nilai: keuangan.pendapatan },
                { label: "Belanja", nilai: keuangan.belanja },
                { label: "Realisasi belanja", nilai: keuangan.realisasiBelanja },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-sm text-[#dfe3cf]">{item.label}</dt>
                  <dd className={`m-0 mt-1 ${HURUF_JUDUL} text-[20px] font-bold`}>{item.nilai}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="m-0 mt-3 text-sm text-[#dfe3cf]">
              Ringkasan anggaran tahun ini belum diterbitkan.
            </p>
          )}
          <Link
            href="/transparansi/apbdes"
            className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#e8c35a] no-underline hover:underline print:hidden"
          >
            Lihat transparansi anggaran <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={`${KARTU} flex flex-col justify-center p-7`}>
          <p className={`m-0 text-sm ${REDUP}`}>Program bantuan sosial</p>
          <p className={`m-0 mt-1 ${HURUF_JUDUL} text-[34px] font-bold text-[#2f6b2a]`}>
            {angka(bantuan.program)}
          </p>
          <p className="m-0 mt-2 text-sm">
            <strong>{angka(bantuan.peserta)}</strong> peserta penerima
          </p>
        </div>
      </section>

      <section aria-labelledby="judul-rincian">
        <KepalaSeksi id="judul-rincian" eyebrow="Rincian" judul="Usia, pendidikan, dan pekerjaan" />
        <div className="grid grid-cols-3 gap-5 max-[1000px]:grid-cols-2 max-[680px]:grid-cols-1">
          <GrafikBatang judul="Kelompok usia" baris={props.kelompokUsia} warna={WARNA_BILAH.usia} />
          <GrafikBatang
            judul="Pendidikan"
            baris={props.pendidikan}
            warna={WARNA_BILAH.pendidikan}
            urutkan
          />
          <GrafikBatang
            judul="Pekerjaan"
            baris={props.pekerjaan}
            warna={WARNA_BILAH.pekerjaan}
            urutkan
          />
        </div>
      </section>

      <section aria-labelledby="judul-dusun">
        <KepalaSeksi id="judul-dusun" eyebrow="Per Dusun" judul="Sebaran penduduk" />
        {props.perDusun.length ? (
          <div className={`${KARTU} overflow-x-auto`}>
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <caption className="sr-only">Jumlah penduduk per dusun</caption>
              <thead>
                <tr className="bg-[#e6edd2] text-left">
                  <th scope="col" className="px-5 py-3 font-bold">
                    Dusun
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-bold">
                    Laki-laki
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-bold">
                    Perempuan
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-bold">
                    Keluarga
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-bold">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {props.perDusun.map((row) => (
                  <tr key={row.label} className="border-t border-[#dfe3cf]">
                    <th scope="row" className="px-5 py-3 text-left font-bold">
                      {row.label}
                    </th>
                    <td className="px-5 py-3 text-right tabular-nums">{angka(row.lakiLaki)}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{angka(row.perempuan)}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{angka(row.keluarga)}</td>
                    <td className="px-5 py-3 text-right font-bold tabular-nums text-[#2f6b2a]">
                      {angka(row.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Kosong judul="Data per dusun belum tersedia" />
        )}
      </section>

      {props.wilayah.length ? (
        <section aria-labelledby="judul-peta">
          <KepalaSeksi
            id="judul-peta"
            eyebrow="Wilayah"
            judul={`${angka(penduduk.areaGis)} area terpetakan`}
            aksi={
              <Link href="/wilayah" className={`${TAUTAN} print:hidden`}>
                Wilayah desa <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <div
            className={`${KARTU} grid grid-cols-[minmax(0,560px)_minmax(0,1fr)] gap-6 p-6 max-[760px]:grid-cols-1`}
          >
            {peta.length ? (
              <svg
                viewBox="0 0 400 260"
                role="img"
                aria-label={`Peta ${peta.length} area wilayah desa`}
                className="h-auto w-full rounded-lg bg-[#f1f5e4]"
              >
                {peta.map((area, i) => (
                  <path
                    key={`${area.nama}-${i}`}
                    d={area.pathD ?? ""}
                    fill={["#2f6b2a", "#e8c35a", "#17351a", "#8f9a7f"][i % 4]}
                    fillOpacity={0.55}
                    stroke="#17351a"
                    strokeWidth={1.2}
                  >
                    <title>{area.nama}</title>
                  </path>
                ))}
              </svg>
            ) : (
              <p className={`m-0 self-center text-sm ${REDUP}`}>
                Batas area belum digambar di peta.
              </p>
            )}
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {(peta.length ? peta : props.wilayah).map((area, i) => (
                <li key={`${area.nama}-${i}`} className="flex items-center gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className={`size-3 flex-none rounded-[10px] ${["bg-[#2f6b2a]", "bg-[#e8c35a]", "bg-[#17351a]", "bg-[#8f9a7f]"][i % 4]} [--public-accent:#f3dc95]`}
                  />
                  {area.nama}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </div>
  );
}

type StatistikProps = ThemeStatistikData;
