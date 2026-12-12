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
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { IsiPemerintahan } from "./isi-pemerintahan";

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

        <IsiPemerintahan
          tata={resepTata(tema?.slug).pemerintahan}
          perangkat={perangkat}
          kepalaDesa={kepalaDesa}
          lembaga={lembagaPublik}
          desaId={desa.id}
        />
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
