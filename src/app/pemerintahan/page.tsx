import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { daftarLembagaPublik } from "@/features/info-desa/pemerintahan/application/publik";
import {
  daftarAlbumGaleri,
  daftarFotoAlbum,
  daftarPerangkatPublik,
  daftarSliderBeranda,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { BpdSection, LembagaDesaSection, PerangkatDesaSection } from "./bagian-lembaga";
import { StrukturOrganisasi } from "./bagian-struktur";
import { TugasFungsiSection } from "./bagian-tugas";

export const metadata: Metadata = {
  title: "Pemerintahan Desa",
  description: "Struktur organisasi dan perangkat pemerintah desa.",
};
export const dynamic = "force-dynamic";

export default async function PemerintahanPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [perangkat, slides, albums, lembagaPublik] = await Promise.all([
    daftarPerangkatPublik(desa.id),
    daftarSliderBeranda(desa.id),
    daftarAlbumGaleri(desa.id),
    daftarLembagaPublik(desa.id),
  ]);
  const photoGroups = await Promise.all(
    albums
      .filter((album) => album.jumlahFoto > 0)
      .slice(0, 2)
      .map((album) => daftarFotoAlbum(desa.id, album.id)),
  );
  const galleryPhotos = photoGroups.flat();
  const heroImage =
    mediaUrl(slides[0]?.gambar, desa.id) ??
    (galleryPhotos[0] ? mediaUrl(galleryPhotos[0].gambar, desa.id) : null);
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const kepalaDesa = perangkat.find((item) =>
    item.jabatan?.toLocaleLowerCase("id-ID").includes("kepala desa"),
  );

  return (
    <main
      className="site min-h-screen overflow-hidden bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={logoUrl}
        activePath="/pemerintahan"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/pemerintahan"
        surface="profil"
      >
        <section
          className="relative min-h-[164px] overflow-hidden bg-(--public-primary) bg-[linear-gradient(120deg,var(--public-primary),var(--public-secondary))] bg-cover bg-[center_43%] text-white after:absolute after:-right-[4%] after:-bottom-[77px] after:-left-[4%] after:h-[112px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_72%,transparent),color-mix(in_srgb,var(--public-accent)_79%,transparent))] after:content-[''] max-[640px]:min-h-[150px]"
          style={
            heroImage
              ? {
                  backgroundImage: `linear-gradient(90deg,color-mix(in srgb, var(--public-primary) 95%, transparent) 0%,color-mix(in srgb, var(--public-primary) 79%, transparent) 48%,color-mix(in srgb, var(--public-primary) 26%, transparent) 100%),url("${heroImage}")`,
                }
              : undefined
          }
        >
          <div className="relative z-[1] mx-auto min-h-[164px] w-[min(1180px,calc(100%-84px))] pt-4 pb-6 max-[640px]:min-h-[150px] max-[640px]:w-[calc(100%-32px)] max-[640px]:pt-[13px] max-[640px]:pb-[23px]">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-[9px] text-[11px] text-white/90"
            >
              <Link href="/">Beranda</Link>
              <span>›</span>
              <span>Pemerintahan Desa</span>
            </nav>
            <h1 className="mb-[5px] mt-[11px] font-(--public-heading-font) text-[32px] font-black leading-[1.1] tracking-[-0.04em] max-[640px]:text-[27px]">
              Pemerintahan Desa
            </h1>
            <p className="m-0 max-w-[470px] text-[13px] leading-[1.45] text-white/95 max-[640px]:max-w-[310px] max-[640px]:text-[12px]">
              Struktur organisasi, perangkat desa, dan BPD.
            </p>
          </div>
        </section>

        <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[640px]:w-[calc(100%-24px)]">
          <div className="relative z-[2] -mt-[3px] grid grid-cols-[210px_minmax(0,1fr)] gap-[13px] max-[900px]:grid-cols-[175px_minmax(0,1fr)] max-[640px]:grid-cols-1 max-[640px]:gap-[9px]">
            <aside className="min-h-[350px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px_13px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:min-h-0 max-[640px]:p-[10px]">
              <h2 className="mb-[14px] flex items-center gap-[10px] font-(--public-heading-font) text-[16px] font-black max-[640px]:mb-[7px] max-[640px]:text-[14px]">
                <span className="text-[24px] text-(--public-primary)">♙</span> Pemerintahan Desa
              </h2>
              <a
                className="my-[3px] flex items-center gap-[10px] rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-primary) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
                href="#struktur"
              >
                <span className="w-5 text-center text-[17px] text-(--public-primary)">♧</span>
                Struktur Organisasi
              </a>
              <a
                className="my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
                href="#perangkat"
              >
                <span className="w-5 text-center text-[17px] text-(--public-text)">♙</span>Perangkat
                Desa
              </a>
              <a
                className="my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
                href="#bpd"
              >
                <span className="w-5 text-center text-[17px] text-(--public-text)">▣</span>BPD
              </a>
              <a
                className="my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
                href="#lembaga"
              >
                <span className="w-5 text-center text-[17px] text-(--public-text)">♧</span>Lembaga
                Desa
              </a>
              <a
                className="my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
                href="#tugas"
              >
                <span className="w-5 text-center text-[17px] text-(--public-text)">ⓘ</span>Tugas
                &amp; Fungsi
              </a>
            </aside>

            <StrukturOrganisasi perangkat={perangkat} kepalaDesa={kepalaDesa} desaId={desa.id} />
          </div>

          <PerangkatDesaSection perangkat={perangkat} desaId={desa.id} />
          <BpdSection lembaga={lembagaPublik} desaId={desa.id} />
          <LembagaDesaSection lembaga={lembagaPublik} desaId={desa.id} />
          <TugasFungsiSection />
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
