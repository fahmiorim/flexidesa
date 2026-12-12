import Image from "next/image";
import Link from "next/link";

import type { ThemeAlbumDetailData, ThemeAlbumGaleri, ThemeGaleriData } from "../../types";
import {
  angka,
  FOTO_DESA,
  IKON,
  Ikon,
  INPUT,
  KARTU,
  KepalaSeksi,
  Kosong,
  PIL,
  PIL_AKTIF,
  PIL_PASIF,
  REDUP,
  SERIF,
  SpandukHalaman,
  TAUTAN,
  TOMBOL_UTAMA,
} from "./ui";

/**
 * Galeri Desa `gotong@1.0.0`: spanduk dari sampul album, tab jenis media
 * (Semua/Foto/Album/Video), pencarian dan kategori album, lalu kisi album,
 * mozaik foto, dan video. Parameter URL sama dengan halaman bersama
 * (`tipe`, `q`, `kategori`). Halaman detail album memakai bahasa yang sama.
 */

type Tipe = ThemeGaleriData["tipe"];

function urlGaleri(tipe: Tipe, q: string, kategori: string) {
  const params = new URLSearchParams();
  if (tipe !== "semua") params.set("tipe", tipe);
  if (q) params.set("q", q);
  if (kategori) params.set("kategori", kategori);
  const query = params.toString();
  return query ? `/galeri?${query}` : "/galeri";
}

