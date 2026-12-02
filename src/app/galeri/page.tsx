import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarAlbumGaleri,
  daftarFotoAlbum,
  daftarVideoGaleriPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { resolveTema } from "@/themes/registry";
import { validasiOpsiTenant, type ThemeGaleriData } from "@/themes/types";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Galeri Desa",
  description: "Dokumentasi foto kegiatan dan potret desa.",
};
export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<{ q?: string; tipe?: string; kategori?: string }> };

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}
function dateLabel(value: Date | null) {
  if (!value) return null;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(value);
}

export default async function GaleriPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const query = (params.q ?? "").trim().slice(0, 80);
  const type =
    params.tipe === "foto" || params.tipe === "album" || params.tipe === "video"
      ? params.tipe
      : "semua";
  const [allAlbums, videos] = await Promise.all([
    daftarAlbumGaleri(desa.id, query || undefined),
    daftarVideoGaleriPublik(desa.id, 8),
  ]);
  const category = (params.kategori ?? "").trim().slice(0, 80);
  const albums = category ? allAlbums.filter((album) => album.kategori === category) : allAlbums;
  const categoryRows = [
    ...new Set(
      allAlbums.map((album) => album.kategori).filter((value): value is string => Boolean(value)),
    ),
  ].map((name) => ({
    name,
    count: allAlbums.filter((album) => album.kategori === name).length,
  }));
  const photoAlbums = albums.filter((album) => album.jumlahFoto > 0);
  const photoRows = await Promise.all(
    photoAlbums
      .slice(0, 12)
      .map(async (album) => ({ album, photos: await daftarFotoAlbum(desa.id, album.id) })),
  );
  const photos = photoRows
    .flatMap(({ album, photos }) =>
      photos.map((photo) => ({ ...photo, albumSlug: album.slug, albumNama: album.nama })),
    )
    .slice(0, 12);
  const totalFoto = albums.reduce((sum, album) => sum + album.jumlahFoto, 0);
  const logoUrl = desa.logo ? mediaUrl(desa.logo, desa.id) : null;
  const location = locationLabel(desa);
  const heroAlbum = albums.find((album) => mediaUrl(album.sampul, desa.id)) ?? albums[0] ?? null;
  const tema = await muatTemaPublik(desa.id);
  const opsiTema = tema
    ? validasiOpsiTenant(resolveTema(tema.slug, tema.versi)?.opsi ?? [], tema.templateOptions)
    : {};
  const fotoFallback =
    typeof opsiTema.foto_tidak_tersedia === "string" ? opsiTema.foto_tidak_tersedia : null;
  const heroCover =
    (heroAlbum ? mediaUrl(heroAlbum.sampul, desa.id) : null) ?? mediaUrl(fotoFallback, desa.id);
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const GaleriTema = definisiTema?.galeri ?? null;
  const dataGaleri: ThemeGaleriData | null = GaleriTema
    ? {
        villageName: desa.namaDesa ?? null,
        location,
        query,
        tipe: type,
        kategori: category,
        heroCoverUrl: heroCover ?? null,
        album: albums.map((album) => ({
          id: album.id,
          slug: album.slug,
          nama: album.nama,
          kategori: album.kategori ?? null,
          jumlahFoto: album.jumlahFoto,
          sampulUrl: mediaUrl(album.sampul, desa.id),
          tanggal: dateLabel(album.publishedAt),
        })),
        kategoriDaftar: categoryRows.map((row) => ({ nama: row.name, jumlah: row.count })),
        foto: photos.map((photo) => ({
          id: photo.id,
          url: mediaUrl(photo.gambar, desa.id),
          judul: photo.judul || photo.albumNama,
          albumSlug: photo.albumSlug,
          albumNama: photo.albumNama,
        })),
        totalFoto,
        video: videos.map((video) => ({
          id: video.id,
          judul: video.judul,
          url: video.url,
          keterangan: video.keterangan ?? null,
          provider: video.provider,
          tanggal: dateLabel(video.publishedAt),
        })),
      }
    : null;

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/galeri" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/galeri"
        surface="media"
      >
        {GaleriTema && dataGaleri ? (
          <GaleriTema {...dataGaleri} />
        ) : (
          <>
            <section className="relative overflow-hidden bg-linear-110 from-(--public-primary) to-(--public-secondary) text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-3%] -bottom-[55px] h-[83px] -rotate-2 rounded-[50%_50%_0_0] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))]"
              />
              <div className="relative z-[1] mx-auto min-h-[170px] w-[min(1180px,calc(100%-84px))] pt-[15px] pb-[27px] max-md:min-h-[150px] max-md:w-[calc(100%-32px)]">
                <nav aria-label="Breadcrumb" className="flex gap-[9px] text-[11px] text-white/85">
                  <Link href="/">Beranda</Link>
                  <span>›</span>
                  <span>Galeri</span>
                </nav>
                <h1 className="mt-[13px] mb-[5px] text-[32px] font-black tracking-[-0.04em] max-md:text-[25px]">
                  Galeri Desa
                </h1>
                <p className="m-0 max-w-[380px] text-[13px] leading-[1.5] text-white/90 max-md:max-w-[240px] max-md:text-[12px]">
                  Dokumentasi kegiatan, pembangunan, dan potensi {desa.namaDesa ?? "desa"}.
                </p>
                {heroCover ? (
                  <div className="absolute top-[8px] right-[22%] h-[142px] w-[185px] rotate-[-7deg] overflow-hidden rounded-[18px] border-[6px] border-(--public-surface) bg-(--public-surface) shadow-[0_10px_25px_rgb(0_29_76/0.33)] max-md:top-[68px] max-md:right-[1%] max-md:h-[64px] max-md:w-[76px] max-md:opacity-70">
                    <Image
                      src={heroCover}
                      alt=""
                      fill
                      sizes="(max-width: 700px) 35vw, 280px"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="absolute top-[18px] right-[25%] grid h-[120px] w-[140px] rotate-[-7deg] place-items-center rounded-[18px] bg-(--public-surface) text-[70px] text-(--public-primary) max-md:top-[68px] max-md:right-[1%] max-md:h-[64px] max-md:w-[76px] max-md:opacity-70">
                    ▧
                  </div>
                )}
              </div>
            </section>
            <div className="mx-auto w-[min(1180px,calc(100%-36px))] max-md:w-[calc(100%-22px)]">
              <nav
                className="relative z-[2] my-[10px] grid grid-cols-4 gap-[5px] rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_4px_13px_rgb(36_69_121/0.06)] max-md:grid-cols-2"
                aria-label="Jenis galeri"
              >
                <Link
                  href="/galeri"
                  aria-current={type === "semua" ? "page" : undefined}
                  className={
                    type === "semua"
                      ? "flex min-h-[44px] items-center justify-center rounded-[10px] bg-linear-110 from-(--public-primary) to-(--public-secondary) text-[12px] font-black text-white no-underline"
                      : "flex min-h-[44px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-black text-(--public-text) no-underline"
                  }
                >
                  ▧　Semua Galeri
                </Link>
                <Link
                  href="/galeri?tipe=foto"
                  aria-current={type === "foto" ? "page" : undefined}
                  className={
                    type === "foto"
                      ? "flex min-h-[44px] items-center justify-center rounded-[10px] bg-linear-110 from-(--public-primary) to-(--public-secondary) text-[12px] font-black text-white no-underline"
                      : "flex min-h-[44px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-black text-(--public-text) no-underline"
                  }
                >
                  ▣　Foto
                </Link>
                <Link
                  href="/galeri?tipe=video"
                  aria-current={type === "video" ? "page" : undefined}
                  className={
                    type === "video"
                      ? "flex min-h-[44px] items-center justify-center rounded-[10px] bg-linear-110 from-(--public-primary) to-(--public-secondary) text-[12px] font-black text-white no-underline"
                      : "flex min-h-[44px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-black text-(--public-text) no-underline"
                  }
                >
                  ▷　Video
                </Link>
                <Link
                  href="/galeri?tipe=album"
                  aria-current={type === "album" ? "page" : undefined}
                  className={
                    type === "album"
                      ? "flex min-h-[44px] items-center justify-center rounded-[10px] bg-linear-110 from-(--public-primary) to-(--public-secondary) text-[12px] font-black text-white no-underline"
                      : "flex min-h-[44px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-black text-(--public-text) no-underline"
                  }
                >
                  ▱　Album
                </Link>
              </nav>
              <div className="my-[10px] mb-[20px] grid grid-cols-[minmax(0,1.85fr)_minmax(275px,0.9fr)] items-start gap-[10px] max-[950px]:grid-cols-1">
                <div className="grid min-w-0 gap-[12px]">
                  {type === "video" ? (
                    <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_rgb(36_69_121/0.05)] max-md:p-[10px]">
                      <div className="mb-[12px] flex items-center justify-between gap-[10px]">
                        <div>
                          <h2 className="m-0 text-[18px] font-black tracking-[-0.04em] max-md:text-[15px]">
                            ▷　Video Kegiatan
                          </h2>
                          <p className="mt-[4px] mb-0 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-md:text-[12px]">
                            Video kegiatan yang dipublikasikan oleh pemerintah desa.
                          </p>
                        </div>
                        <span className="flex-none rounded-[20px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[9px] py-[5px] text-[10px] font-black text-(--public-primary)">
                          {videos.length} Video
                        </span>
                      </div>
                      {videos.length ? (
                        <div className="grid grid-cols-2 gap-[12px] max-md:grid-cols-1">
                          {videos.map((video) => (
                            <article
                              className="overflow-hidden rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[9px]"
                              key={video.id}
                            >
                              <iframe
                                src={video.url}
                                title={video.judul}
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="block aspect-video w-full rounded-[8px] border-0 bg-black"
                              />
                              <h3 className="mx-[2px] mt-[9px] mb-[4px] text-[13px] font-black">
                                {video.judul}
                              </h3>
                              <p className="mx-[2px] mb-[6px] text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                                {video.keterangan ?? "Video kegiatan desa."}
                              </p>
                              {video.publishedAt ? (
                                <small className="ml-[2px] text-[9px] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                                  {dateLabel(video.publishedAt)}
                                </small>
                              ) : null}
                            </article>
                          ))}
                        </div>
                      ) : (
                        <div className="grid justify-items-center px-[14px] py-[28px] text-center">
                          <span className="text-[32px] text-(--public-primary)">▷</span>
                          <h3 className="my-[8px] text-[14px]">Video belum tersedia</h3>
                          <p className="m-0 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                            Video akan ditampilkan setelah ditambahkan dan dipublikasikan melalui
                            Admin Desa.
                          </p>
                        </div>
                      )}
                    </section>
                  ) : null}
                  {type !== "foto" && type !== "video" ? (
                    <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_rgb(36_69_121/0.05)] max-md:p-[10px]">
                      <div className="mb-[12px] flex items-center justify-between gap-[10px]">
                        <div>
                          <h2 className="m-0 text-[18px] font-black tracking-[-0.04em] max-md:text-[15px]">
                            ▱　Album Kegiatan Desa
                          </h2>
                          <p className="mt-[4px] mb-0 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-md:text-[12px]">
                            Kumpulan dokumentasi kegiatan dan program di {desa.namaDesa ?? "desa"}.
                          </p>
                        </div>
                        <span className="flex-none rounded-[20px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[9px] py-[5px] text-[10px] font-black text-(--public-primary)">
                          {albums.length} Album
                        </span>
                      </div>
                      {albums.length ? (
                        <div className="grid grid-cols-4 gap-[9px] max-md:grid-cols-2">
                          {albums.slice(0, 8).map((album) => {
                            const cover = mediaUrl(album.sampul, desa.id);
                            return (
                              <Link
                                className="overflow-hidden rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) text-(--public-text) no-underline shadow-[0_3px_8px_rgb(27_55_100/0.06)]"
                                href={"/galeri/" + encodeURIComponent(album.slug)}
                                key={album.id}
                              >
                                <div className="relative grid min-h-[128px] place-items-center overflow-hidden bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[35px] text-(--public-primary) max-md:min-h-[115px]">
                                  {cover ? (
                                    <Image
                                      src={cover}
                                      alt={album.nama}
                                      fill
                                      sizes="(max-width: 680px) 45vw, 180px"
                                      unoptimized
                                      className="object-cover"
                                    />
                                  ) : (
                                    <span>▧</span>
                                  )}
                                  <b className="absolute right-[6px] bottom-[6px] rounded-[7px] bg-black/85 px-[7px] py-[4px] text-[9px] text-white">
                                    ▣ {album.jumlahFoto} Foto
                                  </b>
                                </div>
                                <h3 className="mx-[8px] mt-[8px] mb-[4px] text-[11px] font-black leading-[1.3]">
                                  {album.nama}
                                </h3>
                                <small className="mx-[8px] mb-[9px] block text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                                  {album.publishedAt
                                    ? dateLabel(album.publishedAt)
                                    : "Tanggal belum diatur"}
                                </small>
                              </Link>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grid justify-items-center px-[14px] py-[28px] text-center">
                          <span className="text-[32px] text-(--public-primary)">▧</span>
                          <h3 className="my-[8px] text-[14px]">
                            {query ? "Album tidak ditemukan" : "Album belum tersedia"}
                          </h3>
                          <p className="m-0 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                            Album akan ditampilkan setelah dibuat dan dipublikasikan oleh pengelola
                            desa.
                          </p>
                        </div>
                      )}
                    </section>
                  ) : null}
                  {type !== "album" && type !== "video" ? (
                    <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_rgb(36_69_121/0.05)] max-md:p-[10px]">
                      <div className="mb-[12px] flex items-center justify-between gap-[10px]">
                        <div>
                          <h2 className="m-0 text-[18px] font-black tracking-[-0.04em] max-md:text-[15px]">
                            ▧　Foto Terbaru
                          </h2>
                          <p className="mt-[4px] mb-0 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-md:text-[12px]">
                            Dokumentasi foto dari album yang dipublikasikan.
                          </p>
                        </div>
                        <span className="flex-none rounded-[20px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[9px] py-[5px] text-[10px] font-black text-(--public-primary)">
                          {totalFoto} Foto
                        </span>
                      </div>
                      {photos.length ? (
                        <div className="grid grid-cols-3 gap-[8px] max-md:grid-cols-2 max-md:gap-[6px]">
                          {photos.map((photo) => {
                            const src = mediaUrl(photo.gambar, desa.id);
                            return (
                              <Link
                                href={"/galeri/" + encodeURIComponent(photo.albumSlug)}
                                className="group relative block min-h-[145px] overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-(--public-primary) no-underline max-md:min-h-[120px]"
                                key={photo.id}
                              >
                                {src ? (
                                  <Image
                                    src={src}
                                    alt={photo.judul || photo.albumNama}
                                    fill
                                    sizes="(max-width: 680px) 45vw, 220px"
                                    unoptimized
                                    className="object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                                  />
                                ) : (
                                  <span className="grid h-full min-h-[145px] place-items-center text-[32px]">
                                    ▧
                                  </span>
                                )}
                                <b className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(16_26_54/0.79))] px-[9px] pt-[20px] pb-[8px] text-[10px] text-white">
                                  {photo.judul || photo.albumNama}
                                </b>
                              </Link>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grid justify-items-center px-[14px] py-[28px] text-center">
                          <span className="text-[32px] text-(--public-primary)">▧</span>
                          <h3 className="my-[8px] text-[14px]">Foto belum tersedia</h3>
                          <p className="m-0 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                            Foto kegiatan akan tampil di sini setelah diunggah dan diaktifkan pada
                            album.
                          </p>
                        </div>
                      )}
                    </section>
                  ) : null}
                </div>
                <aside className="grid min-w-0 gap-[10px] max-[950px]:grid-cols-2 max-[950px]:[&>*:nth-child(2)]:row-span-2 max-md:grid-cols-1 max-md:[&>*:nth-child(2)]:row-auto">
                  <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_rgb(36_69_121/0.05)] max-md:p-[10px]">
                    <h2 className="mb-[10px] text-[16px] font-black">⌕　Cari di Galeri</h2>
                    <form action="/galeri" method="get" className="flex">
                      <input
                        type="search"
                        name="q"
                        placeholder="Masukkan kata kunci..."
                        defaultValue={query}
                        className="h-[37px] w-full min-w-0 rounded-l-[8px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[10px] text-[10px] text-(--public-text) placeholder:text-[color-mix(in_srgb,var(--public-text)_50%,transparent)]"
                      />
                      <button
                        type="submit"
                        aria-label="Cari galeri"
                        className="w-[42px] rounded-r-[8px] border-0 bg-linear-110 from-(--public-primary) to-(--public-secondary) text-[19px] text-white"
                      >
                        ⌕
                      </button>
                    </form>
                  </section>
                  <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_rgb(36_69_121/0.05)] max-md:p-[10px]">
                    <h2 className="mb-[10px] text-[16px] font-black">▱　Kategori Galeri</h2>
                    <div className="grid">
                      <Link
                        href="/galeri"
                        className="grid grid-cols-[27px_minmax(0,1fr)_auto] items-center gap-[7px] rounded-[8px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[4px] py-[7px] no-underline"
                      >
                        <span className="text-[17px] text-(--public-primary)">▧</span>
                        <strong className="overflow-hidden text-[10px] text-ellipsis whitespace-nowrap text-(--public-primary)">
                          Semua Galeri
                        </strong>
                        <b className="min-w-[30px] rounded-[20px] bg-[color-mix(in_srgb,var(--public-text)_8%,transparent)] px-[7px] py-[3px] text-center text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                          {allAlbums.length}
                        </b>
                      </Link>
                      {categoryRows.map((row) => (
                        <Link
                          href={"/galeri?kategori=" + encodeURIComponent(row.name)}
                          key={row.name}
                          className="grid grid-cols-[27px_minmax(0,1fr)_auto] items-center gap-[7px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[4px] py-[7px] text-(--public-text) no-underline last:border-b-0"
                        >
                          <span className="text-[17px] text-(--public-primary)">▱</span>
                          <strong className="overflow-hidden text-[10px] text-ellipsis whitespace-nowrap">
                            {row.name}
                          </strong>
                          <b className="min-w-[30px] rounded-[20px] bg-[color-mix(in_srgb,var(--public-text)_8%,transparent)] px-[7px] py-[3px] text-center text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                            {row.count}
                          </b>
                        </Link>
                      ))}
                    </div>
                    <p className="mt-[8px] text-[9px] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                      Kategori dikelola oleh Admin Desa.
                    </p>
                  </section>
                  <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_rgb(36_69_121/0.05)] max-md:p-[10px]">
                    <h2 className="mb-[10px] text-[16px] font-black">▣　Video Kegiatan</h2>
                    {videos.length ? (
                      <div className="grid gap-[8px]">
                        {videos.slice(0, 3).map((video) => (
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noreferrer"
                            key={video.id}
                            className="grid grid-cols-[34px_1fr] items-center gap-[8px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] p-[8px] text-(--public-text) no-underline"
                          >
                            <span className="grid h-[32px] w-[32px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-(--public-primary)">
                              ▷
                            </span>
                            <strong className="text-[10px]">{video.judul}</strong>
                            <small className="col-start-2 text-[8px] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                              {video.provider.toUpperCase()}
                            </small>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="grid justify-items-center rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-[15px] text-center">
                        <span className="grid h-[44px] w-[44px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[25px] text-(--public-primary)">
                          ▷
                        </span>
                        <strong className="mt-[8px] text-[11px]">Belum ada video</strong>
                        <p className="mt-[5px] mb-0 text-[9px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                          Video akan muncul setelah diterbitkan oleh Admin Desa.
                        </p>
                      </div>
                    )}
                  </section>
                </aside>
              </div>
              <section className="my-[16px] mb-[28px] grid grid-cols-[120px_minmax(0,1fr)_auto] items-center gap-[15px] rounded-[16px] border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[22px] py-[15px] max-md:grid-cols-[55px_minmax(0,1fr)] max-md:gap-[9px] max-md:p-[12px]">
                <span className="grid h-[80px] w-[95px] place-items-center rounded-[15px] bg-(--public-surface) text-[55px] text-(--public-primary) shadow-[0_5px_15px_rgb(70_34_139/0.13)] max-md:h-[50px] max-md:w-[50px] max-md:text-[30px]">
                  ▧
                </span>
                <div>
                  <h2 className="mb-[5px] text-[20px] font-black leading-[1.15] max-md:text-[14px]">
                    Jelajahi Dokumentasi Pembangunan dan Kegiatan Desa
                  </h2>
                  <p className="m-0 text-[11px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-md:text-[12px]">
                    Lihat berbagai dokumentasi foto kegiatan masyarakat, program pembangunan, serta
                    potensi {desa.namaDesa ?? "desa"}.
                  </p>
                </div>
                <Link
                  href="/galeri"
                  className="rounded-[22px] bg-linear-110 from-(--public-primary) to-(--public-secondary) px-[17px] py-[11px] text-[11px] font-black whitespace-nowrap text-white no-underline max-md:col-span-full max-md:text-center"
                >
                  ▧　Lihat Semua Galeri　→
                </Link>
              </section>
            </div>
          </>
        )}
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
