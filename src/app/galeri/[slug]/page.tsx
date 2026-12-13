import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarFotoAlbum,
  detailAlbumGaleri,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { resolveTema } from "@/themes/registry";
import { resepTata } from "@/themes/tata-halaman";
import type { ThemeAlbumDetailData } from "@/themes/types";

import { GalleryShell } from "../gallery-shell";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

function dateLabel(value: Date | null) {
  if (!value) return null;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(value);
}

export async function generateMetadata({ params }: Props) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const album = await detailAlbumGaleri(desa.id, slug);
  return {
    title: album ? album.nama : "Album tidak ditemukan",
    description: album?.keterangan ?? "Dokumentasi kegiatan desa",
  };
}

export default async function DetailGaleriPage({ params }: Props) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const album = await detailAlbumGaleri(desa.id, slug);
  if (!album) notFound();
  const [photos, tema] = await Promise.all([
    daftarFotoAlbum(desa.id, album.id),
    muatTemaPublik(desa.id),
  ]);
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const definisiTema = tema ? resolveTema(tema.slug) : null;
  const AlbumTema = definisiTema?.galeriAlbum ?? null;
  const dataAlbum: ThemeAlbumDetailData | null = AlbumTema
    ? {
        villageName: desa.namaDesa ?? null,
        location,
        album: {
          slug: album.slug,
          nama: album.nama,
          keterangan: album.keterangan ?? null,
          kategori: album.kategori ?? null,
          sampulUrl: mediaUrl(album.sampul, desa.id),
          tanggal: dateLabel(album.publishedAt),
        },
        foto: photos.map((photo) => ({
          id: photo.id,
          url: mediaUrl(photo.gambar, desa.id),
          judul: photo.judul ?? null,
          keterangan: photo.keterangan ?? null,
        })),
      }
    : null;

  return (
    <GalleryShell
      villageName={desa.namaDesa ?? "Pemerintah Desa"}
      villageId={desa.id}
      surface="media"
      location={location}
      logoUrl={mediaUrl(desa.logo, desa.id)}
      alamat={desa.alamatKantor}
      telepon={desa.telepon}
      email={desa.emailDesa}
      activePath={`/galeri/${slug}`}
    >
      {AlbumTema && dataAlbum ? (
        <AlbumTema {...dataAlbum} />
      ) : (
        <>
          <section className="relative overflow-hidden bg-linear-110 from-(--public-primary) to-(--public-secondary) text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[-3%] -bottom-[55px] h-[83px] -rotate-2 rounded-[50%_50%_0_0] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))]"
            />
            <div className="relative z-[1] mx-auto w-[min(1180px,calc(100%-36px))] max-md:w-[calc(100%-22px)]">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/85 [&_a]:text-white [&_a]:no-underline">
                <Link href="/">Beranda</Link>
                <span>/</span>
                <Link href="/galeri">Galeri</Link>
                <span>/</span>
                <span>{album.nama}</span>
              </div>
              <p className="m-0 text-[11px] font-black tracking-[0.18em] text-white/80">
                ALBUM DOKUMENTASI
              </p>
              <h1 className="mt-[13px] mb-[5px] text-[32px] font-black tracking-[-0.04em] max-md:text-[25px]">
                {album.nama}
              </h1>
              <p className="m-0 max-w-[560px] text-[13px] leading-[1.5] text-white/90">
                {album.keterangan || `Dokumentasi kegiatan di ${desa.namaDesa ?? "desa"}.`}
              </p>
            </div>
          </section>
          <section className="bg-(--public-background) px-0 py-[24px] pb-[55px] text-(--public-text)">
            <div className="mx-auto w-[min(1180px,calc(100%-36px))] max-md:w-[calc(100%-22px)]">
              <div className="mb-[15px] flex items-center justify-between gap-[12px]">
                <div>
                  <span className="text-[11px] font-black tracking-[0.18em] text-(--public-primary)">
                    FOTO KEGIATAN
                  </span>
                  <h2 className="my-[6px] text-[20px]">{photos.length} foto</h2>
                </div>
                <Link
                  className="text-[11px] font-extrabold text-(--public-primary) no-underline"
                  href="/galeri"
                >
                  ← Semua album
                </Link>
              </div>
              {photos.length ? (
                <div
                  data-tata={resepTata(tema?.slug).detail}
                  className="dtl-galeri grid grid-cols-3 gap-[10px] max-md:grid-cols-2"
                >
                  {photos.map((photo) => {
                    const src = mediaUrl(photo.gambar, desa.id);
                    return (
                      <figure
                        className="relative block min-h-[230px] overflow-hidden rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-white no-underline max-md:min-h-[150px]"
                        key={photo.id}
                      >
                        {src ? (
                          <Image
                            src={src}
                            alt={photo.judul || album.nama}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                            unoptimized
                            className="object-cover"
                          />
                        ) : null}
                        {photo.judul || photo.keterangan ? (
                          <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(16_26_54/0.85))] px-[12px] pt-[24px] pb-[10px] text-[11px] text-white">
                            {photo.judul || photo.keterangan}
                          </figcaption>
                        ) : null}
                      </figure>
                    );
                  })}
                </div>
              ) : (
                <div className="grid justify-items-center px-[14px] py-[28px] text-center">
                  <span className="text-[32px] text-(--public-primary)">▧</span>
                  <h3 className="my-[8px] text-[14px]">Belum ada foto di album ini</h3>
                  <p className="m-0 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                    Foto akan muncul setelah ditambahkan dan difublikasikan.
                  </p>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </GalleryShell>
  );
}
