import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarAlbumGaleri,
  daftarFotoAlbum,
  daftarSliderBeranda,
  profilDesaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { plainText } from "@/lib/plain-text";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Sejarah Desa",
  description: "Sejarah berdirinya desa dan perkembangannya.",
};
export const dynamic = "force-dynamic";

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function SejarahPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [profil, albums, slides] = await Promise.all([
    profilDesaPublik(desa.id),
    daftarAlbumGaleri(desa.id),
    daftarSliderBeranda(desa.id),
  ]);
  const activeAlbums = albums.filter((album) => album.jumlahFoto > 0);
  const photoGroups = await Promise.all(
    activeAlbums.slice(0, 4).map((album) => daftarFotoAlbum(desa.id, album.id)),
  );
  const archivePhotos = photoGroups.flat().slice(0, 4);
  const heroImage =
    mediaUrl(slides[0]?.gambar, desa.id) ??
    (archivePhotos[0] ? mediaUrl(archivePhotos[0].gambar, desa.id) : null);
  const storyImage = archivePhotos[0] ? mediaUrl(archivePhotos[0].gambar, desa.id) : null;
  const location = locationLabel(desa);
  const historyParagraphs = (profil?.sejarah ?? "")
    .split(/\r?\n|<br\s*\/?\s*>|<\/p>/i)
    .map((item) => plainText(item))
    .filter(Boolean);
  const historyMilestones = historyParagraphs
    .flatMap((paragraph) => {
      const years = [...paragraph.matchAll(/\b(18|19|20)\d{2}\b/g)].map((match) => match[0]);
      return [...new Set(years)].map((year) => ({ year, description: paragraph }));
    })
    .filter(
      (item, index, items) =>
        items.findIndex((candidate) => candidate.year === item.year) === index,
    )
    .sort((a, b) => Number(a.year) - Number(b.year));

  return (
    <main
      className="min-h-screen overflow-hidden bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={mediaUrl(desa.logo, desa.id)}
        activePath="/sejarah"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/sejarah"
        surface="profil"
      >
        <section
          className="relative min-h-[174px] overflow-hidden bg-(--public-primary) bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-primary)_95%,transparent)_0%,color-mix(in_srgb,var(--public-primary)_79%,transparent)_48%,color-mix(in_srgb,var(--public-primary)_26%,transparent)_100%),linear-gradient(130deg,var(--public-primary),var(--public-secondary))] bg-cover bg-[center_43%] text-white after:absolute after:-right-[3%] after:-bottom-[72px] after:-left-[3%] after:h-[112px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_66%,transparent),color-mix(in_srgb,var(--public-accent)_79%,transparent))] after:content-[''] max-[640px]:min-h-[170px]"
          style={
            heroImage
              ? {
                  backgroundImage: `linear-gradient(90deg,color-mix(in srgb, var(--public-primary) 94%, transparent) 0%,color-mix(in srgb, var(--public-primary) 79%, transparent) 48%,color-mix(in srgb, var(--public-primary) 26%, transparent) 100%),url("${heroImage}")`,
                }
              : undefined
          }
        >
          <div className="relative z-[1] m-auto flex min-h-[174px] w-[min(1180px,calc(100%_-_84px))] flex-col items-start py-4 pb-6 max-[640px]:min-h-[170px] max-[640px]:w-[calc(100%_-_32px)] max-[640px]:py-[14px] max-[640px]:pb-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-[9px] text-[11px] text-white/90"
            >
              <Link href="/" className="text-inherit no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/profil" className="text-inherit no-underline">
                Profil Desa
              </Link>
              <span>›</span>
              <span>Sejarah Desa</span>
            </nav>
            <p className="mt-[7px] text-[9px] font-extrabold tracking-[0.14em] text-white/70">
              JEJAK PERJALANAN DESA
            </p>
            <h1 className="mt-1 mb-[5px] text-[33px] leading-[1.1] font-black tracking-[-0.04em] max-[640px]:text-[28px]">
              Sejarah Desa
            </h1>
            <p className="m-0 max-w-[420px] text-[13px] leading-[1.45] text-white/95 max-[640px]:max-w-[270px] max-[640px]:text-[12px]">
              Riwayat dan tonggak penting desa.
            </p>
            <div className="absolute top-[18px] right-[29%] h-[140px] w-[220px] max-[900px]:right-[12%] max-[900px]:opacity-90 max-[640px]:top-[55px] max-[640px]:right-[2%] max-[640px]:h-[90px] max-[640px]:w-[130px] max-[640px]:opacity-50">
              {archivePhotos.slice(0, 2).map((photo, index) => {
                const src = mediaUrl(photo.gambar, desa.id);
                return src ? (
                  <div
                    className={
                      index === 0
                        ? "absolute top-[7px] left-0 z-[2] h-[119px] w-[174px] rotate-[-8deg] overflow-hidden rounded-[12px] border-[6px] border-[#fffaf0] bg-[#d9d0bd] p-[7px] shadow-[0_8px_18px_#071d4d55] max-[640px]:h-[76px] max-[640px]:w-[110px] max-[640px]:border-4 max-[640px]:p-[3px]"
                        : "absolute top-[25px] left-[70px] z-[1] h-[119px] w-[174px] rotate-[8deg] overflow-hidden rounded-[12px] border-[6px] border-[#fffaf0] bg-[#d9d0bd] p-[7px] shadow-[0_8px_18px_#071d4d55] max-[640px]:top-[12px] max-[640px]:left-10 max-[640px]:h-[76px] max-[640px]:w-[110px] max-[640px]:border-4 max-[640px]:p-[3px]"
                    }
                    key={photo.id}
                  >
                    <Image
                      src={src}
                      alt={photo.judul || "Dokumentasi desa"}
                      fill
                      unoptimized
                      sizes="180px"
                      className="object-cover sepia-[0.55] saturate-[0.7]"
                    />
                  </div>
                ) : null;
              })}
              {!archivePhotos.length ? (
                <div className="grid h-[110px] w-[170px] -rotate-7 place-items-center rounded-[12px] border-[7px] border-[#fffaf0] bg-[linear-gradient(135deg,#c9b99b,#766a58)] text-[12px] text-white">
                  Arsip foto desa
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <div
          data-tata={resepTata(tema?.slug).sejarah}
          className="sjr mx-auto w-[min(1180px,calc(100%_-_48px))] max-[640px]:w-[calc(100%_-_24px)]"
        >
          <nav
            className="sjr-nav relative z-[2] -mt-[2px] mb-[15px] grid grid-cols-4 gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface)/95 p-[10px] shadow-[0_5px_16px_#183e7914] max-[640px]:mb-[10px] max-[640px]:grid-cols-2 max-[640px]:gap-[5px] max-[640px]:p-[7px]"
            aria-label="Navigasi profil desa"
          >
            <Link
              href="/sejarah"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[10px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] p-2 text-[13px] font-extrabold text-white no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[25px] leading-none max-[640px]:text-[20px]">▱</span>Sejarah
              Desa
            </Link>
            <Link
              href="/visi-misi"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[10px] p-2 text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[25px] leading-none max-[640px]:text-[20px]">◎</span>Visi & Misi
            </Link>
            <Link
              href="/wilayah"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[10px] p-2 text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[25px] leading-none max-[640px]:text-[20px]">⌖</span>Wilayah
              Desa
            </Link>
            <Link
              href="/profil#potensi"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[10px] p-2 text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[25px] leading-none max-[640px]:text-[20px]">♧</span>Potensi
              Desa
            </Link>
          </nav>

          <div className="sjr-tubuh grid grid-cols-[minmax(0,1fr)_286px] items-start gap-[14px] max-[900px]:grid-cols-[minmax(0,1fr)_245px] max-[640px]:grid-cols-1 max-[640px]:gap-[10px]">
            <div className="sjr-utama grid min-w-0 gap-[13px]">
              <section className="sjr-cerita rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] px-[15px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[11px]">
                <h2 className="mb-3 flex items-center gap-3 text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="font-[Arial,sans-serif] text-[29px] leading-none font-medium text-(--public-accent)">
                    ▱
                  </span>{" "}
                  Sejarah Singkat {desa.namaDesa ?? "Desa"}
                </h2>
                <div className="sjr-cerita-isi grid grid-cols-2 items-start gap-[18px] max-[900px]:gap-3 max-[640px]:grid-cols-1 max-[640px]:gap-[10px]">
                  <div className="sjr-foto relative min-h-[220px] overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,#e4d8c1,#9d8c70)] max-[640px]:min-h-[165px]">
                    {storyImage ? (
                      <Image
                        src={storyImage}
                        alt={archivePhotos[0]?.judul || "Dokumentasi desa"}
                        fill
                        priority
                        unoptimized
                        sizes="(max-width: 700px) 100vw, 35vw"
                        className="object-cover sepia-[0.55] saturate-[0.72]"
                      />
                    ) : (
                      <div className="grid min-h-[220px] place-items-center p-3 text-center text-[11px] text-[#6d6b63] max-[640px]:min-h-[165px]">
                        Dokumentasi sejarah belum tersedia
                      </div>
                    )}
                  </div>
                  <div>
                    {historyParagraphs.length ? (
                      historyParagraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className="mb-[9px] text-[11px] leading-[1.55] text-(--public-text) max-[640px]:text-[12px]"
                        >
                          {paragraph}
                        </p>
                      ))
                    ) : (
                      <p className="mb-[9px] text-[11px] leading-[1.55] text-(--public-text)/60 max-[640px]:text-[12px]">
                        Riwayat sejarah desa belum dipublikasikan oleh pemerintah desa.
                      </p>
                    )}
                  </div>
                </div>
              </section>

              <section className="sjr-tonggak min-h-[310px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] px-[15px] shadow-[0_5px_16px_#1c40760e] max-[640px]:min-h-[190px] max-[640px]:p-[11px]">
                <h2 className="mb-3 flex items-center gap-3 text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="font-[Arial,sans-serif] text-[29px] leading-none font-medium text-(--public-accent)">
                    ⚑
                  </span>{" "}
                  Tonggak Sejarah Penting
                </h2>
                {historyMilestones.length ? (
                  <ol className="sjr-ol relative m-0 mt-[2px] grid list-none gap-0 pl-[15px] before:absolute before:top-[15px] before:bottom-4 before:left-[23px] before:w-[2px] before:bg-[linear-gradient(var(--public-primary),color-mix(in_srgb,var(--public-accent)_45%,transparent))] before:content-[''] max-[640px]:pl-[7px] max-[640px]:before:left-[15px]">
                    {historyMilestones.map((item, index) => (
                      <li
                        className="sjr-li relative grid min-h-[61px] grid-cols-[12px_82px_minmax(0,1fr)_54px] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] py-[5px] pr-[3px] last:border-b-0 max-[640px]:min-h-[58px] max-[640px]:grid-cols-[12px_62px_minmax(0,1fr)] max-[640px]:gap-2"
                        key={item.year}
                      >
                        <span
                          className="relative z-[1] h-[17px] w-[17px] rounded-full border-[3px] border-(--public-primary) bg-(--public-surface)"
                          aria-hidden="true"
                        />
                        <time className="grid min-h-[31px] place-items-center rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[7px] py-1 text-[16px] font-black text-(--public-accent) tabular-nums max-[640px]:text-[13px]">
                          {item.year}
                        </time>
                        <div className="min-w-0">
                          <strong className="mb-[2px] block text-[12px] font-black text-(--public-text)">
                            {index === 0 ? "Catatan awal perjalanan desa" : "Perkembangan desa"}
                          </strong>
                          <p className="m-0 line-clamp-2 overflow-hidden text-[10px] leading-[1.35] text-(--public-text) max-[640px]:text-[12px]">
                            {item.description}
                          </p>
                        </div>
                        <span
                          className={
                            (index + 1) % 3 === 2
                              ? "grid h-[45px] w-12 place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[27px] font-extrabold text-(--public-secondary) max-[640px]:hidden"
                              : (index + 1) % 3 === 0
                                ? "grid h-[45px] w-12 place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] text-[27px] font-extrabold text-(--public-accent) max-[640px]:hidden"
                                : "grid h-[45px] w-12 place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[27px] font-extrabold text-(--public-accent) max-[640px]:hidden"
                          }
                          aria-hidden="true"
                        >
                          {index === 0 ? "⌂" : index % 2 ? "⌁" : "♧"}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="flex min-h-[190px] items-center gap-[14px] rounded-[12px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[18px] max-[640px]:min-h-[120px] max-[640px]:p-3">
                    <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[26px] text-(--public-accent) max-[640px]:h-[38px] max-[640px]:w-[38px] max-[640px]:text-[20px]">
                      ◷
                    </span>
                    <div>
                      <strong className="text-[13px] max-[640px]:text-[12px]">
                        Jejak waktu dalam sejarah desa
                      </strong>
                      <p className="mt-[5px] max-w-[490px] text-[11px] leading-[1.5] text-(--public-text)/70 max-[640px]:text-[12px]">
                        Belum ada tahun yang tercantum pada narasi sejarah yang dipublikasikan.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>

            <aside className="sjr-samping grid min-w-0 gap-[13px] max-[640px]:row-start-1">
              <section className="sjr-menu rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] px-[15px] shadow-[0_5px_16px_#1c40760e] max-[640px]:hidden">
                <h2 className="mb-3 flex items-center gap-3 text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="text-[29px] leading-none text-(--public-accent)">♙</span> Profil
                  Desa
                </h2>
                <Link
                  href="/sejarah"
                  className="flex items-center gap-[10px] rounded-[9px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-accent) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">▱</span>
                  Sejarah Desa<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/visi-misi"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">◎</span>
                  Visi & Misi<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/wilayah"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">⌖</span>
                  Wilayah Desa<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/profil#potensi"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">♧</span>
                  Potensi Desa<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/pemerintahan"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">♧</span>
                  Struktur Organisasi<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/pemerintahan"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">♙</span>
                  Perangkat Desa<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/pemerintahan"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">♧</span>
                  Lembaga Desa<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
                <Link
                  href="/statistik"
                  className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[9px] text-[11px] font-extrabold text-(--public-text) no-underline last:border-0"
                >
                  <span className="w-[22px] text-center text-[20px] text-(--public-accent)">▦</span>
                  Demografi<b className="ml-auto text-[20px] font-medium">›</b>
                </Link>
              </section>
              <section className="sjr-kutip relative flex min-h-[245px] flex-col items-center justify-start overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) bg-[linear-gradient(160deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_8%,transparent))] p-[17px] px-[15px] text-center shadow-[0_5px_16px_#1c40760e] max-[640px]:min-h-[125px] max-[640px]:p-3">
                <span className="self-start font-[Georgia,serif] text-[54px] leading-[0.75] font-black text-(--public-accent) max-[640px]:text-[40px]">
                  “
                </span>
                <p className="relative z-[1] mt-[7px] font-[Georgia,serif] text-[18px] leading-[1.45] font-bold italic max-[640px]:mt-0 max-[640px]:max-w-[340px] max-[640px]:text-[14px]">
                  Setiap desa memiliki cerita. Sejarah {desa.namaDesa ?? "desa"} adalah bagian dari
                  identitas dan kebanggaan bersama.
                </p>
                <div
                  className="absolute inset-x-0 bottom-0 h-[76px] overflow-hidden bg-[linear-gradient(180deg,color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_22%,var(--public-surface)))] before:absolute before:-right-[10%] before:bottom-5 before:-left-[10%] before:h-[70px] before:rounded-[50%_50%_0_0] before:bg-[color-mix(in_srgb,var(--public-primary)_28%,var(--public-surface))] before:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-8 after:bg-[color-mix(in_srgb,var(--public-primary)_36%,var(--public-surface))] after:[clip-path:polygon(0_80%,14%_40%,24%_75%,39%_20%,53%_76%,70%_35%,84%_80%,100%_40%,100%_100%,0_100%)] after:content-[''] max-[640px]:h-[45px]"
                  aria-hidden="true"
                >
                  <i className="absolute bottom-[10px] left-[20%] h-[42px] w-[2px] bg-[color-mix(in_srgb,var(--public-primary)_50%,var(--public-surface))] before:absolute before:-top-[5px] before:-left-[17px] before:h-6 before:w-[35px] before:rotate-[15deg] before:rounded-[100%_0_100%_0] before:bg-[color-mix(in_srgb,var(--public-primary)_50%,var(--public-surface))] before:content-['']" />
                  <i className="absolute bottom-[10px] left-[74%] h-[53px] w-[2px] bg-[color-mix(in_srgb,var(--public-primary)_50%,var(--public-surface))] before:absolute before:-top-[5px] before:-left-[17px] before:h-6 before:w-[35px] before:rotate-[15deg] before:rounded-[100%_0_100%_0] before:bg-[color-mix(in_srgb,var(--public-primary)_50%,var(--public-surface))] before:content-['']" />
                  <i className="absolute bottom-[10px] left-[88%] h-[36px] w-[2px] bg-[color-mix(in_srgb,var(--public-primary)_50%,var(--public-surface))] before:absolute before:-top-[5px] before:-left-[17px] before:h-6 before:w-[35px] before:rotate-[15deg] before:rounded-[100%_0_100%_0] before:bg-[color-mix(in_srgb,var(--public-primary)_50%,var(--public-surface))] before:content-['']" />
                </div>
              </section>
            </aside>
          </div>

          <section className="sjr-dok mt-[14px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] px-[15px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[11px]">
            <div className="mb-3 flex items-center justify-between gap-[10px] max-[640px]:items-start">
              <h2 className="flex items-center gap-3 text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                <span className="font-[Arial,sans-serif] text-[29px] leading-none font-medium text-(--public-accent)">
                  ▧
                </span>{" "}
                Dokumentasi Sejarah
              </h2>
              <Link
                href="/galeri"
                className="text-[11px] font-extrabold whitespace-nowrap text-(--public-accent) no-underline max-[640px]:text-[12px]"
              >
                Lihat Semua Foto　→
              </Link>
            </div>
            {archivePhotos.length ? (
              <div className="grid grid-cols-4 gap-[10px] max-[640px]:grid-cols-2 max-[640px]:gap-[7px]">
                {archivePhotos.map((photo) => {
                  const src = mediaUrl(photo.gambar, desa.id);
                  return src ? (
                    <Link
                      href="/galeri"
                      key={photo.id}
                      className="group relative block min-h-[132px] overflow-hidden rounded-[10px] bg-[#e8e1d2] max-[640px]:min-h-[105px]"
                    >
                      <Image
                        src={src}
                        alt={photo.judul || photo.keterangan || "Dokumentasi desa"}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover sepia-[0.2] saturate-[0.8] transition-transform duration-200 group-hover:scale-[1.04]"
                      />
                    </Link>
                  ) : null;
                })}
              </div>
            ) : (
              <div className="rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[22px] text-center text-[11px] text-(--public-text)/70">
                Foto dokumentasi belum dipublikasikan di galeri desa.
              </div>
            )}
          </section>

          <section className="sjr-ajak my-[14px] mb-[26px] grid grid-cols-[130px_minmax(0,1fr)_auto] items-center gap-4 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(105deg,color-mix(in_srgb,var(--public-primary)_16%,transparent),color-mix(in_srgb,var(--public-primary)_5%,transparent)_54%,color-mix(in_srgb,var(--public-accent)_14%,transparent))] px-[18px] py-[15px] shadow-[0_5px_14px_#3e2a8510] max-[900px]:grid-cols-[90px_1fr] max-[640px]:my-[10px] max-[640px]:mb-[18px] max-[640px]:grid-cols-[55px_1fr] max-[640px]:gap-[10px] max-[640px]:p-[11px]">
            <div
              className="relative grid h-[76px] w-[100px] rotate-[-7deg] place-items-center rounded-[15px] bg-[linear-gradient(145deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_16%,transparent))] text-[50px] text-(--public-accent) shadow-[0_4px_12px_#4e39a322] max-[640px]:h-12 max-[640px]:w-[50px] max-[640px]:text-[30px]"
              aria-hidden="true"
            >
              <span>▧</span>
              <b className="absolute -right-2 -bottom-2 grid h-[42px] w-[42px] place-items-center rounded-full border-4 border-(--public-surface) bg-(--public-primary) text-[21px] text-white max-[640px]:h-7 max-[640px]:w-7 max-[640px]:text-[14px]">
                ◷
              </b>
            </div>
            <div>
              <h2 className="mb-[5px] text-[20px] font-black tracking-[-0.035em] max-[640px]:text-[14px]">
                Kenali Lebih Dekat Sejarah Desa Kita
              </h2>
              <p className="m-0 text-[12px] leading-[1.5] text-(--public-text)">
                Telusuri perjalanan panjang {desa.namaDesa ?? "desa"} dari masa ke masa, sebagai
                bagian dari identitas dan kebanggaan bersama.
              </p>
            </div>
            <Link
              href="/galeri"
              className="rounded-[30px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-[18px] py-3 text-[11px] font-black whitespace-nowrap text-white no-underline max-[900px]:col-start-2 max-[900px]:justify-self-start max-[640px]:px-3 max-[640px]:py-[9px] max-[640px]:text-[12px]"
            >
              Galeri Dokumentasi Sejarah　→
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={mediaUrl(desa.logo, desa.id)} />
    </main>
  );
}
