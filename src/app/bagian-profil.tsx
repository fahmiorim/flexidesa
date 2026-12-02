import Image from "next/image";
import Link from "next/link";

import { mediaUrl } from "@/lib/media-url";

import { type DesaPublik } from "./bagian-beranda";

/** Kartu panel beranda: permukaan + teks dari token tema (gelap ikut Samudra). */
const KARTU_PROFIL =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] grid grid-cols-2 items-stretch gap-3 overflow-hidden p-[13px] max-[620px]:p-[9px]";
const KARTU_MENU =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] grid content-center px-[14px] py-2 max-[620px]:px-2.5 max-[620px]:py-1.5";
const KARTU_GALERI =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] mt-[14px] p-[14px] max-[620px]:p-[11px]";
/** Tautan "Lihat Semua" di kepala kartu: primer, aksen saat tema gelap. */
const TAUTAN_KEPALA =
  "whitespace-nowrap text-[10px] font-extrabold text-(--public-primary) [.site[data-gelap=ya]_&]:text-(--public-accent)";
/** Lingkaran ikon menu profil: tint primer + teks primer, aksen saat tema gelap. */
const IKON_MENU =
  "grid h-[34px] w-[34px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[18px] text-(--public-primary) [.site[data-gelap=ya]_&]:bg-[color-mix(in_srgb,var(--public-primary)_24%,transparent)] [.site[data-gelap=ya]_&]:text-(--public-accent)";

type FotoGaleri = {
  id: number;
  gambar: string | null;
  judul: string | null;
  keterangan: string | null;
};

export function ProfilDanGaleri({
  desa,
  profilSejarah,
  intro,
  profileImage,
  albumSlug,
  photos,
}: {
  desa: DesaPublik;
  profilSejarah: string | null | undefined;
  intro: string;
  profileImage: string | null;
  albumSlug: string | null;
  photos: FotoGaleri[];
}) {
  return (
    <>
      <section className="mt-[14px] grid grid-cols-[1.4fr_0.8fr] gap-3 max-[900px]:grid-cols-1">
        <article className={KARTU_PROFIL}>
          <div className="flex flex-col items-start justify-center px-[7px] py-1">
            <h2 className="mb-[9px] font-(--public-heading-font) text-[17px] font-[850] leading-[1.25] tracking-[-0.03em] max-[620px]:text-[14px]">
              ⌂　Profil Desa
            </h2>
            <p className="m-0 line-clamp-5 text-[11px] leading-[1.5] text-(--public-text) max-[620px]:text-[12px]">
              {profilSejarah ? profilSejarah : intro}
            </p>
            <Link
              href="/profil"
              className="mt-2.5 rounded-lg border border-(--public-primary) px-3 py-1.5 text-[10px] font-extrabold text-(--public-primary) [.site[data-gelap=ya]_&]:text-(--public-text)"
            >
              Selengkapnya →
            </Link>
          </div>
          {profileImage ? (
            <Image
              src={profileImage}
              alt={`Dokumentasi ${desa.namaDesa ?? "desa"}`}
              width={440}
              height={260}
              unoptimized
              className="h-[145px] w-full rounded-[11px] object-cover max-[620px]:h-[130px]"
            />
          ) : (
            <div className="grid place-content-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface))] text-center text-[12px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
              Foto Desa
              <br />
              <small>Tambahkan foto pada galeri atau slider</small>
            </div>
          )}
        </article>
        <article className={KARTU_MENU}>
          <Link
            href="/visi-misi"
            className="relative grid grid-cols-[37px_1fr_14px] grid-rows-[auto_auto] items-center gap-x-2 gap-y-0.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-2 last:border-b-0"
          >
            <span className={IKON_MENU}>♡</span>
            <b className="text-[11px]">Visi &amp; Misi</b>
            <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              Arah pembangunan {desa.namaDesa ?? "desa"}
            </small>
            <i className="col-start-3 row-span-2 text-[20px] not-italic">›</i>
          </Link>
          <Link
            href="/profil#potensi"
            className="relative grid grid-cols-[37px_1fr_14px] grid-rows-[auto_auto] items-center gap-x-2 gap-y-0.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-2 last:border-b-0"
          >
            <span className={IKON_MENU}>♧</span>
            <b className="text-[11px]">Potensi Desa</b>
            <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              Potensi unggulan dan ekonomi desa
            </small>
            <i className="col-start-3 row-span-2 text-[20px] not-italic">›</i>
          </Link>
          <Link
            href="/pemerintahan"
            className="relative grid grid-cols-[37px_1fr_14px] grid-rows-[auto_auto] items-center gap-x-2 gap-y-0.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-2 last:border-b-0"
          >
            <span className={IKON_MENU}>♙</span>
            <b className="text-[11px]">Struktur Pemerintahan</b>
            <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              Susunan perangkat dan lembaga desa
            </small>
            <i className="col-start-3 row-span-2 text-[20px] not-italic">›</i>
          </Link>
        </article>
      </section>

      <section className={KARTU_GALERI}>
        <div className="flex items-center justify-between gap-2.5">
          <div>
            <h2 className="m-0 font-(--public-heading-font) text-[16px] font-[850] leading-[1.25] tracking-[-0.03em] max-[620px]:text-[14px]">
              ▧　Galeri Kegiatan Desa
            </h2>
            <small className="mt-[3px] ml-6 block text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              Dokumentasi kegiatan dan pembangunan di {desa.namaDesa ?? "desa"}
            </small>
          </div>
          <Link href="/galeri" className={TAUTAN_KEPALA}>
            Lihat Galeri →
          </Link>
        </div>
        {photos.length && albumSlug ? (
          <div className="mt-3 grid grid-cols-5 gap-2.5 max-[620px]:grid-cols-2 max-[620px]:gap-[7px]">
            {photos.map((photo, index) => (
              <Link
                href={`/galeri/${encodeURIComponent(albumSlug)}`}
                key={photo.id}
                className={
                  photos.length % 2 === 1 && index === photos.length - 1
                    ? "group relative block min-h-[112px] overflow-hidden rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface))] max-[620px]:hidden max-[620px]:min-h-[105px]"
                    : "group relative block min-h-[112px] overflow-hidden rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface))] max-[620px]:min-h-[105px]"
                }
              >
                <Image
                  src={mediaUrl(photo.gambar, desa.id)!}
                  alt={photo.judul || photo.keterangan || "Dokumentasi kegiatan desa"}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition-transform duration-[250ms] group-hover:scale-[1.04]"
                />
              </Link>
            ))}
          </div>
        ) : (
          <p className="my-[14px] rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_16%,transparent)] p-[18px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            Belum ada foto galeri yang dipublikasikan.
          </p>
        )}
      </section>
    </>
  );
}
