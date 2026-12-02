import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getStatistikPublik } from "@/features/info-desa/desa/application/statistik-publik";
import { getRincianStatistikPublik } from "@/features/info-desa/desa/application/statistik-rinci-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";
import { mediaUrl } from "@/lib/media-url";
import { resolveTema } from "@/themes/registry";
import type { ThemeStatistikData } from "@/themes/types";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { PrintStatisticsButton } from "./print-statistics-button";

export const metadata: Metadata = {
  title: "Data Statistik Desa",
  description: "Data dan statistik kependudukan serta pembangunan desa.",
};
export const dynamic = "force-dynamic";

/**
 * Kelas Tailwind bersama untuk kartu/panel. Semua warna memakai token tema
 * runtime (`--public-*`) yang disuntikkan shell ke `main.site`, sehingga
 * kartu tetap mengikuti tema — termasuk tema gelap — tanpa warna hardcoded.
 */
const KELAS_PANEL =
  "min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_13px_color-mix(in_srgb,var(--public-text)_5%,transparent)] print:shadow-none print:break-inside-avoid max-[700px]:p-3";
const KELAS_PANEL_HEAD = "mb-3 flex items-start justify-between gap-3";
const KELAS_JUDUL_PANEL =
  "m-0 text-[15px] font-[950] tracking-[-0.035em] text-(--public-text) max-[700px]:text-sm";
const KELAS_SECTION_HEAD =
  "mb-[13px] flex items-center justify-between gap-3 max-[700px]:flex-col max-[700px]:items-start";
const KELAS_JUDUL_BAGIAN =
  "m-0 text-[19px] font-[950] tracking-[-0.035em] text-(--public-text) max-[700px]:text-base";
/** Teks sekunder: teks tema yang diredupkan, bukan abu-abu hardcoded. */
const KELAS_TEKS_REDUUP = "text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]";
/** Grid dua kolom dengan lebar kolom sesuai varian aslinya. */
const KELAS_DUA_KOLOM =
  "mb-[13px] grid gap-[13px] max-[1000px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:gap-2.5";

/**
 * Pemetaan eksplisit warna bilah chart ke class Tailwind literal berbasis
 * token tema. Jangan dibangun dari template literal/variabel agar Tailwind
 * dapat memindai semua class ini.
 */
const WARNA_BILAH = {
  purple:
    "block h-full rounded-[10px] bg-[linear-gradient(90deg,var(--public-primary),var(--public-secondary))]",
  green:
    "block h-full rounded-[10px] bg-[linear-gradient(90deg,var(--public-secondary),var(--public-accent))]",
  blue: "block h-full rounded-[10px] bg-[linear-gradient(90deg,var(--public-accent),var(--public-primary))]",
} as const;
type WarnaBilah = keyof typeof WARNA_BILAH;

/** Palet peta wilayah dari token tema: isi (token dicampur surface) + garis. */
const ISI_PETA = [
  "color-mix(in srgb, var(--public-primary) 30%, var(--public-surface))",
  "color-mix(in srgb, var(--public-secondary) 30%, var(--public-surface))",
  "color-mix(in srgb, var(--public-accent) 30%, var(--public-surface))",
  "color-mix(in srgb, var(--public-primary) 55%, var(--public-surface))",
  "color-mix(in srgb, var(--public-secondary) 55%, var(--public-surface))",
  "color-mix(in srgb, var(--public-accent) 55%, var(--public-surface))",
];
const GARIS_PETA = [
  "var(--public-primary)",
  "var(--public-secondary)",
  "var(--public-accent)",
  "var(--public-primary)",
  "var(--public-secondary)",
  "var(--public-accent)",
];

