import Image from "next/image";
import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeGaleriData } from "../../types";

/**
 * Halaman Galeri Desa native `senja@1.0.0`.
 *
 * Kanvas hangat bernuansa senja: spanduk sampul, tab jenis galeri
 * (semua/foto/album/video), pencarian, filter kategori, kartu album, grid
 * foto, dan daftar video. Seluruh nilai berasal dari `ThemeGaleriData`
 * yang disiapkan route; filter memakai parameter URL yang sama dengan
 * route bersama sehingga tidak ada perilaku yang hilang.
 */
const TAB = [
  { tipe: "semua", label: "Semua galeri" },
  { tipe: "foto", label: "Foto" },
  { tipe: "album", label: "Album" },
  { tipe: "video", label: "Video" },
] as const;

const CRUMB = "m-0 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-(--sj-redup)";
const CRUMB_TAUTAN = "text-(--sj-oranye) no-underline hover:underline";
const JUDUL_BAGIAN =
  "m-0 font-(--sj-kepala) text-[28px] leading-[1.2] font-bold text-(--sj-teks) text-balance";
const CARI_INPUT =
  "min-w-60 rounded-full border border-(--sj-garis) bg-(--sj-permukaan) px-[14px] py-[11px] text-[14px] text-(--sj-teks) focus:border-(--sj-amber) focus:outline-2 focus:outline-[rgba(245,158,11,0.4)]";
const CARI_TOMBOL =
  "cursor-pointer rounded-full border-0 bg-(--sj-tombol) px-5 py-[11px] font-bold text-[#fff7ed]";
const KATEGORI_TAUTAN =
  "flex items-center justify-between gap-2.5 rounded-[10px] px-3 py-2 text-[14px] text-(--sj-teks) no-underline hover:bg-(--sj-krem) hover:text-(--sj-oranye)";
const KATEGORI_TAUTAN_AKTIF =
  "flex items-center justify-between gap-2.5 rounded-[10px] bg-(--sj-krem) px-3 py-2 text-[14px] font-semibold text-(--sj-oranye) no-underline";
const KATEGORI_JUMLAH =
  "rounded-full bg-[#ffedd5] px-2 py-0.5 text-[12px] font-bold text-[#9a3412]";

