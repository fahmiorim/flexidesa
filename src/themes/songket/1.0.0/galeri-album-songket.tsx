import Image from "next/image";
import Link from "next/link";

import type { ThemeAlbumDetailData } from "../../types";

/**
 * Detail album galeri `songket@1.0.0`.
 *
 * Lembar album: kepala halaman memakai sampul album sebagai latar berlapis
 * emas (atau pola songket bila tanpa sampul), dilengkapi keterangan album
 * serta chip kategori, tanggal, dan jumlah foto. Isi album tampil sebagai
 * kisi foto berbingkai gelap dengan keterangan, tetap menyediakan keadaan
 * kosong dan tautan kembali ke indeks galeri.
 */
export function AlbumGaleriSongket({ villageName, location, album, foto }: ThemeAlbumDetailData) {
  return (
    <div
      className="block w-full text-[#f2f7f4] [&_p]:text-[rgba(226,240,232,0.82)]"
      data-native="songket"
    >
      <header className="relative overflow-hidden my-0 -mx-6 pt-8 px-6 pb-8.5 bg-(--sk-panel) border-b border-b-[rgba(255,255,255,0.1)] after:absolute after:inset-0 after:bg-[color-mix(in_srgb,var(--sk-panel-pekat)_72%,transparent)] after:content-[''] [&_.crumb]:text-[rgba(214,232,222,0.72)] [&_.crumb_a]:text-[rgba(226,240,232,0.92)] max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-6 max-[620px]:px-4 max-[620px]:pb-7">
        {album.sampulUrl ? (
          <span className="absolute inset-0 opacity-32 [&_img]:object-cover" aria-hidden="true">
            <Image src={album.sampulUrl} alt="" fill priority unoptimized sizes="100vw" />
          </span>
        ) : (
          <span
            className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_88%_8%,rgba(217,119,6,0.22)_0%,transparent_44%),radial-gradient(circle_at_6%_96%,rgba(16,185,129,0.16)_0%,transparent_44%)]"
            aria-hidden="true"
          />
        )}
        <div className="relative z-[1] w-[min(1140px,100%)] mx-auto">
          <nav
            className="flex items-center gap-2 mb-3.5 text-[rgba(214,232,222,0.72)] text-xs font-semibold [&_a]:text-[rgba(214,232,222,0.9)] [&_[aria-current='page']]:text-[#fbd48d] crumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/galeri">Galeri</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{album.nama}</span>
          </nav>
          <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
            Album dokumentasi
          </p>
          <h1 className="mt-1.5 text-[#ffffff] text-[clamp(30px,4vw,44px)] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-[#fbd48d]">
            {album.nama}
          </h1>
          <p className="mt-2 max-w-[64ch] text-[rgba(219,238,229,0.82)] text-sm leading-[1.7]">
            {album.keterangan || `Dokumentasi kegiatan di ${villageName ?? "desa"}.`}
          </p>
          <p className="flex flex-wrap gap-2 mt-3.5 [&_.newsChip]:mt-0">
            <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
              <b>{foto.length}</b> foto
            </span>
            {album.kategori ? (
              <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
                {album.kategori}
              </span>
            ) : null}
            {album.tanggal ? (
              <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
                {album.tanggal}
              </span>
            ) : null}
            {location ? (
              <span className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
                {location}
              </span>
            ) : null}
          </p>
        </div>
      </header>

      <section
        className="w-[min(1140px,100%)] mt-6 mx-[auto] mb-0"
        aria-labelledby="songket-isi-album"
      >
        <header className="flex flex-wrap items-end justify-between gap-3 mb-4 pb-2.5 border-b border-b-[rgba(255,255,255,0.12)] [&_h2]:mt-1 [&_h2]:text-[#ffffff] [&_h2]:text-[clamp(18px,2vw,23px)] [&_h2]:font-extrabold">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Foto kegiatan
            </p>
            <h2 id="songket-isi-album">{foto.length} foto</h2>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 py-2 px-3.5 border border-[rgba(251,191,36,0.42)] rounded-full text-[#fbd48d] text-xs font-bold hover:bg-[rgba(251,191,36,0.14)] hover:text-(--sk-tinta)"
            href="/galeri"
          >
            <span aria-hidden="true">←</span> Semua album
          </Link>
        </header>

        {foto.length ? (
          <div className="grid grid-cols-3 gap-3 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
            {foto.map((item) => {
              const caption = item.judul || item.keterangan;
              return (
                <figure
                  className="m-0 overflow-hidden border border-[rgba(251,191,36,0.28)] rounded-[16px] bg-[rgba(255,255,255,0.05)] [&:hover_.albFotoMedia_img]:scale-[1.04] [&_figcaption]:py-2.5 [&_figcaption]:px-3 [&_figcaption]:text-[rgba(232,243,236,0.9)] [&_figcaption]:text-xs [&_figcaption]:leading-normal"
                  key={item.id}
                >
                  <span className="relative flex items-center justify-center aspect-[4_/_3] overflow-hidden text-[rgba(251,191,36,0.6)] text-2xl [&_img]:object-cover [&_img]:transition-[transform] [&_img]:duration-400 [&_img]:ease-[cubic-bezier(0.25,0.1,0.25,1)] albFotoMedia">
                    {item.url ? (
                      <Image
                        src={item.url}
                        alt={item.judul || album.nama}
                        fill
                        unoptimized
                        sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
                      />
                    ) : (
                      <i aria-hidden="true">▧</i>
                    )}
                  </span>
                  {caption ? <figcaption>{caption}</figcaption> : null}
                </figure>
              );
            })}
          </div>
        ) : (
          <p className="p-5.5 border border-dashed border-[rgba(255,255,255,0.22)] rounded-[14px] bg-[rgba(255,255,255,0.04)] text-[rgba(226,240,232,0.8)] text-[13px] leading-[1.6]">
            Belum ada foto di album ini. Foto akan muncul setelah ditambahkan dan dipublikasikan.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 mt-5.5 py-4.5 px-5 border border-[color-mix(in_srgb,var(--sk-emas)_38%,transparent)] rounded-[calc(var(--sk-radius)_+_2px)] bg-(--sk-panel) [&_strong]:block [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-sm [&_strong]:font-extrabold [&_small]:text-[rgba(226,240,232,0.78)] [&_small]:text-xs max-[620px]:[&_.galBannerTautan]:ml-0">
          <div>
            <strong>Album lain di galeri desa</strong>
            <small>
              Telusuri dokumentasi kegiatan, pembangunan, dan potensi {villageName ?? "desa"}.
            </small>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 ml-[auto] py-2.5 px-4 rounded-[12px] bg-(--sk-emas) text-[#14180f] font-(--sk-kepala) text-xs font-extrabold whitespace-nowrap max-[620px]:ml-0 galBannerTautan"
            href="/galeri"
          >
            Buka indeks galeri <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
