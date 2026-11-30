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
import type { ThemeAlbumDetailData } from "@/themes/types";

import styles from "../galeri.module.css";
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
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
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
          <section className={styles.hero}>
            <div className={styles.container}>
              <div className={styles.breadcrumb}>
                <Link href="/">Beranda</Link>
                <span>/</span>
                <Link href="/galeri">Galeri</Link>
                <span>/</span>
                <span>{album.nama}</span>
              </div>
              <p className={styles.kicker}>ALBUM DOKUMENTASI</p>
              <h1>{album.nama}</h1>
              <p>{album.keterangan || `Dokumentasi kegiatan di ${desa.namaDesa ?? "desa"}.`}</p>
            </div>
          </section>
          <section className={styles.content}>
            <div className={styles.container}>
              <div className={styles.heading}>
                <div>
                  <span className={styles.kicker}>FOTO KEGIATAN</span>
                  <h2>{photos.length} foto</h2>
                </div>
                <Link className={styles.back} href="/galeri">
                  ← Semua album
                </Link>
              </div>
              {photos.length ? (
                <div className={styles.photoGrid}>
                  {photos.map((photo) => {
                    const src = mediaUrl(photo.gambar, desa.id);
                    return (
                      <figure className={styles.photo} key={photo.id}>
                        {src ? (
                          <Image
                            src={src}
                            alt={photo.judul || album.nama}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                            unoptimized
                          />
                        ) : null}
                        {photo.judul || photo.keterangan ? (
                          <figcaption>{photo.judul || photo.keterangan}</figcaption>
                        ) : null}
                      </figure>
                    );
                  })}
                </div>
              ) : (
                <div className={styles.empty}>
                  <span>▧</span>
                  <h3>Belum ada foto di album ini</h3>
                  <p>Foto akan muncul setelah ditambahkan dan dipublikasikan.</p>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </GalleryShell>
  );
}
