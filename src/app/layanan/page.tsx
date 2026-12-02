import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { daftarLayananDesaPublik } from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { listJenisSuratPublik } from "@/features/pelayanan-persuratan/surat/application/surat-publik-use-cases";
import { mediaUrl } from "@/lib/media-url";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { KatalogLayanan } from "./katalog-layanan-client";

export const metadata: Metadata = {
  title: "Katalog Layanan Desa",
  description: "Daftar layanan administrasi yang tersedia untuk warga desa.",
};
export const dynamic = "force-dynamic";

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function KatalogLayananPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [jenisSurat, layananDesa] = await Promise.all([
    listJenisSuratPublik(desa.id),
    daftarLayananDesaPublik(desa.id),
  ]);
  const location = locationLabel(desa);
  const logoUrl = mediaUrl(desa.logo, desa.id);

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
        <section className="overflow-hidden bg-[radial-gradient(ellipse_at_80%_28%,color-mix(in_srgb,var(--public-primary)_55%,transparent)_0,transparent_35%),linear-gradient(112deg,var(--public-primary),var(--public-secondary)_56%,var(--public-accent))] text-white">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-24px)]">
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
              <span>Katalog Layanan Desa</span>
            </nav>
            <div className="flex min-h-[190px] items-center justify-between gap-5 max-[640px]:min-h-[175px]">
              <div className="max-w-[570px] pt-[18px] pb-[26px] max-[640px]:max-w-[75%]">
                <span className="inline-block rounded-[20px] border border-white/20 bg-white/10 px-[11px] py-[5px] text-[10px] font-[850] tracking-[0.08em]">
                  PELAYANAN PUBLIK
                </span>
                <h1 className="my-[9px] mb-[7px] text-[clamp(30px,4vw,43px)] font-[950] tracking-[-0.045em] max-[640px]:text-[27px]">
                  Katalog Layanan Desa
                </h1>
                <p className="m-0 max-w-[520px] text-sm leading-[1.55] text-white/85 max-[640px]:text-xs">
                  Layanan administrasi yang tersedia di {desa.namaDesa ?? "desa"}.
                </p>
                <div className="mt-[15px] flex flex-wrap gap-[10px]">
                  <a
                    href="#daftar-layanan"
                    className="rounded-[9px] border border-white/50 bg-white px-[15px] py-[10px] text-[11px] font-black text-(--public-primary) max-[640px]:px-[10px] max-[640px]:py-2 max-[640px]:text-xs"
                  >
                    ▤　Jelajahi Layanan
                  </a>
                  <a
                    href="/layanan/surat"
                    className="rounded-[9px] border border-white/50 bg-white/10 px-[15px] py-[10px] text-[11px] font-black text-white max-[640px]:px-[10px] max-[640px]:py-2 max-[640px]:text-xs"
                  >
                    ▣　Panduan Layanan
                  </a>
                </div>
              </div>
              <div
                className="relative flex h-[170px] w-[310px] flex-none -rotate-4 items-center justify-center max-[640px]:w-[125px] max-[640px]:scale-[0.65] max-[640px]:origin-right max-[640px]:-mr-3"
                aria-hidden="true"
              >
                <div className="absolute left-[41%] top-2 z-[2] rounded-[7px] bg-(--public-primary) px-[14px] py-[5px] text-[11px] text-white">
                  ✓　✓　✓
                </div>
                <div className="grid h-[135px] w-[170px] gap-[11px] rounded-[15px] border-[5px] border-(--public-accent) bg-white px-[17px] py-[18px] shadow-[0_12px_25px_rgb(7_28_86/0.25)]">
                  <b className="text-[11px] text-slate-900">DAFTAR LAYANAN</b>
                  <i className="h-[7px] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)]" />
                  <i className="h-[7px] w-[83%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)]" />
                  <i className="h-[7px] w-[91%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)]" />
                  <i className="h-[7px] w-[65%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)]" />
                </div>
                <div className="absolute bottom-[15px] right-[34px] grid h-[55px] w-[55px] place-items-center rounded-full border-4 border-white bg-green-500 text-[31px] font-black text-white shadow-[0_5px_15px_rgb(7_28_86/0.25)]">
                  ✓
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] pt-[14px] pb-[30px] max-[640px]:w-[calc(100%-24px)]">
          <section
            className="mb-[13px] grid grid-cols-4 rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-2 py-[13px] shadow-[0_4px_14px_rgb(26_58_112/0.05)] max-[980px]:grid-cols-2 max-[980px]:gap-2 max-[640px]:px-1 max-[640px]:py-2"
            aria-label="Keunggulan layanan"
          >
            <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
              <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[25px] font-black text-(--public-primary) max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
                ϟ
              </span>
              <div className="grid gap-1">
                <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">
                  Mudah Diakses
                </b>
                <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
                  Informasi layanan tersedia dalam satu portal.
                </small>
              </div>
            </article>
            <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
              <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] text-[25px] font-black text-(--public-accent) max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
                ◷
              </span>
              <div className="grid gap-1">
                <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">
                  Informasi Jelas
                </b>
                <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
                  Kenali jenis layanan dan cara pengajuannya.
                </small>
              </div>
            </article>
            <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
              <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-green-100 text-[25px] font-black text-green-600 max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
                ✓
              </span>
              <div className="grid gap-1">
                <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">Transparan</b>
                <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
                  Persyaratan layanan dapat dibaca sebelum mengajukan.
                </small>
              </div>
            </article>
            <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
              <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-green-100 text-[25px] font-black text-green-600 max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
                ⌂
              </span>
              <div className="grid gap-1">
                <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">Layanan Desa</b>
                <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
                  Informasi resmi dari pemerintah desa.
                </small>
              </div>
            </article>
          </section>
          <KatalogLayanan
            layanan={[
              ...jenisSurat.map((item) => ({
                source: "surat" as const,
                id: item.id,
                nama: item.nama,
                kode: item.kode,
                klasifikasi: item.klasifikasi,
                butuhPenduduk: item.butuhPenduduk,
                masaBerlakuBulan: item.masaBerlakuBulan,
              })),
              ...layananDesa.map((item) => ({
                source: "desa" as const,
                id: item.id,
                nama: item.nama,
                kategori: item.kategori,
                deskripsi: item.deskripsi,
                persyaratan: item.persyaratan,
                estimasiHari: item.estimasiHari,
                biaya: item.biaya,
                metode: item.metode,
              })),
            ]}
          />
          <section className="mt-[13px] rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[17px]">
            <div className="mb-[13px] flex items-center gap-[10px]">
              <span className="grid h-[38px] w-[38px] flex-none place-items-center text-[30px] font-black text-(--public-primary)">
                ⌘
              </span>
              <div>
                <h2 className="m-0 text-xl font-[950] tracking-[-0.035em] text-(--public-text) max-[640px]:text-[17px]">
                  Alur Mengakses Layanan Desa
                </h2>
                <p className="m-0 mt-1 text-[10px] text-(--public-text)/70">
                  Langkah umum untuk mendapatkan informasi dan mengajukan layanan.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-[10px] max-[640px]:grid-cols-2">
              {[
                ["♙", "1. Pilih Layanan", "Temukan layanan sesuai kebutuhan Anda."],
                ["▤", "2. Baca Persyaratan", "Periksa ketentuan dan dokumen yang diperlukan."],
                ["✎", "3. Siapkan Data", "Lengkapi data dan dokumen pendukung."],
                ["✓", "4. Ajukan Layanan", "Masuk ke akun warga untuk pengajuan online."],
                ["⇩", "5. Pantau Proses", "Periksa informasi dan status melalui Area Warga."],
              ].map(([icon, title, description], index) => (
                <article
                  key={title}
                  className="grid justify-items-center gap-[6px] rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] px-[9px] py-3 text-center max-[640px]:last:col-[1/-1]"
                >
                  <span
                    className={
                      index === 2 || index === 3
                        ? "grid h-[43px] w-[43px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] text-2xl text-(--public-accent)"
                        : index === 4
                          ? "grid h-[43px] w-[43px] place-items-center rounded-full bg-green-100 text-2xl text-green-600"
                          : "grid h-[43px] w-[43px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-2xl text-(--public-primary)"
                    }
                  >
                    {icon}
                  </span>
                  <b className="text-[10px] text-(--public-text)">{title}</b>
                  <p className="m-0 text-[9px] leading-[1.45] text-(--public-text)/70">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>
          <section className="mt-[13px] flex items-center gap-4 rounded-[14px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary)_55%,var(--public-accent))] px-[22px] py-[17px] text-white max-[640px]:flex-col max-[640px]:items-start max-[640px]:p-[15px]">
            <div
              className="grid h-[65px] w-[74px] flex-none place-items-center rounded-xl border border-white/30 bg-white/10 text-[29px] max-[640px]:hidden"
              aria-hidden="true"
            >
              ▤　✓
            </div>
            <div className="flex-1">
              <h2 className="m-0 mb-[5px] text-[19px] font-[950]">Butuh Bantuan Layanan?</h2>
              <p className="m-0 max-w-[530px] text-[10px] leading-[1.5] text-white/85">
                Hubungi pemerintah desa jika membutuhkan informasi lebih lanjut mengenai layanan dan
                persyaratannya.
              </p>
            </div>
            <a
              href="/kontak"
              className="rounded-[9px] border border-white/60 bg-white px-[14px] py-[10px] text-center text-[10px] font-black text-(--public-primary) max-[640px]:w-full"
            >
              Hubungi Pemerintah Desa　→
            </a>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
