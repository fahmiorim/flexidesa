import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { listLaporanDokumenApbdesPublik } from "@/features/keuangan-desa/keuangan/application/laporan-dokumen-publik-use-cases";
import {
  getLaporanApbdesPublik,
  getLaporanTriwulanPublik,
} from "@/features/keuangan-desa/keuangan/application/laporan-publik-use-cases";
import {
  formatMoney,
  formatRupiah,
  toMinor,
} from "@/features/keuangan-desa/keuangan/domain/keuangan";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";
import { MetaLaporan, MetrikLaporan } from "./bagian-meta";
import { GrafikRealisasi, GrafikTriwulan, InfoLaporan } from "./bagian-samping";
import { DokumenTerkait, RealisasiApbdes, RincianBidang } from "./bagian-tabel";

export const metadata: Metadata = { title: "Detail Laporan Keuangan Desa" };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ tahun?: string }> };

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function LaporanKeuanganPublikPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const tema = await muatTemaPublik(desa.id);
  const requestedYear = Number(params.tahun);
  const tahunParam =
    Number.isInteger(requestedYear) && requestedYear >= 2000 && requestedYear <= 2100
      ? requestedYear
      : undefined;
  const laporan = await getLaporanApbdesPublik(desa.id, tahunParam);
  const [triwulan, semuaDokumen] = await Promise.all([
    getLaporanTriwulanPublik(desa.id, laporan.tahun),
    listLaporanDokumenApbdesPublik(desa.id),
  ]);
  const dokumen = semuaDokumen.filter((item) => item.tahun === laporan.tahun);
  const pendapatan = laporan.baris.find((row) => row.kode === "4");
  const belanja = laporan.baris.find((row) => row.kode === "5");
  const pembiayaan = laporan.baris.find((row) => row.kode === "6");
  const totalPendapatan = pendapatan?.anggaran ?? "0";
  const totalBelanja = belanja?.anggaran ?? "0";
  const realisasiBelanja = belanja?.realisasi ?? "0";
  const sisaBelanja = toMinor(totalBelanja) - toMinor(realisasiBelanja);
  const sisaBelanjaTampil = formatRupiah(formatMoney(sisaBelanja > 0n ? sisaBelanja : 0n));
  const serapan =
    Number(totalBelanja) > 0
      ? Math.min(100, (Number(realisasiBelanja) / Number(totalBelanja)) * 100)
      : 0;
  const location = locationLabel(desa);
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const maxQuarter = Math.max(
    1,
    ...[triwulan.total.tw1, triwulan.total.tw2, triwulan.total.tw3, triwulan.total.tw4].map(Number),
  );
  const hasData =
    Number(totalPendapatan) > 0 ||
    Number(totalBelanja) > 0 ||
    Number(pembiayaan?.anggaran ?? 0) !== 0;
  const quarters = [
    { label: "Triwulan I", period: "Jan – Mar", value: triwulan.total.tw1 },
    { label: "Triwulan II", period: "Apr – Jun", value: triwulan.total.tw2 },
    { label: "Triwulan III", period: "Jul – Sep", value: triwulan.total.tw3 },
    { label: "Triwulan IV", period: "Okt – Des", value: triwulan.total.tw4 },
  ];

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text) print:bg-white"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={logoUrl}
        activePath="/transparansi/laporan-keuangan"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/transparansi/laporan-keuangan"
        surface="data"
      >
        <section className="overflow-hidden bg-[radial-gradient(ellipse_at_83%_25%,color-mix(in_srgb,var(--public-primary)_55%,transparent)_0,transparent_36%),linear-gradient(110deg,var(--public-primary),var(--public-secondary)_56%,var(--public-accent))] pt-[15px] pb-[34px] text-white print:[print-color-adjust:exact] print:[-webkit-print-color-adjust:exact] max-[720px]:pt-[13px] max-[720px]:pb-[27px]">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[720px]:w-[calc(100%-22px)]">
            <nav
              className="flex flex-wrap items-center gap-[9px] text-[11px] text-white/80"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="text-white">
                Beranda
              </Link>
              <span>›</span>
              <span>Informasi</span>
              <span>›</span>
              <Link href="/transparansi/apbdes" className="text-white">
                Laporan Keuangan
              </Link>
              <span>›</span>
              <span>Detail Laporan</span>
            </nav>
            <div className="flex min-h-[112px] items-center justify-between max-[720px]:min-h-[100px]">
              <div>
                <h1 className="my-[7px] mb-[5px] text-[clamp(27px,4vw,38px)] font-[950] tracking-[-0.04em] max-[720px]:text-[25px]">
                  Laporan Keuangan Desa
                </h1>
                <p className="m-0 max-w-[500px] text-sm leading-[1.5] text-white/85 max-[720px]:max-w-[280px] max-[720px]:text-xs">
                  Pengelolaan keuangan desa yang transparan.
                </p>
              </div>
              <div
                className="relative flex h-[125px] w-[330px] -rotate-3 items-center justify-center gap-3 text-white max-[720px]:w-[130px] max-[720px]:scale-[0.55] max-[720px]:origin-right"
                aria-hidden="true"
              >
                <span className="absolute left-[37%] top-0 rounded-lg bg-(--public-accent) px-[13px] py-[5px] text-[11px] text-white">
                  ✓　▥　✓
                </span>
                <b className="grid h-[100px] w-[105px] place-items-center rounded-2xl border-[5px] border-(--public-accent) bg-white text-[28px] text-(--public-primary) shadow-[0_8px_20px_rgb(7_28_86/0.25)]">
                  Rp
                </b>
                <i className="grid h-[65px] w-[65px] place-items-center rounded-xl bg-[color-mix(in_srgb,var(--public-primary)_12%,white)] text-[38px] text-(--public-primary) not-italic">
                  ▥
                </i>
                <strong className="grid h-[54px] w-[54px] place-items-center rounded-full border-[3px] border-[color-mix(in_srgb,var(--public-accent)_70%,white)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-accent)_45%,white),var(--public-accent))] text-base text-(--public-text)">
                  Rp
                </strong>
              </div>
            </div>
          </div>
        </section>

        <div
          data-tata={resepTata(tema?.slug).laporan}
          className="lkp relative z-[2] mx-auto -mt-2 w-[min(1180px,calc(100%-40px))] pb-[34px] print:m-0 print:w-full print:p-2 max-[720px]:w-[calc(100%-22px)] max-[720px]:pb-[25px]"
        >
          <nav
            className="mb-[11px] grid grid-cols-4 gap-1.5 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_5px_16px_rgb(30_67_128/0.08)] print:hidden max-[720px]:grid-cols-2 max-[720px]:p-1.5"
            aria-label="Navigasi informasi desa"
          >
            <Link
              href="/berita"
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-black text-(--public-text) hover:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] hover:text-white max-[720px]:min-h-11 max-[720px]:text-xs"
            >
              ▤　Berita Desa
            </Link>
            <Link
              href="/pengumuman"
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-black text-(--public-text) hover:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] hover:text-white max-[720px]:min-h-11 max-[720px]:text-xs"
            >
              ⚑　Pengumuman
            </Link>
            <Link
              href="/agenda"
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-center text-[13px] font-black text-(--public-text) hover:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] hover:text-white max-[720px]:min-h-11 max-[720px]:text-xs"
            >
              ▦　Agenda Kegiatan
            </Link>
            <Link
              className="flex min-h-[43px] items-center justify-center rounded-[10px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] text-center text-[13px] font-black text-white max-[720px]:min-h-11 max-[720px]:text-xs"
              href="/transparansi/laporan-keuangan"
            >
              ▥　Laporan Keuangan
            </Link>
          </nav>

          <section className="lkp-judul mb-[10px] flex items-center gap-3 rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-4 py-[13px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:flex-wrap max-[720px]:p-[11px]">
            <div className="grid h-[52px] w-[52px] flex-none place-items-center rounded-[14px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[35px] text-(--public-primary) max-[720px]:h-[42px] max-[720px]:w-[42px] max-[720px]:text-[28px]">
              ▤
            </div>
            <div className="min-w-[180px] flex-1">
              <h2 className="m-0 text-[23px] font-[950] tracking-[-0.04em] text-(--public-text) max-[720px]:text-lg">
                Detail Laporan Keuangan Desa
              </h2>
              <p className="m-0 mt-[3px] text-xs text-(--public-text)/70">
                Laporan realisasi APBDes Tahun Anggaran {laporan.tahun}.
              </p>
            </div>
            <form
              className="flex items-center gap-[10px] border-l border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pl-[15px] print:hidden max-[720px]:w-full max-[720px]:border-l-0 max-[720px]:border-t max-[720px]:pt-[10px]"
              action="/transparansi/laporan-keuangan"
              method="get"
            >
              <label
                htmlFor="tahun-laporan"
                className="text-[11px] font-black whitespace-nowrap text-(--public-text) max-[720px]:flex-1"
              >
                Tahun Anggaran
              </label>
              <select
                id="tahun-laporan"
                name="tahun"
                defaultValue={String(laporan.tahun)}
                className="min-w-[90px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-3 py-[9px] text-xs font-extrabold text-(--public-text) max-[720px]:min-w-[75px]"
              >
                {(laporan.tersedia.length ? laporan.tersedia : [laporan.tahun]).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-3 py-[9px] text-[10px] font-black text-(--public-primary)"
              >
                Tampilkan
              </button>
            </form>
          </section>

          {hasData ? (
            <>
              <MetaLaporan laporan={laporan} dokumen={dokumen} />

              <MetrikLaporan
                laporan={laporan}
                totalPendapatan={totalPendapatan}
                totalBelanja={totalBelanja}
                realisasiBelanja={realisasiBelanja}
                sisaBelanjaTampil={sisaBelanjaTampil}
                serapan={serapan}
              />

              <div className="lkp-tubuh grid grid-cols-[minmax(0,1.55fr)_minmax(290px,1fr)] items-start gap-[11px] print:grid-cols-[1.5fr_1fr] max-[1000px]:grid-cols-[minmax(0,1.3fr)_minmax(260px,1fr)] max-[720px]:grid-cols-1">
                <div className="lkp-utama grid min-w-0 gap-[11px]">
                  <RealisasiApbdes laporan={laporan} />
                  <RincianBidang bidang={laporan.bidang} />
                  <DokumenTerkait dokumen={dokumen} />
                </div>

                <aside className="lkp-samping grid min-w-0 gap-[11px]">
                  <GrafikRealisasi
                    serapan={serapan}
                    realisasiBelanja={realisasiBelanja}
                    sisaBelanjaTampil={sisaBelanjaTampil}
                  />
                  <GrafikTriwulan
                    quarters={quarters}
                    maxQuarter={maxQuarter}
                    totalBelanja={totalBelanja}
                  />
                  <InfoLaporan
                    laporan={laporan}
                    dokumenCount={dokumen.length}
                    triwulan={triwulan}
                  />
                </aside>
              </div>
            </>
          ) : (
            <section className="grid justify-items-center rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-5 py-12 text-center">
              <span className="text-[40px] text-(--public-primary)">▤</span>
              <h2 className="my-[10px] mb-[5px] text-xl">Laporan Keuangan Belum Tersedia</h2>
              <p className="m-0 max-w-[500px] text-xs leading-[1.5] text-(--public-text)/70">
                Data laporan akan ditampilkan setelah pemerintah desa mengisi APBDes dan mencatat
                realisasi keuangan.
              </p>
              <Link
                href="/kontak"
                className="rounded-3xl bg-(--public-primary) px-[18px] py-[10px] text-[11px] font-[850] text-white"
              >
                Hubungi Pemerintah Desa
              </Link>
            </section>
          )}

          <section className="lkp-komit mt-[13px] flex items-center gap-[17px] rounded-[15px] border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent)_55%,color-mix(in_srgb,var(--public-primary)_12%,transparent))] px-[22px] py-[19px] print:break-inside-avoid max-[720px]:flex-col max-[720px]:items-start max-[720px]:p-[15px]">
            <span className="grid h-[58px] w-[58px] flex-none place-items-center rounded-[15px] border-4 border-white bg-[linear-gradient(145deg,var(--public-primary),var(--public-secondary))] text-4xl font-[950] text-white shadow-[0_4px_12px_rgb(69_32_162/0.2)]">
              ✓
            </span>
            <div className="flex-1">
              <h2 className="m-0 text-[19px] font-[950] text-(--public-text) max-[720px]:text-base">
                Transparansi untuk Masyarakat
              </h2>
              <p className="m-0 mt-[5px] text-[11px] leading-[1.5] text-(--public-text)/75">
                Laporan keuangan desa dapat diakses secara terbuka sebagai bentuk akuntabilitas
                pengelolaan keuangan desa.
              </p>
            </div>
            <Link
              href="/transparansi/apbdes"
              className="flex-none rounded-3xl border border-(--public-primary) bg-(--public-surface) px-[18px] py-[11px] text-center text-[10px] font-black text-(--public-primary) print:hidden max-[720px]:w-full"
            >
              Lihat Laporan Tahun Lainnya　→
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
