import Image from "next/image";
import Link from "next/link";

import type { ThemeGaleriData } from "../../types";

/**
 * Halaman Galeri Desa `songket@1.0.0`.
 *
 * Ruang pamer bernuansa malam: kepala halaman zamrud dengan sampul album
 * berbingkai emas, tab Semua/Foto/Album/Video, galeri album (sampul, jumlah
 * foto, tanggal), kisi foto berjudul, tayangan video tertanam, dan bilah
 * samping berisi pencarian, kategori berhitung, serta daftar video. Seluruh
 * isi berasal dari `ThemeGaleriData`; filter `tipe`, pencarian, dan kategori
 * tetap berupa tautan nyata sehingga fitur halaman tidak hilang.
 */
const TAB = [
  { tipe: "semua", label: "Semua galeri" },
  { tipe: "foto", label: "Foto" },
  { tipe: "album", label: "Album" },
  { tipe: "video", label: "Video" },
] as const;

export function GaleriSongket({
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
    <div
      className="block w-full text-[#f2f7f4] [&_p]:text-[rgba(226,240,232,0.8)]"
      data-native="songket"
    >
      <header className="relative overflow-hidden my-0 -mx-6 pt-8 px-6 pb-7.5 bg-(--sk-panel) border-b border-b-[rgba(255,255,255,0.1)] [&_.crumb]:text-[rgba(214,232,222,0.7)] [&_.crumb_a]:text-[rgba(226,240,232,0.92)] max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-6 max-[620px]:px-4 max-[620px]:pb-7">
        <span
          className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_88%_8%,rgba(217,119,6,0.22)_0%,transparent_44%),radial-gradient(circle_at_6%_96%,rgba(16,185,129,0.16)_0%,transparent_44%)]"
          aria-hidden="true"
        />
        <div className="relative w-[min(1240px,100%)] mx-auto">
          <nav
            className="flex items-center gap-2 mb-3.5 text-[rgba(214,232,222,0.72)] text-xs font-semibold [&_a]:text-[rgba(214,232,222,0.9)] [&_[aria-current='page']]:text-[#fbd48d] crumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Galeri Desa</span>
          </nav>
          <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
            Dokumentasi desa
          </p>
          <h1 className="mt-1.5 text-[#ffffff] text-[clamp(30px,4vw,44px)] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-[#fbd48d]">
            Galeri <em>{villageName ?? "Desa"}</em>
          </h1>
          <p className="mt-2 max-w-[64ch] text-[rgba(219,238,229,0.82)] text-sm leading-[1.7]">
            Dokumentasi kegiatan, pembangunan, dan potensi
            {location ? ` ${location}` : ""}.
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4.5 mt-4">
            <p className="flex flex-wrap gap-2 [&_.newsChip]:mt-0">
              <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
                <b>{totalFoto}</b> foto
              </span>
              <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
                <b>{album.length}</b> album
              </span>
              <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
                <b>{video.length}</b> video
              </span>
            </p>
            {heroCoverUrl ? (
              <figure className="relative flex-[none] w-65 aspect-[16_/_9] m-0 overflow-hidden border-2 border-[color-mix(in_srgb,var(--sk-emas)_60%,transparent)] rounded-(--sk-radius) shadow-[0_12px_32px_-24px_rgba(0,0,0,0.35)] [&_img]:object-cover max-[620px]:w-full max-[620px]:max-w-80">
                <Image
                  src={heroCoverUrl}
                  alt=""
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 620px) 100vw, 280px"
                />
              </figure>
            ) : (
              <span
                className="inline-flex items-center justify-center flex-[none] w-30 h-19 border-2 border-[color-mix(in_srgb,var(--sk-emas)_45%,transparent)] rounded-(--sk-radius) bg-[rgba(255,255,255,0.06)] text-[#fbd48d] text-[26px]"
                aria-hidden="true"
              >
                ▧
              </span>
            )}
          </div>
        </div>
      </header>

      <nav
        className="flex flex-wrap items-center gap-2 w-[min(1240px,100%)] mt-5 mx-[auto] mb-0 [&>_a]:py-2 [&>_a]:px-3.5 [&>_a]:border [&>_a]:border-[rgba(255,255,255,0.18)] [&>_a]:rounded-full [&>_a]:bg-[rgba(255,255,255,0.06)] [&>_a]:text-[rgba(232,243,236,0.86)] [&>_a]:text-xs [&>_a]:font-bold [&>_a:hover]:bg-[rgba(255,255,255,0.14)] [&>_a:hover]:text-[#ffffff]"
        aria-label="Jenis galeri"
      >
        {TAB.map((tab) => (
          <Link
            key={tab.tipe}
            href={tab.tipe === "semua" ? "/galeri" : `/galeri?tipe=${tab.tipe}`}
            aria-current={tipe === tab.tipe ? "page" : undefined}
            className={
              tipe === tab.tipe ? "bg-(--sk-emas)! border-(--sk-emas)! text-[#14180f]!" : undefined
            }
          >
            {tab.label}
          </Link>
        ))}
        {kategori ? (
          <span className="inline-flex items-center gap-1.5 py-1.5 px-3 border border-dashed border-[rgba(251,191,36,0.55)] rounded-full text-[#fbd48d] text-[11px] font-bold [&_a]:text-[#ffffff]">
            Kategori: {kategori}{" "}
            <Link href={`/galeri?tipe=${tipe === "semua" ? "" : tipe}`}>×</Link>
          </span>
        ) : null}
      </nav>

      <div className="grid grid-cols-[minmax(0,1.75fr)_minmax(0,0.8fr)] gap-5.5 w-[min(1240px,100%)] mt-5.5 mx-[auto] mb-0 items-start max-[900px]:grid-cols-1">
        <div className="flex flex-col gap-4.5 min-w-0">
          {tipe === "video" ? (
            <section
              className="p-5 border border-[rgba(255,255,255,0.12)] rounded-[calc(var(--sk-radius)_+_2px)] bg-[rgba(255,255,255,0.05)] backdrop-filter-[blur(6px)] [&_.galKosong]:m-0"
              aria-labelledby="songket-video"
            >
              <header className="flex flex-wrap items-end justify-between gap-2.5 mb-3.5 pb-2.5 border-b border-b-[rgba(255,255,255,0.12)] [&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
                <div>
                  <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                    Tayangan
                  </p>
                  <h2 id="songket-video">Video kegiatan</h2>
                </div>
                <span className="text-inherit text-[11px] font-bold opacity-75">
                  {video.length} video
                </span>
              </header>
              {video.length ? (
                <div className="grid grid-cols-2 gap-3.5 max-[620px]:grid-cols-1">
                  {video.map((item) => (
                    <article
                      className="flex flex-col gap-1.5 p-3 border border-[rgba(255,255,255,0.12)] rounded-[14px] bg-[rgba(255,255,255,0.04)] [&_h3]:text-[#ffffff] [&_h3]:text-sm [&_h3]:font-bold [&_p]:text-xs [&_p]:leading-[1.6] [&_small]:text-[rgba(251,191,36,0.85)] [&_small]:font-(--sk-mono) [&_small]:text-[10px]"
                      key={item.id}
                    >
                      <span className="relative block aspect-[16_/_9] overflow-hidden rounded-[10px] bg-[#041e18] [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0">
                        <iframe
                          src={item.url}
                          title={item.judul}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </span>
                      <h3>{item.judul}</h3>
                      <p>{item.keterangan ?? "Video kegiatan desa."}</p>
                      <small>{item.tanggal ?? item.provider.toUpperCase()}</small>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="p-4.5 border border-dashed border-[rgba(255,255,255,0.22)] rounded-[12px] bg-[rgba(255,255,255,0.04)] text-[rgba(226,240,232,0.78)] text-[13px] leading-[1.6] [.suratJenis_+_&]:m-0 galKosong">
                  Video belum tersedia. Video akan ditampilkan setelah ditambahkan dan
                  dipublikasikan melalui Admin Desa.
                </p>
              )}
            </section>
          ) : null}

          {tipe !== "foto" && tipe !== "video" ? (
            <section
              className="p-5 border border-[rgba(255,255,255,0.12)] rounded-[calc(var(--sk-radius)_+_2px)] bg-[rgba(255,255,255,0.05)] backdrop-filter-[blur(6px)] [&_.galKosong]:m-0"
              aria-labelledby="songket-album"
            >
              <header className="flex flex-wrap items-end justify-between gap-2.5 mb-3.5 pb-2.5 border-b border-b-[rgba(255,255,255,0.12)] [&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
                <div>
                  <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                    Album
                  </p>
                  <h2 id="songket-album">Album kegiatan desa</h2>
                </div>
                <span className="text-inherit text-[11px] font-bold opacity-75">
                  {album.length} album
                </span>
              </header>
              {album.length ? (
                <div className="grid grid-cols-4 gap-3 max-[900px]:grid-cols-3 max-[620px]:grid-cols-2">
                  {album.slice(0, 8).map((item) => (
                    <Link
                      className="flex flex-col gap-1.5 min-w-0 [&:hover_.galAlbumCover]:translate-y-[-3px] [&:hover_.galAlbumCover]:border-[color-mix(in_srgb,var(--sk-emas)_70%,transparent)] [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-[13px] [&_strong]:font-bold [&_strong]:leading-[1.35] [&_small]:text-[rgba(214,232,222,0.65)] [&_small]:text-[10px]"
                      href={`/galeri/${encodeURIComponent(item.slug)}`}
                      key={item.id}
                    >
                      <span className="relative flex items-center justify-center aspect-[4_/_3] overflow-hidden border border-[rgba(251,191,36,0.32)] rounded-[14px] bg-[rgba(255,255,255,0.06)] text-[rgba(251,191,36,0.7)] text-[22px] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] [&_img]:object-cover [&_b]:absolute [&_b]:left-2 [&_b]:bottom-2 [&_b]:py-[3px] [&_b]:px-2 [&_b]:rounded-[6px] [&_b]:bg-[rgba(4,30,24,0.82)] [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[10px] [&_b]:font-bold galAlbumCover">
                        {item.sampulUrl ? (
                          <Image
                            src={item.sampulUrl}
                            alt={item.nama}
                            fill
                            unoptimized
                            sizes="(max-width: 620px) 45vw, 220px"
                          />
                        ) : (
                          <i aria-hidden="true">▧</i>
                        )}
                        <b>{item.jumlahFoto} foto</b>
                      </span>
                      <strong>{item.nama}</strong>
                      <small>{item.tanggal ?? "Tanggal belum diatur"}</small>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="p-4.5 border border-dashed border-[rgba(255,255,255,0.22)] rounded-[12px] bg-[rgba(255,255,255,0.04)] text-[rgba(226,240,232,0.78)] text-[13px] leading-[1.6] [.suratJenis_+_&]:m-0 galKosong">
                  {query
                    ? "Album tidak ditemukan. Coba kata kunci lain."
                    : "Album akan ditampilkan setelah dibuat dan dipublikasikan oleh pengelola desa."}
                </p>
              )}
            </section>
          ) : null}

          {tipe !== "album" && tipe !== "video" ? (
            <section
              className="p-5 border border-[rgba(255,255,255,0.12)] rounded-[calc(var(--sk-radius)_+_2px)] bg-[rgba(255,255,255,0.05)] backdrop-filter-[blur(6px)] [&_.galKosong]:m-0"
              aria-labelledby="songket-foto"
            >
              <header className="flex flex-wrap items-end justify-between gap-2.5 mb-3.5 pb-2.5 border-b border-b-[rgba(255,255,255,0.12)] [&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
                <div>
                  <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                    Foto
                  </p>
                  <h2 id="songket-foto">Foto terbaru</h2>
                </div>
                <span className="text-inherit text-[11px] font-bold opacity-75">
                  {totalFoto} foto
                </span>
              </header>
              {foto.length ? (
                <div className="grid grid-cols-4 gap-2.5 max-[900px]:grid-cols-3 max-[620px]:grid-cols-2">
                  {foto.map((item) => (
                    <Link
                      className="relative flex flex-col justify-end aspect-[1_/_1] overflow-hidden p-2.5 border border-[rgba(255,255,255,0.14)] rounded-[14px] bg-[rgba(255,255,255,0.05)] text-[rgba(226,240,232,0.6)] [&_img]:object-cover [&_img]:transition-[transform] [&_img]:duration-400 [&_img]:ease-[cubic-bezier(0.25,0.1,0.25,1)] [&:hover_img]:scale-[1.05] [&_b]:relative [&_b]:z-[1] [&_b]:font-(--sk-kepala) [&_b]:text-xs [&_b]:font-bold [&_b]:text-[#ffffff] [&_b]:[text-shadow:0_1px_6px_rgba(0,0,0,0.6)] [&_small]:relative [&_small]:z-[1] [&_small]:text-[rgba(226,240,232,0.8)] [&_small]:text-[10px]"
                      href={`/galeri/${encodeURIComponent(item.albumSlug)}`}
                      key={item.id}
                    >
                      {item.url ? (
                        <Image
                          src={item.url}
                          alt={item.judul}
                          fill
                          unoptimized
                          sizes="(max-width: 620px) 45vw, 240px"
                        />
                      ) : (
                        <span aria-hidden="true">▧</span>
                      )}
                      <b>{item.judul}</b>
                      <small>{item.albumNama}</small>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="p-4.5 border border-dashed border-[rgba(255,255,255,0.22)] rounded-[12px] bg-[rgba(255,255,255,0.04)] text-[rgba(226,240,232,0.78)] text-[13px] leading-[1.6] [.suratJenis_+_&]:m-0 galKosong">
                  Foto kegiatan akan tampil di sini setelah diunggah dan diaktifkan pada album.
                </p>
              )}
            </section>
          ) : null}

          <section className="flex flex-wrap items-center gap-4 p-5 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-[calc(var(--sk-radius)_+_2px)] bg-(--sk-panel) [&_h2]:text-[#ffffff] [&_h2]:text-[clamp(15px,1.8vw,18px)] [&_h2]:font-extrabold [&_p]:mt-1 [&_p]:text-xs [&_p]:leading-[1.6]">
            <span
              className="inline-flex items-center justify-center w-11.5 h-11.5 rounded-[14px] bg-[color-mix(in_srgb,var(--sk-emas)_22%,transparent)] text-[#fbd48d] text-lg"
              aria-hidden="true"
            >
              ▧
            </span>
            <div>
              <h2>Jelajahi dokumentasi pembangunan dan kegiatan desa</h2>
              <p>
                Lihat dokumentasi foto kegiatan masyarakat, program pembangunan, serta potensi{" "}
                {villageName ?? "desa"}.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-1.5 ml-[auto] py-2.5 px-4 rounded-[12px] bg-(--sk-emas) text-[#14180f] font-(--sk-kepala) text-xs font-extrabold whitespace-nowrap max-[620px]:ml-0 galBannerTautan"
              href="/galeri"
            >
              Lihat semua album <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>

        <aside className="flex flex-col gap-3.5">
          <section
            className="flex flex-col gap-2.5 p-4.5 border border-[rgba(255,255,255,0.12)] rounded-(--sk-radius) bg-[rgba(255,255,255,0.05)]"
            aria-labelledby="songket-cari-galeri"
          >
            <header className="[&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[15px]">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Telusuri
              </p>
              <h2 id="songket-cari-galeri">Cari di galeri</h2>
            </header>
            <form
              className="flex gap-2 [&_input]:flex-1 [&_input]:min-w-0 [&_input]:py-2.5 [&_input]:px-3 [&_input]:border [&_input]:border-[rgba(255,255,255,0.2)] [&_input]:rounded-[10px] [&_input]:bg-[rgba(255,255,255,0.08)] [&_input]:text-[#ffffff] [&_input]:font-[inherit] [&_input]:text-[13px] [&_input::placeholder]:text-[rgba(226,240,232,0.5)] [&_input:focus]:border-[color-mix(in_srgb,var(--sk-emas)_60%,transparent)] [&_input:focus]:outline-none [&_button]:py-2.5 [&_button]:px-3.5 [&_button]:border-0 [&_button]:rounded-[10px] [&_button]:bg-(--sk-emas) [&_button]:text-[#14180f] [&_button]:font-(--sk-kepala) [&_button]:text-xs [&_button]:font-extrabold [&_button]:cursor-pointer"
              action="/galeri"
              method="get"
              role="search"
            >
              {tipe !== "semua" ? <input type="hidden" name="tipe" value={tipe} /> : null}
              {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Masukkan kata kunci..."
                aria-label="Cari galeri"
              />
              <button type="submit">Cari</button>
            </form>
          </section>

          <section
            className="flex flex-col gap-2.5 p-4.5 border border-[rgba(255,255,255,0.12)] rounded-(--sk-radius) bg-[rgba(255,255,255,0.05)]"
            aria-labelledby="songket-kategori-galeri"
          >
            <header className="[&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[15px]">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Kategori
              </p>
              <h2 id="songket-kategori-galeri">Kategori galeri</h2>
            </header>
            <ul className="flex flex-col gap-1 [&_a]:flex [&_a]:items-center [&_a]:justify-between [&_a]:gap-2.5 [&_a]:py-2 [&_a]:px-2.5 [&_a]:rounded-[10px] [&_a]:text-[rgba(232,243,236,0.88)] [&_a]:text-xs [&_a]:font-semibold [&_a:hover]:bg-[rgba(255,255,255,0.1)] [&_b]:text-[rgba(251,191,36,0.9)] [&_b]:font-(--sk-mono) [&_b]:text-[11px]">
              <li>
                <Link
                  href="/galeri"
                  className={
                    !kategori ? "bg-(--sk-emas)! text-[#14180f]! [&_b]:text-[#14180f]" : undefined
                  }
                >
                  <span>Semua galeri</span>
                  <b>{album.length}</b>
                </Link>
              </li>
              {kategoriDaftar.map((row) => (
                <li key={row.nama}>
                  <Link
                    href={`/galeri?kategori=${encodeURIComponent(row.nama)}`}
                    className={
                      kategori === row.nama
                        ? "bg-(--sk-emas)! text-[#14180f]! [&_b]:text-[#14180f]"
                        : undefined
                    }
                  >
                    <span>{row.nama}</span>
                    <b>{row.jumlah}</b>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-[11px] opacity-70">Kategori dikelola oleh Admin Desa.</p>
          </section>

          <section
            className="flex flex-col gap-2.5 p-4.5 border border-[rgba(255,255,255,0.12)] rounded-(--sk-radius) bg-[rgba(255,255,255,0.05)]"
            aria-labelledby="songket-video-sisi"
          >
            <header className="[&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[15px]">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Tayangan
              </p>
              <h2 id="songket-video-sisi">Video kegiatan</h2>
            </header>
            {video.length ? (
              <ul className="flex flex-col gap-2.5 [&_a]:flex [&_a]:items-start [&_a]:gap-2 [&_a]:text-[rgba(232,243,236,0.9)] [&_i]:text-[#fbd48d] [&_i]:not-italic [&_strong]:block [&_strong]:font-(--sk-kepala) [&_strong]:text-xs [&_strong]:font-bold [&_strong]:leading-[1.4] [&_small]:text-[rgba(251,191,36,0.8)] [&_small]:text-[10px]">
                {video.slice(0, 3).map((item) => (
                  <li key={item.id}>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      <i aria-hidden="true">▷</i>
                      <span>
                        <strong>{item.judul}</strong>
                        <small>{item.provider.toUpperCase()}</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="p-4.5 border border-dashed border-[rgba(255,255,255,0.22)] rounded-[12px] bg-[rgba(255,255,255,0.04)] text-[rgba(226,240,232,0.78)] text-[13px] leading-[1.6] [.suratJenis_+_&]:m-0 galKosong">
                Belum ada video. Video akan muncul setelah diterbitkan oleh Admin Desa.
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