export function GaleriSenja({
  villageName,
  location,
  query,
  tipe,
  kategori,
  heroCoverUrl,
  album,
  kategoriDaftar,
  foto,
  totalFoto,
  video,
}: ThemeGaleriData) {
  return (
    <div className="flex flex-col gap-5" data-native="senja">
      <nav className={CRUMB} aria-label="Breadcrumb">
        <Link href="/" className={CRUMB_TAUTAN}>
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Galeri</span>
      </nav>

      <header className="flex flex-col gap-3">
        {heroCoverUrl ? (
          <span className="relative block aspect-[21/6] overflow-hidden rounded-(--sj-radius)">
            <Image
              src={heroCoverUrl}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover"
            />
            <span
              className="absolute inset-0 bg-[linear-gradient(100deg,rgba(67,20,7,0.78)_0%,rgba(194,65,12,0.35)_60%,transparent_100%)]"
              aria-hidden="true"
            />
            <span className="absolute bottom-6 left-7 flex flex-col gap-1 text-[#fff7ed]">
              <strong className="font-(--sj-kepala) text-[30px]">
                Galeri {villageName ?? "Desa"}
              </strong>
              <span className="text-[14px] text-[rgba(255,247,237,0.85)]">
                {location ? `${location} · ` : ""}
                {formatNumber(totalFoto)} foto dokumentasi
              </span>
            </span>
          </span>
        ) : (
          <div>
            <p className="m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-(--sj-oranye)">
              Dokumentasi
            </p>
            <h1 className="m-0 font-(--sj-kepala) text-[34px] text-balance">
              Galeri {villageName ?? "Desa"}
            </h1>
            <p className="mt-2 leading-[1.6] text-(--sj-redup)">
              {location ? `${location} · ` : ""}
              {formatNumber(totalFoto)} foto dokumentasi
            </p>
          </div>
        )}
      </header>

      <form className="flex flex-col gap-1.5" action="/galeri" method="get" role="search">
        <label className="text-[13px] font-semibold" htmlFor="senja-cari-galeri">
          Cari galeri
        </label>
        <div className="flex gap-2">
          <input
            id="senja-cari-galeri"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Cari foto, album, atau video..."
            className={CARI_INPUT}
          />
          {tipe !== "semua" ? <input type="hidden" name="tipe" value={tipe} /> : null}
          {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
          <button type="submit" className={CARI_TOMBOL}>
            Cari <span aria-hidden="true">→</span>
          </button>
          {query ? (
            <Link
              href={`/galeri?tipe=${tipe === "semua" ? "" : tipe}`}
              className="grid size-[42px] place-items-center rounded-full border border-(--sj-garis) bg-(--sj-permukaan) text-[18px] text-(--sj-redup) no-underline"
            >
              ×
            </Link>
          ) : null}
        </div>
      </form>

      <nav className="flex flex-wrap gap-2" aria-label="Jenis galeri">
        {TAB.map((tab) => (
          <Link
            key={tab.tipe}
            href={tab.tipe === "semua" ? "/galeri" : `/galeri?tipe=${tab.tipe}`}
            aria-current={tipe === tab.tipe ? "page" : undefined}
            className="rounded-full border border-(--sj-garis) bg-(--sj-permukaan) px-[18px] py-[9px] text-[14px] font-semibold text-(--sj-teks) no-underline hover:border-(--sj-amber) hover:text-(--sj-oranye) aria-current-page:border-(--sj-tombol) aria-current-page:bg-(--sj-tombol) aria-current-page:text-[#fff7ed]"
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)] items-start gap-7 max-[900px]:grid-cols-1">
        <div className="flex flex-col gap-6">
          {album.length > 0 && tipe !== "foto" && tipe !== "video" ? (
            <section aria-labelledby="senja-galeri-album">
              <h2 id="senja-galeri-album" className={JUDUL_BAGIAN}>
                Album kegiatan
              </h2>
              <ul className="m-0 mt-[18px] grid list-none grid-cols-3 gap-4 p-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
                {album.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/galeri/${encodeURIComponent(item.slug)}`}
                      className="group flex flex-col gap-1.5 text-(--sj-teks) no-underline"
                    >
                      {item.sampulUrl ? (
                        <span className="relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-(--sj-krem)">
                          <Image
                            src={item.sampulUrl}
                            alt=""
                            fill
                            unoptimized
                            sizes="360px"
                            className="object-cover"
                          />
                        </span>
                      ) : (
                        <span
                          className="relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-(--sj-krem)"
                          aria-hidden="true"
                        />
                      )}
                      <strong className="font-(--sj-kepala) text-[17px] leading-[1.35] group-hover:text-(--sj-oranye)">
                        {item.nama}
                      </strong>
                      <span className="text-[13px] text-(--sj-redup)">
                        {item.kategori ? `${item.kategori} · ` : ""}
                        {formatNumber(item.jumlahFoto)} foto
                        {item.tanggal ? ` · ${item.tanggal}` : ""}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {foto.length > 0 && tipe !== "album" && tipe !== "video" ? (
            <section aria-labelledby="senja-galeri-foto">
              <h2 id="senja-galeri-foto" className={JUDUL_BAGIAN}>
                Foto
              </h2>
              <ul className="m-0 mt-[18px] grid list-none grid-cols-3 gap-4 p-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
                {foto.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/galeri/${encodeURIComponent(item.albumSlug)}`}
                      className="group flex flex-col gap-1.5 text-(--sj-teks) no-underline"
                    >
                      {item.url ? (
                        <span className="relative block aspect-square overflow-hidden rounded-[14px] bg-(--sj-krem)">
                          <Image
                            src={item.url}
                            alt={item.judul}
                            fill
                            unoptimized
                            sizes="300px"
                            className="object-cover"
                          />
                        </span>
                      ) : null}
                      <strong className="text-[15px] leading-[1.35] group-hover:text-(--sj-oranye)">
                        {item.judul}
                      </strong>
                      <span className="text-[13px] text-(--sj-redup)">{item.albumNama}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {video.length > 0 && tipe !== "album" && tipe !== "foto" ? (
            <section aria-labelledby="senja-galeri-video">
              <h2 id="senja-galeri-video" className={JUDUL_BAGIAN}>
                Video
              </h2>
              <ul className="m-0 mt-[18px] flex list-none flex-col gap-3 p-0">
                {video.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col gap-[3px] rounded-[14px] border border-(--sj-garis) bg-(--sj-permukaan) px-5 py-[18px] text-(--sj-teks) no-underline hover:border-(--sj-amber)"
                    >
                      <strong className="font-(--sj-kepala) text-[17px]">{item.judul}</strong>
                      {item.keterangan ? (
                        <span className="text-[14px] text-(--sj-redup)">{item.keterangan}</span>
                      ) : null}
                      <small className="text-[13px] font-semibold text-(--sj-oranye)">
                        {item.provider}
                        {item.tanggal ? ` · ${item.tanggal}` : ""}
                      </small>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {album.length === 0 && foto.length === 0 && video.length === 0 ? (
            <div className="rounded-(--sj-radius) border border-dashed border-(--sj-garis) bg-(--sj-permukaan) p-8 text-center">
              <p className="m-0 mb-4 text-(--sj-redup)">Belum ada galeri pada filter ini.</p>
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-(--sj-tombol) px-5 py-[11px] font-bold text-[#fff7ed] no-underline hover:bg-(--sj-panel-pekat)"
                href="/galeri"
              >
                Lihat semua galeri
              </Link>
            </div>
          ) : null}
        </div>

        <aside className="flex flex-col gap-5">
          <section
            className="rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] shadow-(--sj-bayang)"
            aria-label="Kategori galeri"
          >
            <strong className="mb-3 block font-(--sj-kepala) text-[18px]">Kategori</strong>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              <li>
                <Link
                  href="/galeri"
                  className={!kategori ? KATEGORI_TAUTAN_AKTIF : KATEGORI_TAUTAN}
                >
                  Semua kategori
                </Link>
              </li>
              {kategoriDaftar.map((row) => (
                <li key={row.nama}>
                  <Link
                    href={`/galeri?kategori=${encodeURIComponent(row.nama)}`}
                    className={kategori === row.nama ? KATEGORI_TAUTAN_AKTIF : KATEGORI_TAUTAN}
                  >
                    {row.nama}
                    <span className={KATEGORI_JUMLAH}>{formatNumber(row.jumlah)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