function angka(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}
function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}
function BarList({
  rows,
  color = "purple",
}: {
  rows: { label: string; total: number }[];
  color?: WarnaBilah;
}) {
  const max = Math.max(1, ...rows.map((row) => row.total));
  return (
    <div className="grid gap-[9px] pt-1">
      {rows.length ? (
        rows.map((row) => (
          <div
            className="grid grid-cols-[minmax(75px,110px)_minmax(40px,1fr)_38px] items-center gap-2 text-[10px] max-[700px]:grid-cols-[90px_minmax(30px,1fr)_32px] max-[700px]:gap-1.5 max-[700px]:text-xs"
            key={row.label}
          >
            <span
              title={row.label}
              className="overflow-hidden text-ellipsis whitespace-nowrap text-(--public-text)"
            >
              {row.label}
            </span>
            <div className="h-[11px] overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)]">
              <i className={WARNA_BILAH[color]} style={{ width: (row.total / max) * 100 + "%" }} />
            </div>
            <strong className="text-right text-[10px] text-(--public-text)">
              {angka(row.total)}
            </strong>
          </div>
        ))
      ) : (
        <p className={`p-4 text-[10px] leading-[1.5] ${KELAS_TEKS_REDUUP}`}>
          Data belum tersedia atau belum diisi pada data kependudukan.
        </p>
      )}
    </div>
  );
}