const TAB: { tipe: Tipe; label: string; ikon: string }[] = [
  { tipe: "semua", label: "Semua", ikon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { tipe: "foto", label: "Foto", ikon: IKON.foto },
  { tipe: "album", label: "Album", ikon: IKON.album },
  { tipe: "video", label: "Video", ikon: IKON.video },
];

function KartuAlbum({ album }: { album: ThemeAlbumGaleri }) {
  return (
    <Link
      href={`/galeri/${encodeURIComponent(album.slug)}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-[8px] bg-[#111111] text-[#ffffff] no-underline [--public-accent:#ffe58a]"
    >
      <Image
        src={album.sampulUrl ?? FOTO_DESA}
        alt=""
        fill
        unoptimized
        sizes="(max-width: 700px) 100vw, 400px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(17_17_17/0.9)_100%)]"
      />
      <span className="absolute inset-x-0 bottom-0 grid gap-1 p-5">
        {album.kategori ? (
          <span className="w-max rounded-md bg-[#ffd23f] px-2.5 py-0.5 text-[12px] font-bold text-[#111111]">
            {album.kategori}
          </span>
        ) : null}
        <strong className={`${SERIF} text-[20px] leading-snug`}>{album.nama}</strong>
        <span className="text-[13px] text-[#ffe9a0]">
          {angka(album.jumlahFoto)} foto{album.tanggal ? ` · ${album.tanggal}` : ""}
        </span>
      </span>
    </Link>
  );
}

export function GaleriGotong(props: ThemeGaleriData) {
  const nama = props.villageName ?? "Desa";
  const semua = props.tipe === "semua";
  // Pada tab Semua, bagian yang kosong disembunyikan; pesan kosong hanya di tab jenisnya.
  const tampilAlbum = (semua && props.album.length > 0) || props.tipe === "album";
  const tampilFoto = (semua && props.foto.length > 0) || props.tipe === "foto";
  const tampilVideo = (semua && props.video.length > 0) || props.tipe === "video";
  const albumTampil = props.tipe === "semua" ? props.album.slice(0, 6) : props.album;
  const kosongSemua = !props.album.length && !props.foto.length && !props.video.length;
  const adaFilter = Boolean(props.query || props.kategori);

  return (
    <div className="grid min-w-0 gap-8 [&>*]:min-w-0">
      <SpandukHalaman
        gambarUrl={props.heroCoverUrl}
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Galeri Desa"
        judul="Potret"
        aksen={nama}
        deskripsi={`${angka(props.album.length)} album · ${angka(props.totalFoto)} foto · ${angka(props.video.length)} video`}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Jenis media" className="max-w-full overflow-x-auto">
          <ul className="m-0 flex w-max list-none gap-1 rounded-md border-2 border-[#111111] bg-(--public-surface,#ffffff) shadow-[4px_4px_0_#111111] p-1.5">
            {TAB.map((tab) => {
              const aktif = tab.tipe === props.tipe;
              return (
                <li key={tab.tipe}>
                  <Link
                    href={urlGaleri(tab.tipe, props.query, props.kategori)}
                    aria-current={aktif ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-md px-4 text-sm font-bold no-underline ${
                      aktif
                        ? "bg-[#2b4acb] text-white [--public-accent:#ffffff]"
                        : "text-(--public-text,#111111) hover:bg-[#ffe9a0]"
                    }`}
                  >
                    <Ikon d={tab.ikon} className="size-4" /> {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <form action="/galeri" method="get" role="search" className="relative w-[min(360px,100%)]">
          {props.tipe !== "semua" ? <input type="hidden" name="tipe" value={props.tipe} /> : null}
          {props.kategori ? <input type="hidden" name="kategori" value={props.kategori} /> : null}
          <label htmlFor="cari-galeri" className="sr-only">
            Cari album
          </label>
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#333333]">
            <Ikon d={IKON.cari} className="size-4" />
          </span>
          <input
            id="cari-galeri"
            name="q"
            type="search"
            defaultValue={props.query}
            placeholder="Cari album"
            className={`${INPUT} pr-24 pl-11`}
          />
          <button
            type="submit"
            className={`${TOMBOL_UTAMA} absolute top-1/2 right-1 min-h-9 -translate-y-1/2 px-4`}
          >
            Cari
          </button>
        </form>
      </div>

      {props.kategoriDaftar.length ? (
        <nav aria-label="Kategori album" className="-mt-3 overflow-x-auto pb-1">
          <ul className="m-0 flex w-max list-none gap-2 p-0">
            {[
              { nama: "Semua kategori", jumlah: null as number | null, slug: "" },
              ...props.kategoriDaftar.map((k) => ({ ...k, slug: k.nama })),
            ].map((k) => {
              const aktif = k.slug === props.kategori;
              return (
                <li key={k.slug || "semua"}>
                  <Link
                    href={urlGaleri(props.tipe, props.query, k.slug)}
                    aria-current={aktif ? "page" : undefined}
                    className={`${PIL} min-h-9 ${aktif ? PIL_AKTIF : PIL_PASIF}`}
                  >
                    {k.nama}
                    {k.jumlah !== null ? (
                      <span className={`text-[12px] ${aktif ? "text-[#fff3c4]" : REDUP}`}>
                        {angka(k.jumlah)}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}

      {kosongSemua ? (
        <Kosong judul={adaFilter ? "Tidak ada yang cocok" : "Galeri masih kosong"}>
          {adaFilter ? (
            <Link href="/galeri" className={TAUTAN}>
              Lihat semua galeri
            </Link>
          ) : (
            "Dokumentasi kegiatan desa akan tampil di sini."
          )}
        </Kosong>
      ) : null}

      {tampilAlbum && !kosongSemua ? (
        <section aria-labelledby="judul-album">
          <KepalaSeksi
            id="judul-album"
            eyebrow="Album"
            judul="Cerita dari kegiatan desa"
            aksi={
              props.tipe === "semua" && props.album.length > albumTampil.length ? (
                <Link href={urlGaleri("album", props.query, props.kategori)} className={TAUTAN}>
                  Semua album <span aria-hidden="true">→</span>
                </Link>
              ) : null
            }
          />
          {albumTampil.length ? (
            <ul className="m-0 grid list-none grid-cols-3 gap-5 p-0 max-[960px]:grid-cols-2 max-[600px]:grid-cols-1">
              {albumTampil.map((album) => (
                <li key={album.id}>
                  <KartuAlbum album={album} />
                </li>
              ))}
            </ul>
          ) : (
            <Kosong judul="Belum ada album" />
          )}
        </section>
      ) : null}

      {tampilFoto && !kosongSemua ? (
        <section aria-labelledby="judul-foto">
          <KepalaSeksi id="judul-foto" eyebrow="Foto" judul="Momen terbaru" />
          {props.foto.length ? (
            <ul className="m-0 list-none columns-4 gap-4 p-0 max-[960px]:columns-3 max-[600px]:columns-2">
              {props.foto.map((foto, i) => (
                <li key={foto.id} className="mb-4 break-inside-avoid">
                  <Link
                    href={`/galeri/${encodeURIComponent(foto.albumSlug)}`}
                    className="group block overflow-hidden rounded-[8px] border-2 border-[#111111] bg-(--public-surface,#ffffff) shadow-[4px_4px_0_#111111] text-inherit no-underline"
                  >
                    <span
                      className={`relative block bg-[#ffe9a0] ${["aspect-[4/5]", "aspect-[4/3]", "aspect-square"][i % 3]}`}
                    >
                      <Image
                        src={foto.url ?? FOTO_DESA}
                        alt={foto.judul}
                        fill
                        unoptimized
                        sizes="(max-width: 600px) 50vw, 300px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="block px-3.5 py-3">
                      <span className="block truncate text-sm font-bold">{foto.judul}</span>
                      <span className={`block truncate text-[12px] ${REDUP}`}>
                        {foto.albumNama}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Kosong judul="Belum ada foto" />
          )}
        </section>
      ) : null}

      {tampilVideo && !kosongSemua ? (
        <section aria-labelledby="judul-video">
          <KepalaSeksi id="judul-video" eyebrow="Video" judul="Tonton kabar desa" />
          {props.video.length ? (
            <ul className="m-0 grid list-none grid-cols-2 gap-5 p-0 max-[700px]:grid-cols-1">
              {props.video.map((video) => (
                <li key={video.id} className={`${KARTU} overflow-hidden`}>
                  <iframe
                    src={video.url}
                    title={video.judul}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="block aspect-video w-full border-0 bg-black"
                  />
                  <div className="p-5">
                    <h3 className={`m-0 ${SERIF} text-[18px] font-bold`}>{video.judul}</h3>
                    {video.keterangan || video.tanggal ? (
                      <p className={`m-0 mt-1 text-sm ${REDUP}`}>
                        {[video.tanggal, video.keterangan].filter(Boolean).join(" · ")}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Kosong judul="Belum ada video" />
          )}
        </section>
      ) : null}
    </div>
  );
}

export function AlbumGotong(props: ThemeAlbumDetailData) {
  const { album } = props;
  return (
    <div className="grid min-w-0 gap-8 [&>*]:min-w-0">
      <SpandukHalaman
        gambarUrl={album.sampulUrl}
        jejak={[
          { href: "/", label: "Beranda" },
          { href: "/galeri", label: "Galeri" },
          { label: album.nama },
        ]}
        eyebrow={[album.kategori, album.tanggal].filter(Boolean).join(" · ") || "Album"}
        judul={album.nama}
        deskripsi={album.keterangan ?? `${angka(props.foto.length)} foto`}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-sm">
          <strong>{angka(props.foto.length)}</strong> foto dalam album ini
        </p>
        <Link href="/galeri" className={TAUTAN}>
          <span aria-hidden="true">←</span> Kembali ke galeri
        </Link>
      </div>
      {props.foto.length ? (
        <ul className="m-0 list-none columns-3 gap-5 p-0 max-[900px]:columns-2 max-[520px]:columns-1">
          {props.foto.map((foto, i) => (
            <li key={foto.id} className="mb-5 break-inside-avoid">
              <figure className="m-0 overflow-hidden rounded-[8px] border-2 border-[#111111] bg-(--public-surface,#ffffff) shadow-[4px_4px_0_#111111]">
                <a
                  href={foto.url ?? FOTO_DESA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative block bg-[#ffe9a0] ${["aspect-[4/3]", "aspect-[4/5]", "aspect-square"][i % 3]}`}
                >
                  <Image
                    src={foto.url ?? FOTO_DESA}
                    alt={foto.judul ?? album.nama}
                    fill
                    unoptimized
                    sizes="(max-width: 520px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="sr-only">Buka foto ukuran penuh (tab baru)</span>
                </a>
                {foto.judul || foto.keterangan ? (
                  <figcaption className="px-4 py-3">
                    {foto.judul ? <strong className="block text-sm">{foto.judul}</strong> : null}
                    {foto.keterangan ? (
                      <span className={`mt-0.5 block text-[13px] ${REDUP}`}>{foto.keterangan}</span>
                    ) : null}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Album ini belum berisi foto" />
      )}
    </div>
  );
}
