import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { listLaporanDokumenApbdesPublik } from "@/features/keuangan-desa/keuangan/application/laporan-dokumen-publik-use-cases";
import { getLaporanApbdesPublik } from "@/features/keuangan-desa/keuangan/application/laporan-publik-use-cases";
import { formatMoney, toMinor } from "@/features/keuangan-desa/keuangan/domain/keuangan";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";
import { palette } from "./bagian-apbdes";
import { RealisasiAnggaran } from "./bagian-realisasi";
import { RincianBelanja, RincianPendapatan } from "./bagian-rincian";
import { KomposisiBelanja, RingkasanApbdes } from "./bagian-ringkasan";
import { DokumenApbdesTerkait, GrafikRealisasi, InformasiApbdes } from "./bagian-samping";
import { PrintApbdesButton } from "./print-apbdes-button";

export const metadata: Metadata = { title: "APBDes & Transparansi Anggaran" };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ tahun?: string }> };

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function ApbdesPublikPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const tema = await muatTemaPublik(desa.id);
  const requestedYear = Number(params.tahun);
  const tahun =
    Number.isInteger(requestedYear) && requestedYear >= 2000 && requestedYear <= 2100
      ? requestedYear
      : undefined;
  const [laporan, semuaDokumen] = await Promise.all([
    getLaporanApbdesPublik(desa.id, tahun),
    listLaporanDokumenApbdesPublik(desa.id),
  ]);
  const dokumen = semuaDokumen.filter((item) => item.tahun === laporan.tahun);
  const pendapatan = laporan.baris.find((row) => row.kode === "4");
  const belanja = laporan.baris.find((row) => row.kode === "5");
  const pembiayaan = laporan.baris.find((row) => row.kode === "6");
  const totalPendapatan = pendapatan?.anggaran ?? "0";
  const totalBelanja = belanja?.anggaran ?? "0";
  const totalPembiayaan = pembiayaan?.anggaran ?? "0";
  const realisasiBelanja = belanja?.realisasi ?? "0";
  const sisaBelanja = toMinor(totalBelanja) - toMinor(realisasiBelanja);
  const sisaBelanjaTampil = formatMoney(sisaBelanja > 0n ? sisaBelanja : 0n);
  const persenRealisasi =
    Number(totalBelanja) > 0
      ? Math.min(100, (Number(realisasiBelanja) / Number(totalBelanja)) * 100)
      : 0;
  const komposisiTotal = laporan.bidang.reduce((sum, row) => sum + Number(row.anggaran), 0);
  const bobotBidang = laporan.bidang.map((row) =>
    komposisiTotal > 0 ? (Number(row.anggaran) / komposisiTotal) * 100 : 0,
  );
  const donut = laporan.bidang.map((row, index) => {
    const start = bobotBidang.slice(0, index).reduce((sum, value) => sum + value, 0);
    return {
      ...row,
      color: palette[index % palette.length] ?? "var(--public-primary)",
      start,
      end: start + (bobotBidang[index] ?? 0),
    };
  });
  const donutStyle =
    komposisiTotal > 0
      ? {
          background:
            "conic-gradient(" +
            donut.map((row) => row.color + " " + row.start + "% " + row.end + "%").join(", ") +
            ")",
        }
      : undefined;
  const years = laporan.tersedia.length ? laporan.tersedia : [laporan.tahun];
  const location = locationLabel(desa);
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const hasData =
    Number(totalPendapatan) > 0 || Number(totalBelanja) > 0 || Number(totalPembiayaan) !== 0;
  const maxBar = Math.max(
    1,
    ...laporan.bidang.map((row) => Number(row.anggaran)),
    ...laporan.bidang.map((row) => Number(row.realisasi)),
  );

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text) print:bg-white"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={logoUrl}
        activePath="/transparansi/apbdes"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/transparansi/apbdes"
        surface="data"
      >
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_83%_25%,color-mix(in_srgb,var(--public-primary)_55%,transparent)_0,transparent_35%),linear-gradient(110deg,var(--public-primary),var(--public-secondary)_56%,var(--public-accent))] pt-4 pb-[34px] text-white after:absolute after:-inset-x-[4%] after:-bottom-[75px] after:h-[110px] after:rounded-[50%] after:bg-[linear-gradient(100deg,var(--public-secondary),var(--public-accent))] after:opacity-90 after:content-[''] print:[print-color-adjust:exact] print:[-webkit-print-color-adjust:exact] max-[720px]:pt-[13px] max-[720px]:pb-[27px]">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[720px]:w-[calc(100%-22px)]">
            <nav className="relative z-[1] flex items-center gap-2.5 text-[11px] text-white/80">
              <Link href="/" className="text-white">
                Beranda
              </Link>
              <span>›</span>
              <span>Informasi</span>
              <span>›</span>
              <span>APBDes &amp; Transparansi Anggaran</span>
            </nav>
            <div className="relative z-[1] flex min-h-[112px] items-center justify-between max-[720px]:min-h-[100px]">
              <div>
                <h1 className="my-[7px] mb-[5px] text-[clamp(27px,4vw,38px)] font-[950] tracking-[-0.04em] max-[720px]:text-[25px]">
                  APBDes &amp; Transparansi Anggaran
                </h1>
                <p className="m-0 max-w-[500px] text-sm leading-[1.5] text-white/85 max-[720px]:max-w-[280px] max-[720px]:text-xs">
                  Rencana, realisasi, dan laporan keuangan desa.
                </p>
              </div>
              <div
                className="relative flex h-[130px] w-[360px] -rotate-2 items-center justify-center gap-2 text-white max-[720px]:w-[150px] max-[720px]:scale-[0.58] max-[720px]:origin-right"
                aria-hidden="true"
              >
                <span className="absolute left-[42%] top-0 rounded-[8px_8px_3px_3px] bg-(--public-accent) px-[14px] py-[5px] text-xs text-white">
                  ✓　✓　✓
                </span>
                <b className="z-[1] rounded-xl border-[5px] border-(--public-accent) bg-white px-6 py-[18px] text-xl text-(--public-primary) shadow-[0_8px_20px_rgb(7_28_86/0.25)]">
                  APBDes
                </b>
                <i className="grid h-[55px] w-[55px] place-items-center rounded-xl bg-[color-mix(in_srgb,var(--public-primary)_12%,white)] text-[35px] text-(--public-primary) not-italic">
                  ▦
                </i>
                <strong className="grid h-[42px] w-[42px] place-items-center rounded-full border-[3px] border-[color-mix(in_srgb,var(--public-accent)_70%,white)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-accent)_45%,white),var(--public-accent))] text-[15px] text-(--public-text) shadow-[0_5px_10px_rgb(23_45_84/0.25)]">
                  Rp
                </strong>
                <strong className="grid h-[42px] w-[42px] place-items-center rounded-full border-[3px] border-[color-mix(in_srgb,var(--public-accent)_70%,white)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-accent)_45%,white),var(--public-accent))] text-[15px] text-(--public-text) shadow-[0_5px_10px_rgb(23_45_84/0.25)]">
                  Rp
                </strong>
              </div>
            </div>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).apbdes}
          className="apb relative z-[2] mx-auto -mt-2 w-[min(1180px,calc(100%-40px))] pb-9 print:m-0 print:w-full print:p-2 max-[720px]:w-[calc(100%-22px)] max-[720px]:pb-[25px]"
        >
          <nav
            className="mb-[11px] grid grid-cols-4 gap-1.5 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_5px_16px_rgb(30_67_128/0.08)] print:hidden max-[720px]:grid-cols-2 max-[720px]:p-1.5"
            aria-label="Bagian transparansi anggaran"
          >
            <a
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] text-center text-[13px] font-black text-white max-[720px]:min-h-11 max-[720px]:text-xs"
              href="#apbdes"
            >
              ▱　APBDes
            </a>
            <a
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-black text-(--public-text) hover:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] hover:text-white max-[720px]:min-h-11 max-[720px]:text-xs"
              href="#realisasi"
            >
              ▤　Realisasi Anggaran
            </a>
            <a
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-black text-(--public-text) hover:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] hover:text-white max-[720px]:min-h-11 max-[720px]:text-xs"
              href="#laporan"
            >
              ▣　Laporan Keuangan
            </a>
            <a
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-black text-(--public-text) hover:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] hover:text-white max-[720px]:min-h-11 max-[720px]:text-xs"
              href="#dokumen"
            >
              ▧　Dokumen &amp; Regulasi
            </a>
          </nav>
          <form
            className="mb-[11px] flex items-center gap-3 rounded-[13px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[14px] py-[10px] shadow-[0_4px_12px_rgb(30_67_128/0.04)] print:hidden max-[720px]:flex-wrap max-[720px]:gap-2 max-[720px]:p-[9px]"
            action="/transparansi/apbdes"
            method="get"
          >
            <label
              htmlFor="tahun-apbdes"
              className="text-xs font-black text-(--public-text) max-[720px]:w-full"
            >
              ▦　Tahun Anggaran
            </label>
            <select
              id="tahun-apbdes"
              name="tahun"
              defaultValue={String(laporan.tahun)}
              className="min-w-[140px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_25%,transparent)] bg-(--public-surface) px-3 py-[9px] text-xs text-(--public-text) max-[720px]:min-w-[90px] max-[720px]:flex-1"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[15px] py-[9px] text-[11px] font-[850] text-(--public-primary) max-[720px]:px-3"
            >
              Tampilkan
            </button>
            <span className="flex-1 max-[720px]:hidden" />
            <PrintApbdesButton />
          </form>
          {hasData ? (
            <div className="apb-tubuh grid grid-cols-[minmax(0,2.1fr)_minmax(270px,0.95fr)] items-start gap-3 print:grid-cols-[2fr_1fr] max-[1000px]:grid-cols-[minmax(0,1.5fr)_minmax(250px,1fr)] max-[720px]:grid-cols-1">
              <div className="apb-utama grid min-w-0 gap-[11px] max-[720px]:gap-[9px]">
                <RingkasanApbdes
                  laporan={laporan}
                  namaDesa={desa.namaDesa}
                  totalPendapatan={totalPendapatan}
                  totalBelanja={totalBelanja}
                  totalPembiayaan={totalPembiayaan}
                />
                <KomposisiBelanja
                  donut={donut}
                  donutStyle={donutStyle}
                  totalBelanja={totalBelanja}
                  komposisiTotal={komposisiTotal}
                />
                <div className="apb-rincian grid grid-cols-2 gap-2.5 max-[1000px]:grid-cols-1">
                  <RincianPendapatan
                    pendapatan={laporan.pendapatan}
                    totalPendapatan={totalPendapatan}
                  />
                  <RincianBelanja bidang={laporan.bidang} totalBelanja={totalBelanja} />
                </div>
                <RealisasiAnggaran
                  laporan={laporan}
                  realisasiBelanja={realisasiBelanja}
                  persenRealisasi={persenRealisasi}
                  sisaBelanjaTampil={sisaBelanjaTampil}
                />
              </div>
              <aside className="apb-samping grid min-w-0 gap-[11px] max-[720px]:gap-[9px]">
                <InformasiApbdes tahun={laporan.tahun} jumlahDokumen={dokumen.length} />
                <DokumenApbdesTerkait dokumen={dokumen} />
                <GrafikRealisasi bidang={laporan.bidang} maxBar={maxBar} />
              </aside>
            </div>
          ) : (
            <section className="grid min-w-0 justify-items-center rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-5 py-12 text-center shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none">
              <span className="text-[40px] text-(--public-primary)">▤</span>
              <h2 className="my-[10px] mb-[5px] text-xl">
                APBDes Tahun {laporan.tahun} Belum Tersedia
              </h2>
              <p className="m-0 max-w-[500px] text-xs leading-[1.5] text-(--public-text)/70">
                Data rencana anggaran akan ditampilkan setelah pemerintah desa mengisi dan menyimpan
                APBDes pada modul Keuangan Desa.
              </p>
              <Link
                href="/kontak"
                className="rounded-3xl bg-(--public-primary) px-[18px] py-[10px] text-[11px] font-[850] text-white"
              >
                Hubungi Pemerintah Desa
              </Link>
            </section>
          )}
          <section className="apb-komit mt-[13px] flex items-center gap-[17px] rounded-[15px] border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent)_55%,color-mix(in_srgb,var(--public-primary)_12%,transparent))] px-6 py-5 print:break-inside-avoid max-[720px]:flex-col max-[720px]:items-start max-[720px]:p-4">
            <div className="grid h-[62px] w-[62px] flex-none place-items-center rounded-[15px] border-4 border-white bg-[linear-gradient(145deg,var(--public-primary),var(--public-secondary))] text-[40px] font-[950] text-white shadow-[0_4px_12px_rgb(69_32_162/0.2)]">
              ✓
            </div>
            <div className="flex-1">
              <h2 className="m-0 text-xl font-[950] text-(--public-text) max-[720px]:text-base">
                Transparan, Akuntabel, dan Partisipatif
              </h2>
              <p className="m-0 mt-[5px] text-[11px] leading-[1.5] text-(--public-text)/75">
                Kami berkomitmen menyajikan informasi pengelolaan keuangan desa secara terbuka bagi
                seluruh masyarakat.
              </p>
            </div>
            <Link
              href="#laporan"
              className="flex-none rounded-3xl border border-(--public-primary) bg-(--public-surface) px-[18px] py-[11px] text-center text-[10px] font-black text-(--public-primary) print:hidden max-[720px]:w-full"
            >
              Lihat Laporan Lengkap　→
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