export default async function StatistikPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [data, rincian] = await Promise.all([
    getStatistikPublik(desa.id),
    getRincianStatistikPublik(desa.id),
  ]);
  const totalGender = data.lakiLaki + data.perempuan;
  const lakiPersen = totalGender ? Math.round((data.lakiLaki / totalGender) * 100) : 0;
  const perempuanPersen = totalGender ? 100 - lakiPersen : 0;
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const location = locationLabel(desa);
  const hasKeuangan =
    Number(data.keuangan.pendapatan) > 0 ||
    Number(data.keuangan.belanja) > 0 ||
    Number(data.keuangan.realisasiBelanja) > 0;
  const totalDusun = rincian.perDusun.reduce((sum, row) => sum + row.total, 0);
  const totalAge = rincian.kelompokUsia.reduce((sum, row) => sum + row.total, 0);
  const periodeLabel = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(
    new Date(),
  );

  // Paket tema boleh merender halaman statistik sendiri; angka tetap berasal dari
  // use case publik yang sama, termasuk tombol cetak milik halaman ini.
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const StatistikTema = definisiTema?.statistik ?? null;
  const dataStatistik: ThemeStatistikData | null = StatistikTema
    ? {
        villageName: desa.namaDesa ?? null,
        location,
        periode: periodeLabel,
        penduduk: {
          total: data.total,
          lakiLaki: data.lakiLaki,
          perempuan: data.perempuan,
          keluarga: data.keluarga,
          areaGis: rincian.wilayah.length,
        },
        bantuan: { program: data.bantuan.program, peserta: data.bantuan.peserta },
        keuangan: {
          tahun: String(data.keuangan.tahun),
          pendapatan: formatRupiah(data.keuangan.pendapatan),
          belanja: formatRupiah(data.keuangan.belanja),
          realisasiBelanja: formatRupiah(data.keuangan.realisasiBelanja),
          tersedia: hasKeuangan,
        },
        kelompokUsia: rincian.kelompokUsia,
        pendidikan: rincian.pendidikan,
        pekerjaan: rincian.pekerjaan,
        perDusun: rincian.perDusun,
        wilayah: rincian.wilayah.map((area) => ({ nama: area.nama, pathD: area.pathD ?? null })),
        aksiCetak: <PrintStatisticsButton />,
      }
    : null;

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text) print:bg-white"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/statistik" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/statistik"
        surface="data"
      >
        {StatistikTema && dataStatistik ? (
          <StatistikTema {...dataStatistik} />
        ) : (
          <>
            <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_83%_10%,color-mix(in_srgb,var(--public-secondary)_70%,transparent)_0,transparent_36%),linear-gradient(110deg,var(--public-primary),var(--public-secondary)_54%,var(--public-accent))] pt-[18px] pb-[34px] text-white after:absolute after:right-[-5%] after:bottom-[-80px] after:left-[-5%] after:h-[115px] after:rounded-[50%] after:bg-[linear-gradient(100deg,var(--public-secondary),var(--public-accent))] after:opacity-85 after:blur-[1px] after:content-[''] print:[print-color-adjust:exact] max-[700px]:pt-[15px] max-[700px]:pb-[27px]">
              <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-22px)]">
                <nav className="relative z-[1] flex items-center gap-2.5 text-[11px] text-white/85 [&_a]:text-white">
                  <Link href="/">Beranda</Link>
                  <span>›</span>
                  <span>Informasi</span>
                  <span>›</span>
                  <span>Data Statistik Desa</span>
                </nav>
                <div className="relative z-[1] flex min-h-[115px] items-center justify-between max-[700px]:min-h-[110px]">
                  <div>
                    <h1 className="m-0 mt-2 mb-[5px] text-[clamp(27px,4vw,38px)] font-[950] tracking-[-0.04em] max-[700px]:text-[27px]">
                      Data Statistik Desa
                    </h1>
                    <p className="m-0 max-w-[460px] text-sm leading-[1.5] text-white/90 max-[700px]:max-w-[270px] max-[700px]:text-xs">
                      Data kependudukan, sosial, ekonomi, dan wilayah desa.
                    </p>
                  </div>
                  <div
                    className="flex items-end gap-[7px] px-[35px] pt-3 text-white print:hidden max-[700px]:scale-[0.72] max-[700px]:gap-1 max-[700px]:origin-right max-[700px]:pr-0"
                    aria-hidden="true"
                  >
                    <span className="grid h-[75px] w-[35px] items-end justify-items-center rounded-[7px_7px_2px_2px] border border-white/50 bg-[linear-gradient(color-mix(in_srgb,var(--public-secondary)_55%,white),var(--public-primary))] pb-[5px] text-[0px] shadow-[0_5px_15px_rgb(0_0_0/0.25)] max-[700px]:w-[25px]">
                      ▥
                    </span>
                    <span className="grid h-[100px] w-[35px] items-end justify-items-center rounded-[7px_7px_2px_2px] border border-white/50 bg-[linear-gradient(color-mix(in_srgb,var(--public-accent)_55%,white),var(--public-secondary))] pb-[5px] text-[0px] shadow-[0_5px_15px_rgb(0_0_0/0.25)] max-[700px]:w-[25px]">
                      ▥
                    </span>
                    <span className="grid h-[125px] w-[35px] items-end justify-items-center rounded-[7px_7px_2px_2px] border border-white/50 bg-[linear-gradient(color-mix(in_srgb,var(--public-primary)_55%,white),var(--public-accent))] pb-[5px] text-[0px] shadow-[0_5px_15px_rgb(0_0_0/0.25)] max-[700px]:w-[25px]">
                      ▥
                    </span>
                    <b className="ml-2.5 text-[72px] leading-none text-(--public-accent) max-[700px]:text-[50px]">
                      ◔
                    </b>
                  </div>
                </div>
              </div>
            </section>
            <div className="relative z-[2] mx-auto -mt-2.5 w-[min(1180px,calc(100%-40px))] pb-[38px] print:m-0 print:w-full print:p-2.5 max-[700px]:w-[calc(100%-22px)] max-[700px]:pb-[25px]">
              <nav
                className="mb-[14px] grid grid-cols-4 gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_5px_16px_color-mix(in_srgb,var(--public-text)_8%,transparent)] print:hidden max-[700px]:grid-cols-2 max-[700px]:p-1.5"
                aria-label="Bagian statistik"
              >
                <a
                  className="flex min-h-11 items-center justify-center rounded-[11px] bg-(--public-primary) text-center text-[13px] font-extrabold text-white max-[700px]:min-h-10 max-[700px]:text-xs"
                  href="#penduduk"
                >
                  ▥　Statistik Penduduk
                </a>
                <a
                  className="flex min-h-11 items-center justify-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-extrabold text-(--public-text) hover:bg-(--public-primary) hover:text-white max-[700px]:min-h-10 max-[700px]:text-xs"
                  href="#sosial"
                >
                  ♧　Statistik Sosial
                </a>
                <a
                  className="flex min-h-11 items-center justify-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-extrabold text-(--public-text) hover:bg-(--public-primary) hover:text-white max-[700px]:min-h-10 max-[700px]:text-xs"
                  href="#ekonomi"
                >
                  ▱　Statistik Ekonomi
                </a>
                <a
                  className="flex min-h-11 items-center justify-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-extrabold text-(--public-text) hover:bg-(--public-primary) hover:text-white max-[700px]:min-h-10 max-[700px]:text-xs"
                  href="#wilayah"
                >
                  ⌖　Data Wilayah
                </a>
              </nav>
              <section id="penduduk" className={`${KELAS_PANEL} mb-[14px]`}>
                <div className={KELAS_SECTION_HEAD}>
                  <div>
                    <h2 className={KELAS_JUDUL_BAGIAN}>Ringkasan Data Kependudukan</h2>
                    <p className={`mt-[3px] mb-0 text-[11px] ${KELAS_TEKS_REDUUP}`}>
                      Rekapitulasi jumlah penduduk {desa.namaDesa ?? "desa"} berdasarkan data
                      terbaru.
                    </p>
                  </div>
                  <span className="grid gap-[3px] text-right text-[11px] font-extrabold whitespace-nowrap text-(--public-text) max-[700px]:text-left">
                    Periode data · {periodeLabel}
                    <small className={`text-[9px] font-medium ${KELAS_TEKS_REDUUP}`}>
                      Snapshot data saat ini
                    </small>
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-[9px] max-[1000px]:grid-cols-3 max-[700px]:grid-cols-2 max-[700px]:gap-[7px]">
                  <article className="flex min-w-0 items-center gap-[9px] rounded-[13px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] p-3 px-[9px] max-[700px]:p-[9px_7px]">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] text-[23px] font-black text-(--public-primary) max-[700px]:h-[34px] max-[700px]:w-[34px] max-[700px]:text-[19px]">
                      ♙
                    </span>
                    <div className="grid min-w-0 gap-[1px]">
                      <strong className="overflow-hidden text-[21px] font-[950] tracking-[-0.04em] text-ellipsis text-(--public-text) max-[1000px]:text-[19px] max-[700px]:text-lg">
                        {angka(data.total)}
                      </strong>
                      <b className="text-[10px] text-(--public-text)">Jiwa</b>
                      <small className={`text-[9px] leading-[1.25] ${KELAS_TEKS_REDUUP}`}>
                        Total Penduduk
                      </small>
                    </div>
                  </article>
                  <article className="flex min-w-0 items-center gap-[9px] rounded-[13px] bg-[color-mix(in_srgb,var(--public-secondary)_12%,transparent)] p-3 px-[9px] max-[700px]:p-[9px_7px]">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_20%,transparent)] text-[23px] font-black text-(--public-secondary) max-[700px]:h-[34px] max-[700px]:w-[34px] max-[700px]:text-[19px]">
                      ♂
                    </span>
                    <div className="grid min-w-0 gap-[1px]">
                      <strong className="overflow-hidden text-[21px] font-[950] tracking-[-0.04em] text-ellipsis text-(--public-text) max-[1000px]:text-[19px] max-[700px]:text-lg">
                        {angka(data.lakiLaki)}
                      </strong>
                      <b className="text-[10px] text-(--public-text)">Jiwa</b>
                      <small className={`text-[9px] leading-[1.25] ${KELAS_TEKS_REDUUP}`}>
                        Laki-laki ({lakiPersen}%)
                      </small>
                    </div>
                  </article>
                  <article className="flex min-w-0 items-center gap-[9px] rounded-[13px] bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] p-3 px-[9px] max-[700px]:p-[9px_7px]">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] text-[23px] font-black text-(--public-accent) max-[700px]:h-[34px] max-[700px]:w-[34px] max-[700px]:text-[19px]">
                      ♀
                    </span>
                    <div className="grid min-w-0 gap-[1px]">
                      <strong className="overflow-hidden text-[21px] font-[950] tracking-[-0.04em] text-ellipsis text-(--public-text) max-[1000px]:text-[19px] max-[700px]:text-lg">
                        {angka(data.perempuan)}
                      </strong>
                      <b className="text-[10px] text-(--public-text)">Jiwa</b>
                      <small className={`text-[9px] leading-[1.25] ${KELAS_TEKS_REDUUP}`}>
                        Perempuan ({perempuanPersen}%)
                      </small>
                    </div>
                  </article>
                  <article className="flex min-w-0 items-center gap-[9px] rounded-[13px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] p-3 px-[9px] max-[700px]:p-[9px_7px]">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] text-[23px] font-black text-(--public-primary) max-[700px]:h-[34px] max-[700px]:w-[34px] max-[700px]:text-[19px]">
                      ⌂
                    </span>
                    <div className="grid min-w-0 gap-[1px]">
                      <strong className="overflow-hidden text-[21px] font-[950] tracking-[-0.04em] text-ellipsis text-(--public-text) max-[1000px]:text-[19px] max-[700px]:text-lg">
                        {angka(data.keluarga)}
                      </strong>
                      <b className="text-[10px] text-(--public-text)">KK</b>
                      <small className={`text-[9px] leading-[1.25] ${KELAS_TEKS_REDUUP}`}>
                        Jumlah Kepala Keluarga
                      </small>
                    </div>
                  </article>
                  <article className="flex min-w-0 items-center gap-[9px] rounded-[13px] bg-[color-mix(in_srgb,var(--public-secondary)_8%,transparent)] p-3 px-[9px] max-[700px]:p-[9px_7px]">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_20%,transparent)] text-[23px] font-black text-(--public-secondary) max-[700px]:h-[34px] max-[700px]:w-[34px] max-[700px]:text-[19px]">
                      ⌖
                    </span>
                    <div className="grid min-w-0 gap-[1px]">
                      <strong className="overflow-hidden text-[21px] font-[950] tracking-[-0.04em] text-ellipsis text-(--public-text) max-[1000px]:text-[19px] max-[700px]:text-lg">
                        {rincian.wilayah.length ? angka(rincian.wilayah.length) : "—"}
                      </strong>
                      <b className="text-[10px] text-(--public-text)">Area</b>
                      <small className={`text-[9px] leading-[1.25] ${KELAS_TEKS_REDUUP}`}>
                        Area GIS terdata
                      </small>
                    </div>
                  </article>
                  <article className="flex min-w-0 items-center gap-[9px] rounded-[13px] bg-[color-mix(in_srgb,var(--public-accent)_8%,transparent)] p-3 px-[9px] max-[700px]:p-[9px_7px]">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] text-[23px] font-black text-(--public-accent) max-[700px]:h-[34px] max-[700px]:w-[34px] max-[700px]:text-[19px]">
                      ▥
                    </span>
                    <div className="grid min-w-0 gap-[1px]">
                      <strong className="overflow-hidden text-[21px] font-[950] tracking-[-0.04em] text-ellipsis text-(--public-text) max-[1000px]:text-[19px] max-[700px]:text-lg">
                        {totalGender
                          ? angka(Math.round(data.total / Math.max(1, data.keluarga)))
                          : "—"}
                      </strong>
                      <b className="text-[10px] text-(--public-text)">Jiwa/KK</b>
                      <small className={`text-[9px] leading-[1.25] ${KELAS_TEKS_REDUUP}`}>
                        Rata-rata anggota KK
                      </small>
                    </div>
                  </article>
                </div>
              </section>
              <div className={`${KELAS_DUA_KOLOM} grid-cols-[minmax(0,0.82fr)_minmax(0,1.38fr)]`}>
                <section className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>
                      Komposisi Penduduk Berdasarkan Jenis Kelamin
                    </h2>
                  </div>
                  {totalGender ? (
                    <div className="flex min-h-[175px] items-center justify-evenly gap-5 max-[700px]:min-h-[145px]">
                      <div
                        className="relative grid h-[138px] w-[138px] flex-none place-items-center rounded-full before:absolute before:inset-[17px] before:rounded-full before:bg-(--public-surface) before:content-[''] max-[700px]:h-[120px] max-[700px]:w-[120px]"
                        style={{
                          background:
                            "conic-gradient(var(--public-primary) 0 " +
                            lakiPersen +
                            "%, var(--public-accent) " +
                            lakiPersen +
                            "% 100%)",
                        }}
                        role="img"
                        aria-label={
                          "Laki-laki " +
                          lakiPersen +
                          " persen, perempuan " +
                          perempuanPersen +
                          " persen"
                        }
                      >
                        <div className="relative grid text-center">
                          <strong className="text-xl font-[950] text-(--public-text)">
                            {angka(totalGender)}
                          </strong>
                          <span className={`text-[10px] ${KELAS_TEKS_REDUUP}`}>Jiwa</span>
                        </div>
                      </div>
                      <div className="grid gap-[17px]">
                        <p className="m-0 grid grid-cols-[10px_auto] items-center gap-x-2 gap-y-[3px] text-[11px] text-(--public-text)">
                          <i className="h-2.5 w-2.5 rounded-full bg-(--public-primary)" />
                          Laki-laki
                          <strong className="col-start-2 text-[11px]">
                            {angka(data.lakiLaki)} jiwa ({lakiPersen}%)
                          </strong>
                        </p>
                        <p className="m-0 grid grid-cols-[10px_auto] items-center gap-x-2 gap-y-[3px] text-[11px] text-(--public-text)">
                          <i className="h-2.5 w-2.5 rounded-full bg-(--public-accent)" />
                          Perempuan
                          <strong className="col-start-2 text-[11px]">
                            {angka(data.perempuan)} jiwa ({perempuanPersen}%)
                          </strong>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className={`p-4 text-[10px] leading-[1.5] ${KELAS_TEKS_REDUUP}`}>
                      Data jenis kelamin belum tersedia.
                    </p>
                  )}
                </section>
                <section className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>
                      Distribusi Penduduk Berdasarkan Kelompok Usia
                    </h2>
                    <small className={`text-right text-[10px] ${KELAS_TEKS_REDUUP}`}>
                      {angka(totalAge)} penduduk dengan tanggal lahir terdata
                    </small>
                  </div>
                  <BarList rows={rincian.kelompokUsia} />
                </section>
              </div>
              <div className={`${KELAS_DUA_KOLOM} grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]`}>
                <section className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>Tingkat Pendidikan Penduduk</h2>
                    <small className={`text-right text-[10px] ${KELAS_TEKS_REDUUP}`}>
                      Pendidikan terakhir yang tercatat
                    </small>
                  </div>
                  <BarList rows={rincian.pendidikan} color="green" />
                </section>
                <section className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>Pekerjaan Penduduk</h2>
                    <small className={`text-right text-[10px] ${KELAS_TEKS_REDUUP}`}>
                      Pekerjaan yang tercatat pada data penduduk
                    </small>
                  </div>
                  <BarList rows={rincian.pekerjaan} color="blue" />
                </section>
              </div>
              <div className={`${KELAS_DUA_KOLOM} grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]`}>
                <section id="wilayah" className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>Rekap Data Penduduk per Dusun</h2>
                    <small className={`text-right text-[10px] ${KELAS_TEKS_REDUUP}`}>
                      Jumlah penduduk dan kepala keluarga setiap dusun.
                    </small>
                  </div>
                  {rincian.perDusun.length ? (
                    <div className="overflow-auto rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)]">
                      <table className="w-full border-collapse text-[10px] whitespace-nowrap [&_td]:border-b [&_td]:border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] [&_td]:px-2.5 [&_td]:py-[9px] [&_th]:border-b [&_th]:border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] [&_th]:px-2.5 [&_th]:py-[9px] [&_thead_th]:bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] [&_thead_th]:font-black [&_tfoot_th]:bg-[color-mix(in_srgb,var(--public-secondary)_15%,transparent)]">
                        <thead>
                          <tr>
                            <th>No</th>
                            <th>Nama Dusun</th>
                            <th className="text-right">Penduduk</th>
                            <th className="text-right">Laki-laki</th>
                            <th className="text-right">Perempuan</th>
                            <th className="text-right">Jumlah KK</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rincian.perDusun.map((row, index) => (
                            <tr key={row.label}>
                              <td>{index + 1}</td>
                              <td>{row.label}</td>
                              <td className="text-right">{angka(row.total)}</td>
                              <td className="text-right">{angka(row.lakiLaki)}</td>
                              <td className="text-right">{angka(row.perempuan)}</td>
                              <td className="text-right">{angka(row.keluarga)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr>
                            <th colSpan={2}>Total</th>
                            <th className="text-right">{angka(totalDusun)}</th>
                            <th className="text-right">
                              {angka(rincian.perDusun.reduce((s, r) => s + r.lakiLaki, 0))}
                            </th>
                            <th className="text-right">
                              {angka(rincian.perDusun.reduce((s, r) => s + r.perempuan, 0))}
                            </th>
                            <th className="text-right">{angka(data.keluarga)}</th>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  ) : (
                    <p className={`p-4 text-[10px] leading-[1.5] ${KELAS_TEKS_REDUUP}`}>
                      Data dusun belum tersedia. Lengkapi wilayah dan domisili penduduk di Admin
                      Desa.
                    </p>
                  )}
                </section>
                <section className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>Peta Wilayah Desa</h2>
                    <small className={`text-right text-[10px] ${KELAS_TEKS_REDUUP}`}>
                      Layer wilayah GIS yang sudah dipublikasikan.
                    </small>
                  </div>
                  {rincian.wilayah.some((area) => area.pathD) ? (
                    <div className="grid gap-2.5 rounded-xl border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--public-secondary)_12%,transparent),color-mix(in_srgb,var(--public-primary)_8%,transparent))] p-2">
                      <svg
                        viewBox="0 0 400 260"
                        role="img"
                        aria-label="Peta batas area wilayah desa"
                        className="block max-h-[255px] w-full [&_path]:[stroke-linejoin:round] [&_path]:[stroke-linecap:round]"
                      >
                        {rincian.wilayah.map((area, index) =>
                          area.pathD ? (
                            <path
                              key={area.nama}
                              d={area.pathD}
                              fill={ISI_PETA[index % 6]}
                              stroke={GARIS_PETA[index % 6]}
                              strokeWidth="2.2"
                            />
                          ) : null,
                        )}
                      </svg>
                      <div className="flex flex-wrap gap-x-[14px] gap-y-2">
                        {rincian.wilayah.map((area, index) => (
                          <span
                            key={area.nama}
                            className="flex items-center gap-[5px] text-[10px] text-(--public-text)"
                          >
                            <i
                              className="h-[9px] w-[9px] rounded-full"
                              style={{ background: GARIS_PETA[index % 6] }}
                            />
                            {area.nama}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="grid justify-items-center p-[18px] text-center">
                      <span className="text-[32px] text-(--public-accent)">⌖</span>
                      <strong className="mt-[5px] text-xs text-(--public-text)">
                        Data peta belum tersedia
                      </strong>
                      <p className={`max-w-[260px] text-[10px] leading-[1.5] ${KELAS_TEKS_REDUUP}`}>
                        Tambahkan polygon dan area dusun melalui modul GIS agar batas wilayah dapat
                        ditampilkan.
                      </p>
                      <Link
                        href="/wilayah"
                        className="text-[10px] font-extrabold text-(--public-accent)"
                      >
                        Lihat informasi wilayah →
                      </Link>
                    </div>
                  )}
                  <Link
                    className="mt-3 inline-block text-[10px] font-extrabold text-(--public-accent)"
                    href="/wilayah"
                  >
                    Lihat detail wilayah desa →
                  </Link>
                </section>
              </div>
              <div className={`${KELAS_DUA_KOLOM} grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]`}>
                <section id="sosial" className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>Statistik Sosial</h2>
                    <small className={`text-right text-[10px] ${KELAS_TEKS_REDUUP}`}>
                      Program bantuan masyarakat yang tercatat.
                    </small>
                  </div>
                  <div className="grid grid-cols-2 gap-[9px]">
                    <div className="grid gap-[5px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-secondary)_12%,transparent)] p-[13px]">
                      <strong className="text-[25px] font-[950] text-(--public-text)">
                        {angka(data.bantuan.program)}
                      </strong>
                      <span className={`text-[10px] ${KELAS_TEKS_REDUUP}`}>
                        Program bantuan aktif
                      </span>
                    </div>
                    <div className="grid gap-[5px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-secondary)_12%,transparent)] p-[13px]">
                      <strong className="text-[25px] font-[950] text-(--public-text)">
                        {angka(data.bantuan.peserta)}
                      </strong>
                      <span className={`text-[10px] ${KELAS_TEKS_REDUUP}`}>Penerima terdata</span>
                    </div>
                  </div>
                </section>
                <section id="ekonomi" className={KELAS_PANEL}>
                  <div className={KELAS_PANEL_HEAD}>
                    <h2 className={KELAS_JUDUL_PANEL}>
                      Statistik Ekonomi · APBDes {data.keuangan.tahun}
                    </h2>
                    <Link
                      href="/transparansi/apbdes"
                      className="text-[10px] font-extrabold whitespace-nowrap text-(--public-accent)"
                    >
                      Laporan lengkap →
                    </Link>
                  </div>
                  {hasKeuangan ? (
                    <div className="grid grid-cols-3 gap-2 max-[700px]:grid-cols-1">
                      <div className="grid gap-[7px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 max-[700px]:grid-cols-[1fr_auto] max-[700px]:items-center">
                        <span className={`text-[9px] ${KELAS_TEKS_REDUUP}`}>Pendapatan</span>
                        <strong className="text-[13px] text-(--public-text) [overflow-wrap:anywhere] max-[700px]:text-right">
                          {formatRupiah(data.keuangan.pendapatan)}
                        </strong>
                      </div>
                      <div className="grid gap-[7px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 max-[700px]:grid-cols-[1fr_auto] max-[700px]:items-center">
                        <span className={`text-[9px] ${KELAS_TEKS_REDUUP}`}>Belanja</span>
                        <strong className="text-[13px] text-(--public-text) [overflow-wrap:anywhere] max-[700px]:text-right">
                          {formatRupiah(data.keuangan.belanja)}
                        </strong>
                      </div>
                      <div className="grid gap-[7px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 max-[700px]:grid-cols-[1fr_auto] max-[700px]:items-center">
                        <span className={`text-[9px] ${KELAS_TEKS_REDUUP}`}>Realisasi belanja</span>
                        <strong className="text-[13px] text-(--public-text) [overflow-wrap:anywhere] max-[700px]:text-right">
                          {formatRupiah(data.keuangan.realisasiBelanja)}
                        </strong>
                      </div>
                    </div>
                  ) : (
                    <p className={`p-4 text-[10px] leading-[1.5] ${KELAS_TEKS_REDUUP}`}>
                      Data APBDes belum dipublikasikan.
                    </p>
                  )}
                </section>
              </div>
              <section className="mt-[14px] flex items-center justify-between gap-[18px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-surface)_60%,transparent)_55%,color-mix(in_srgb,var(--public-secondary)_14%,transparent))] p-[22px_26px] print:break-inside-avoid max-[700px]:flex-col max-[700px]:items-start max-[700px]:p-4">
                <div>
                  <h2 className="m-0 text-xl font-[950] text-(--public-text) max-[700px]:text-base">
                    Data Desa Terbuka &amp; Transparan
                  </h2>
                  <p
                    className={`mt-[5px] mb-0 max-w-[670px] text-[11px] leading-[1.5] ${KELAS_TEKS_REDUUP}`}
                  >
                    Data statistik desa disajikan berdasarkan data yang tercatat dan dipublikasikan
                    pemerintah desa. Informasi agregat ini tidak menampilkan identitas pribadi
                    penduduk.
                  </p>
                </div>
                <PrintStatisticsButton />
              </section>
            </div>
          </>
        )}
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
