import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { daftarLayananDesaPublik } from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { listJenisSuratPublik } from "@/features/pelayanan-persuratan/surat/application/surat-publik-use-cases";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { IsiLayanan } from "./isi-layanan";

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
        <IsiLayanan
          tata={resepTata(tema?.slug).layanan}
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
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
