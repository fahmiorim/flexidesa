import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { getPembangunanPublik } from "@/features/pembangunan-aset/pembangunan/application/use-cases";
import {
  formatAnggaran,
  statusPembangunanLabel,
} from "@/features/pembangunan-aset/pembangunan/domain/pembangunan";
import { mediaUrl } from "@/lib/media-url";
import { resolveTema } from "@/themes/registry";
import { opsiAngka, validasiOpsiTenant } from "@/themes/types";

import { FotoTema } from "../foto-tema";
import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Pembangunan Desa",
  description: "Proyek pembangunan desa beserta anggaran dan status pelaksanaannya.",
};
export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<{ tahun?: string; page?: string }> };
function lokasi(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}
export default async function PembangunanPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const raw = Number(params.tahun);
  const tahun = Number.isInteger(raw) && raw >= 2000 && raw <= 2100 ? raw : null;
  const data = await getPembangunanPublik(tahun);
  const tema = await muatTemaPublik(desa.id);
  const opsiTema = tema
    ? validasiOpsiTenant(resolveTema(tema.slug, tema.versi)?.opsi ?? [], tema.templateOptions)
    : {};
  const perHalaman = opsiAngka(opsiTema, "jumlah_pembangunan_perhalaman", 10);
  // Page-size tema menjadi batas per halaman; sisa data tetap terjangkau
  // melalui navigasi halaman berikutnya.
  const totalHalaman = Math.max(1, Math.ceil(data.rows.length / perHalaman));
  const halamanDiminta = Number(params.page);
  const halaman =
    Number.isInteger(halamanDiminta) && halamanDiminta > 0
      ? Math.min(halamanDiminta, totalHalaman)
      : 1;
  const rows = data.rows.slice((halaman - 1) * perHalaman, halaman * perHalaman);
  const tautanHalaman = (n: number) => {
    const q = new URLSearchParams();
    if (tahun) q.set("tahun", String(tahun));
    if (n > 1) q.set("page", String(n));
    const s = q.toString();
    return s ? `/pembangunan?${s}` : "/pembangunan";
  };
  const logoUrl = mediaUrl(desa.logo, desa.id);
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={lokasi(desa)}
        logoUrl={logoUrl}
        activePath="/pembangunan"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={lokasi(desa)}
        activePath="/pembangunan"
        surface="data"
      >
        <section className="bg-[linear-gradient(120deg,var(--public-primary),var(--public-secondary))] py-[48px] pb-[58px] text-white max-[600px]:py-8 max-[600px]:pb-[50px]">
          <div className="mx-auto w-[min(1160px,calc(100%-40px))] max-[600px]:w-[min(100%-28px,1160px)]">
            <nav className="mb-[30px] flex items-center gap-[10px] text-[12px] text-white/80">
              <Link href="/" className="text-white no-underline">
                Beranda
              </Link>
              <span>›</span>
              <span>Pembangunan Desa</span>
            </nav>
            <span className="inline-block text-[11px] font-[850] tracking-[0.13em] text-white/80">
              TRANSPARANSI PEMBANGUNAN
            </span>
            <h1 className="my-3 max-w-[760px] text-[clamp(30px,4vw,46px)] leading-[1.12] tracking-[-0.04em]">
              Pembangunan Desa {desa.namaDesa ?? ""}
            </h1>
            <p className="m-0 max-w-[720px] text-[15px] leading-[1.7] text-white/85">
              Program, anggaran, progres, dan dokumentasi pembangunan.
            </p>
          </div>
        </section>
        <div className="mx-auto w-[min(1160px,calc(100%-40px))] max-[600px]:w-[min(100%-28px,1160px)]">
          <section className="relative -mt-6 grid grid-cols-[repeat(4,1fr)] gap-3 max-[850px]:grid-cols-2">
            <article className="grid gap-[7px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[18px] shadow-[0_8px_25px_color-mix(in_srgb,var(--public-text)_8%,transparent)]">
              <span className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Total Kegiatan
              </span>
              <strong className="text-[22px] text-(--public-primary)">
                {data.ringkasan.total}
              </strong>
            </article>
            <article className="grid gap-[7px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[18px] shadow-[0_8px_25px_color-mix(in_srgb,var(--public-text)_8%,transparent)]">
              <span className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Selesai
              </span>
              <strong className="text-[22px] text-(--public-primary)">
                {data.ringkasan.selesai}
              </strong>
            </article>
            <article className="grid gap-[7px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[18px] shadow-[0_8px_25px_color-mix(in_srgb,var(--public-text)_8%,transparent)]">
              <span className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Berjalan
              </span>
              <strong className="text-[22px] text-(--public-primary)">
                {data.ringkasan.berjalan}
              </strong>
            </article>
            <article className="grid gap-[7px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[18px] shadow-[0_8px_25px_color-mix(in_srgb,var(--public-text)_8%,transparent)]">
              <span className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Total Anggaran
              </span>
              <strong className="text-[22px] text-(--public-primary)">
                {formatAnggaran(data.ringkasan.totalAnggaran)}
              </strong>
            </article>
          </section>
          <section className="mt-9 mb-[18px] flex items-end justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
            <div>
              <span className="inline-block text-[11px] font-[850] tracking-[0.13em] text-(--public-accent)">
                PROGRAM DESA
              </span>
              <h2 className="my-[6px] text-[24px] tracking-[-0.03em]">Daftar Pembangunan</h2>
              <p className="m-0 text-[13px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Pilih kegiatan untuk melihat detail dan dokumentasi pelaksanaan.
              </p>
            </div>
            <form className="flex items-center gap-2 max-[600px]:w-full max-[600px]:flex-wrap">
              <label
                htmlFor="tahun"
                className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]"
              >
                Tahun anggaran
              </label>
              <select
                id="tahun"
                name="tahun"
                defaultValue={tahun ?? ""}
                className="rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-3 py-[9px] text-[12px] text-(--public-text)"
              >
                <option value="">Semua tahun</option>
                {data.tahunList.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-[9px] border border-(--public-primary) bg-(--public-primary) px-3 py-[9px] text-[12px] font-[750] text-white"
              >
                Tampilkan
              </button>
            </form>
          </section>
          {rows.length ? (
            <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[18px] max-[850px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[600px]:grid-cols-1">
              {rows.map((row) => (
                <article
                  className="overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_5px_18px_color-mix(in_srgb,var(--public-text)_6%,transparent)]"
                  key={row.id}
                >
                  <div className="relative grid h-[165px] place-items-center bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_14%,var(--public-surface)),color-mix(in_srgb,var(--public-secondary)_12%,var(--public-surface))_55%,color-mix(in_srgb,var(--public-accent)_14%,var(--public-surface)))]">
                    <FotoTema
                      villageId={desa.id}
                      opsi={opsiTema}
                      alt={`Ilustrasi ${row.judul}`}
                      height={200}
                      width={360}
                      fallback={
                        <div className="text-[12px] font-black tracking-[0.15em] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                          PEMBANGUNAN DESA
                        </div>
                      }
                    />
                    <span className="absolute top-3 right-3 inline-block rounded-[30px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[10px] py-[5px] text-[11px] font-extrabold text-(--public-primary)">
                      {statusPembangunanLabel(row.status)}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between gap-2 text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      <span>{row.tahunAnggaran}</span>
                      <span>
                        {row.lokasi ?? "Lokasi belum diisi"}
                        {row.latitude !== null && row.longitude !== null ? (
                          <a
                            href={
                              "https://www.openstreetmap.org/?mlat=" +
                              row.latitude +
                              "&mlon=" +
                              row.longitude +
                              "#map=16/" +
                              row.latitude +
                              "/" +
                              row.longitude
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            {" "}
                            · Peta ↗
                          </a>
                        ) : null}
                      </span>
                    </div>
                    <h3 className="mt-3 mb-[7px] text-[18px] leading-[1.3]">
                      <Link
                        href={"/pembangunan/" + encodeURIComponent(row.slug)}
                        className="text-(--public-text) no-underline hover:text-(--public-accent)"
                      >
                        {row.judul}
                      </Link>
                    </h3>
                    <p className="mb-[15px] min-h-[42px] text-[12px] leading-[1.6] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                      {(row.deskripsi ?? "Informasi kegiatan pembangunan desa.")
                        .replace(/<[^>]*>/g, " ")
                        .slice(0, 150)}
                    </p>
                    <div className="mt-3 mb-[7px] flex justify-between gap-3 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                      <span>Progres pekerjaan</span>
                      <b className="text-(--public-text)">{row.progres}%</b>
                    </div>
                    <div className="h-[9px] overflow-hidden rounded-[30px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)]">
                      <i
                        style={{ width: row.progres + "%" }}
                        className="block h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--public-primary),var(--public-accent))]"
                      />
                    </div>
                    <div className="mt-[15px] flex items-center justify-between gap-[10px] border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] pt-3 text-[12px]">
                      <span className="font-extrabold">{formatAnggaran(row.anggaran)}</span>
                      <Link
                        href={"/pembangunan/" + encodeURIComponent(row.slug)}
                        className="font-extrabold text-(--public-primary) no-underline"
                      >
                        Lihat detail →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-(--public-radius) border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-(--public-surface) p-7 text-center text-[13px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              Belum ada data pembangunan yang dipublikasikan untuk periode ini.
            </p>
          )}
          {totalHalaman > 1 ? (
            <nav
              aria-label="Navigasi halaman pembangunan"
              className="mt-6 flex items-center justify-between gap-4 border-t border-[color-mix(in_srgb,currentColor_12%,transparent)] pt-4 text-[0.9rem]"
            >
              {halaman > 1 ? (
                <Link href={tautanHalaman(halaman - 1)} className="font-semibold">
                  ← Sebelumnya
                </Link>
              ) : (
                <span />
              )}
              <span>
                Halaman {halaman} dari {totalHalaman}
              </span>
              {halaman < totalHalaman ? (
                <Link href={tautanHalaman(halaman + 1)} className="font-semibold">
                  Berikutnya →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          ) : null}
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={lokasi(desa)} logoUrl={logoUrl} />
    </main>
  );
}
