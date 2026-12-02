import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { daftarFaqSurat } from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { listJenisSuratPublik } from "@/features/pelayanan-persuratan/surat/application/surat-publik-use-cases";
import { mediaUrl } from "@/lib/media-url";
import { resolveTema } from "@/themes/registry";
import type { ThemeSuratData } from "@/themes/types";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";
import { LayananSuratOnline } from "./layanan-surat-client";

export const metadata: Metadata = { title: "Layanan Surat Online" };
export const dynamic = "force-dynamic";

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function LayananSuratPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [jenisSurat, faq] = await Promise.all([
    listJenisSuratPublik(desa.id),
    daftarFaqSurat(desa.id),
  ]);
  const location = locationLabel(desa);
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const jenisSuratKlien = jenisSurat.map((item) => ({
    id: item.id,
    nama: item.nama,
    kode: item.kode,
    klasifikasi: item.klasifikasi,
    butuhPenduduk: item.butuhPenduduk,
    masaBerlakuBulan: item.masaBerlakuBulan,
    satuanMasaBerlaku: item.satuanMasaBerlaku,
    lampiran: item.lampiran,
  }));
  const formulirSurat = (
    <LayananSuratOnline desa={desa.namaDesa ?? "desa"} faq={faq} jenisSurat={jenisSuratKlien} />
  );
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const SuratTema = definisiTema?.surat ?? null;
  const dataSurat: ThemeSuratData | null = SuratTema
    ? {
        villageName: desa.namaDesa ?? null,
        location,
        jenisSurat: jenisSuratKlien.map((item) => ({
          id: item.id,
          nama: item.nama,
          kode: item.kode,
          klasifikasi: item.klasifikasi ?? null,
          masaBerlakuBulan: item.masaBerlakuBulan,
          satuanMasaBerlaku: item.satuanMasaBerlaku ?? null,
          lampiran: item.lampiran,
        })),
        formulir: formulirSurat,
      }
    : null;

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/layanan" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/layanan"
        surface="layanan"
      >
        {SuratTema && dataSurat ? (
          <SuratTema {...dataSurat} />
        ) : (
          <>
            <section className="overflow-hidden bg-[radial-gradient(ellipse_at_80%_25%,color-mix(in_srgb,var(--public-secondary)_60%,transparent),transparent_35%),linear-gradient(112deg,var(--public-primary),color-mix(in_srgb,var(--public-primary)_75%,var(--public-secondary))_56%,var(--public-secondary))] text-white">
              <div className="mx-auto w-[min(1180px,calc(100%_-_40px))] max-sm:w-[calc(100%_-_24px)]">
                <nav
                  className="flex items-center gap-[9px] pt-[13px] text-[11px] text-white/80"
                  aria-label="Breadcrumb"
                >
                  <Link href="/" className="text-white">
                    Beranda
                  </Link>
                  <span>›</span>
                  <a href="/layanan" className="text-white">
                    Layanan
                  </a>
                  <span>›</span>
                  <span>Layanan Surat Online</span>
                </nav>
                <div className="flex min-h-[190px] items-center justify-between gap-5 max-sm:min-h-[175px]">
                  <div className="max-w-[620px] pt-[18px] pb-[26px] max-sm:max-w-[78%]">
                    <span className="inline-block rounded-[20px] border border-white/20 bg-white/10 px-[11px] py-[5px] text-[10px] font-extrabold tracking-[0.08em]">
                      PELAYANAN ADMINISTRASI DESA
                    </span>
                    <h1 className="mt-[9px] mb-[7px] text-[clamp(30px,4vw,43px)] font-black tracking-[-0.045em] max-sm:text-[27px]">
                      Layanan Surat Online
                    </h1>
                    <p className="m-0 max-w-[560px] text-sm leading-[1.55] text-white/90 max-sm:text-xs">
                      Pilih jenis surat, cek syarat, lalu ajukan lewat Area Warga.
                    </p>
                    <div className="mt-[15px] flex flex-wrap gap-[10px]">
                      <a
                        className="rounded-[9px] border border-white/45 bg-white px-[15px] py-[10px] text-[11px] font-black text-(--public-primary) max-sm:px-[10px] max-sm:py-2 max-sm:text-xs"
                        href="#pilih-surat"
                      >
                        ▤　Pilih Jenis Surat
                      </a>
                      <a
                        className="rounded-[9px] border border-white/45 bg-white/10 px-[15px] py-[10px] text-[11px] font-black text-white max-sm:px-[10px] max-sm:py-2 max-sm:text-xs"
                        href="/masuk"
                      >
                        ♙　Masuk / Daftar Akun　→
                      </a>
                    </div>
                  </div>
                  <div
                    className="relative grid h-[160px] w-[260px] flex-none -rotate-5 place-items-center max-sm:-mr-[10px] max-sm:w-[120px] max-sm:origin-right max-sm:scale-[0.62]"
                    aria-hidden="true"
                  >
                    <div className="grid h-[135px] w-[180px] gap-[10px] rounded-[14px] border-[5px] border-[color-mix(in_srgb,var(--public-secondary)_65%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_12px_25px_rgb(7_28_86/25%)]">
                      <b className="text-[11px] text-(--public-text)">FORMULIR SURAT</b>
                      <i className="h-[7px] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)]" />
                      <i className="h-[7px] w-[83%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)]" />
                      <i className="h-[7px] w-[91%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)]" />
                      <i className="h-[7px] w-[65%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)]" />
                      <span className="absolute right-[55px] bottom-[17px] grid h-[37px] w-[37px] place-items-center rounded-full bg-(--public-primary) text-[23px] font-black text-white">
                        ✓
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-[10px] grid h-[50px] w-[50px] place-items-center rounded-full border-4 border-white bg-(--public-primary) text-[28px] font-black text-white">
                      ✓
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="mx-auto w-[min(1180px,calc(100%_-_40px))] pt-[14px] pb-[30px] max-sm:w-[calc(100%_-_24px)]">
              <section className="mb-[13px] grid grid-cols-4 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-2 py-[13px] shadow-[0_4px_14px_rgb(26_58_112/5%)] max-sm:grid-cols-2 max-sm:gap-2 max-sm:px-1 max-sm:py-2">
                <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-sm:gap-[7px] max-sm:border-0 max-sm:p-[5px]">
                  <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[25px] font-black text-(--public-primary) max-sm:h-[33px] max-sm:w-[33px] max-sm:text-[19px]">
                    ϟ
                  </span>
                  <div className="grid gap-1">
                    <b className="text-[11px] max-sm:text-xs">Mudah</b>
                    <small className="text-[9px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-sm:text-xs">
                      Mulai pengajuan melalui Area Warga.
                    </small>
                  </div>
                </article>
                <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-sm:gap-[7px] max-sm:border-0 max-sm:p-[5px]">
                  <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[25px] font-black text-(--public-secondary) max-sm:h-[33px] max-sm:w-[33px] max-sm:text-[19px]">
                    ◷
                  </span>
                  <div className="grid gap-1">
                    <b className="text-[11px] max-sm:text-xs">Terarah</b>
                    <small className="text-[9px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-sm:text-xs">
                      Ikuti tahapan pengajuan yang tersedia.
                    </small>
                  </div>
                </article>
                <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-sm:gap-[7px] max-sm:border-0 max-sm:p-[5px]">
                  <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[25px] font-black text-(--public-accent) max-sm:h-[33px] max-sm:w-[33px] max-sm:text-[19px]">
                    ✓
                  </span>
                  <div className="grid gap-1">
                    <b className="text-[11px] max-sm:text-xs">Transparan</b>
                    <small className="text-[9px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-sm:text-xs">
                      Informasi proses dapat dipantau melalui akun.
                    </small>
                  </div>
                </article>
                <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-sm:gap-[7px] max-sm:border-0 max-sm:p-[5px]">
                  <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[25px] font-black text-(--public-accent) max-sm:h-[33px] max-sm:w-[33px] max-sm:text-[19px]">
                    ⌂
                  </span>
                  <div className="grid gap-1">
                    <b className="text-[11px] max-sm:text-xs">Layanan Desa</b>
                    <small className="text-[9px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-sm:text-xs">
                      Informasi layanan resmi desa.
                    </small>
                  </div>
                </article>
              </section>
              {formulirSurat}
            </div>
          </>
        )}
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
