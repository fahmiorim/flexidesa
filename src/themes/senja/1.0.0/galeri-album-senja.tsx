import Image from "next/image";
import Link from "next/link";

import type { ThemeAlbumDetailData } from "../../types";

/**
 * Halaman detail album galeri native `senja@1.0.0`.
 *
 * Sampul album besar dengan gradasi senja, keterangan album, grid foto,
 * keadaan kosong, dan tautan kembali ke indeks galeri.
 */
const CRUMB = "m-0 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-(--sj-redup)";
const CRUMB_TAUTAN = "text-(--sj-oranye) no-underline hover:underline";

export function AlbumGaleriSenja({ villageName, location, album, foto }: ThemeAlbumDetailData) {
  return (
    <div className="flex flex-col gap-5" data-native="senja">
      <nav className={CRUMB} aria-label="Breadcrumb">
        <Link href="/" className={CRUMB_TAUTAN}>
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/galeri" className={CRUMB_TAUTAN}>
          Galeri
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{album.nama}</span>
      </nav>

      <header className="relative overflow-hidden rounded-(--sj-radius)">
        {album.sampulUrl ? (
          <span className="relative block aspect-[21/7] overflow-hidden">
            <Image
              src={album.sampulUrl}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover"
            />
            <span
              className="absolute inset-0 bg-[linear-gradient(100deg,rgba(67,20,7,0.72),rgba(194,65,12,0.3))]"
              aria-hidden="true"
            />
          </span>
        ) : null}
        <div className="bg-(--sj-gelap) px-7 py-6 text-[#fff7ed]">
          <p className="m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#fde68a]">
            Album galeri
          </p>
          <h1 className="m-0 font-(--sj-kepala) text-[32px] text-balance">{album.nama}</h1>
          <p className="mt-2 text-[rgba(255,247,237,0.85)]">
            {location ? `${location} · ` : ""}
            {album.kategori ? `${album.kategori} · ` : ""}
            {foto.length} foto
            {album.tanggal ? ` · ${album.tanggal}` : ""}
          </p>
          {album.keterangan ? (
            <p className="mt-3 leading-[1.65] text-[rgba(255,247,237,0.9)]">{album.keterangan}</p>
          ) : null}
        </div>
      </header>

      <Link
        className="font-semibold text-(--sj-oranye) no-underline hover:underline"
        href="/galeri"
      >
        ← Kembali ke galeri
      </Link>

      {foto.length > 0 ? (
        <ul className="m-0 grid list-none grid-cols-3 gap-4 p-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {foto.map((item) => (
            <li key={item.id} className="flex flex-col gap-1.5">
              {item.url ? (
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-(--sj-krem)">
                  <Image
                    src={item.url}
                    alt={item.judul ?? album.nama}
                    fill
                    unoptimized
                    sizes="320px"
                    className="object-cover"
                  />
                </span>
              ) : null}
              {item.judul ? <strong className="text-[15px]">{item.judul}</strong> : null}
              {item.keterangan ? (
                <span className="text-[13px] leading-[1.55] text-(--sj-redup)">
                  {item.keterangan}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-(--sj-radius) border border-dashed border-(--sj-garis) bg-(--sj-permukaan) p-8 text-center">
          <p className="m-0 mb-4 text-(--sj-redup)">Album ini belum berisi foto.</p>
          <Link
            className="inline-flex items-center gap-2 rounded-full bg-(--sj-tombol) px-5 py-[11px] font-bold text-[#fff7ed] no-underline hover:bg-(--sj-panel-pekat)"
            href="/galeri"
          >
            Lihat semua galeri
          </Link>
        </div>
      )}

      <p className="mt-2 text-center text-[14px] text-(--sj-redup)">
        Album {album.nama} · {villageName ?? "Pemerintah Desa"}
      </p>
    </div>
  );
}
