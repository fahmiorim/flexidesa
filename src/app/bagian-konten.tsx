import Image from "next/image";
import Link from "next/link";

import { mediaUrl } from "@/lib/media-url";

import {
  dateLabel,
  type BeritaBeranda,
  type DesaPublik,
  type PengumumanBeranda,
} from "./bagian-beranda";

/**
 * Kartu panel beranda: permukaan + teks dari token tema (gelap ikut Samudra).
 * Semua class di bawah string literal penuh agar terdeteksi Tailwind.
 */
const KARTU_PANEL =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] p-[14px] max-[620px]:p-[11px]";
const KARTU_PENGUMUMAN =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] flex flex-col p-[14px] max-[620px]:p-[11px]";
/** Subjudul kecil di kepala kartu. */
const SUB_KEPALA =
  "mt-[3px] ml-6 block text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]";
/** Teks kecil redup. */
const REDUP = "text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]";
const REDUP_RESPONSIF =
  "text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-[620px]:text-[12px]";
/** Tautan "Lihat Semua" di kepala kartu: primer, aksen saat tema gelap. */
const TAUTAN_KEPALA =
  "whitespace-nowrap text-[10px] font-extrabold text-(--public-primary) [.site[data-gelap=ya]_&]:text-(--public-accent)";
/** Lingkaran ikon pengumuman: tint primer + teks primer, aksen saat tema gelap. */
const IKON_PENGUMUMAN =
  "grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[18px] text-(--public-primary) [.site[data-gelap=ya]_&]:bg-[color-mix(in_srgb,var(--public-primary)_24%,transparent)] [.site[data-gelap=ya]_&]:text-(--public-accent)";
/** Fallback thumb berita: tint primer + teks primer, aksen saat tema gelap. */
const IKON_THUMB =
  "grid h-[50px] w-[66px] flex-none place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-(--public-primary) [.site[data-gelap=ya]_&]:bg-[color-mix(in_srgb,var(--public-primary)_24%,transparent)] [.site[data-gelap=ya]_&]:text-(--public-accent) max-[620px]:h-[42px] max-[620px]:w-[46px]";

export function BeritaPengumuman({
  desa,
  berita,
  announcements,
}: {
  desa: DesaPublik;
  berita: BeritaBeranda[];
  announcements: PengumumanBeranda[];
}) {
  const newsMain = berita[0];
  const newsSide = berita.slice(1);
  // Model konten Lapis 2: kartu berita/pengumuman hanya tampil bila ada
  // isi; bila keduanya kosong, seluruh seksi hilang — tanpa kotak
  // "Belum ada…" di halaman publik.
  const punyaBerita = berita.length > 0;
  const punyaPengumuman = announcements.length > 0;
  if (!punyaBerita && !punyaPengumuman) return null;
  return (
    <section
      className={
        punyaBerita && punyaPengumuman
          ? "mt-[14px] grid grid-cols-[1.65fr_1fr] gap-[14px] max-[900px]:grid-cols-1"
          : "mt-[14px] grid grid-cols-1 gap-[14px]"
      }
    >
      {punyaBerita ? (
        <article className={KARTU_PANEL}>
          <div className="flex items-center justify-between gap-2.5">
            <div>
              <h2 className="m-0 font-(--public-heading-font) text-[16px] font-[850] leading-[1.25] tracking-[-0.03em] max-[620px]:text-[14px]">
                ▣　Berita Terbaru
              </h2>
              <small className={SUB_KEPALA}>
                Informasi dan kegiatan terbaru di {desa.namaDesa ?? "desa"}
              </small>
            </div>
            <Link href="/berita" className={TAUTAN_KEPALA}>
              Lihat Semua →
            </Link>
          </div>
          {newsMain ? (
            <div className="mt-3 grid grid-cols-[1.1fr_0.9fr] gap-3 max-[620px]:grid-cols-1">
              <Link
                href={`/berita/${encodeURIComponent(newsMain.slug)}`}
                className="relative flex min-h-[180px] flex-col justify-end overflow-hidden rounded-[10px] bg-[linear-gradient(140deg,color-mix(in_srgb,var(--public-primary)_35%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_55%,black))] max-[620px]:min-h-[170px]"
              >
                {mediaUrl(newsMain.gambar, desa.id) ? (
                  <Image
                    src={mediaUrl(newsMain.gambar, desa.id)!}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 700px) 100vw, 34vw"
                    className="object-cover"
                  />
                ) : (
                  <span className="absolute inset-0 z-[1] grid place-items-center font-black text-white">
                    BERITA DESA
                  </span>
                )}
                {/*
                Scrim sebagai elemen nyata (bukan pseudo `after:`) dengan
                teks putih eksplisit pada judul dan tanggal: judul berita
                unggulan tidak lagi bergantung pada warna warisan dari
                tautan maupun urutan tumpuk pseudo-element.
              */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,24,45,0.92)_0%,rgba(7,24,45,0.45)_55%,transparent_78%)]"
                />
                <span className="relative z-[1] mx-3 mb-[7px] grid gap-0.5">
                  <strong className="block text-[14px] leading-[1.25] text-white">
                    {newsMain.judul}
                  </strong>
                  <small className="block text-[9px] text-white/85">
                    {dateLabel(newsMain.terbitPada ?? newsMain.createdAt)}
                  </small>
                </span>
              </Link>
              <div className="grid content-start gap-1.5 max-[620px]:grid-cols-2">
                {newsSide.map((item) => (
                  <Link
                    href={`/berita/${encodeURIComponent(item.slug)}`}
                    key={item.id}
                    className="flex min-h-[54px] items-center gap-2 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pb-1.5 max-[620px]:min-w-0"
                  >
                    {mediaUrl(item.gambar, desa.id) ? (
                      <Image
                        src={mediaUrl(item.gambar, desa.id)!}
                        alt=""
                        width={66}
                        height={54}
                        unoptimized
                        className="h-[50px] w-[66px] flex-none rounded-[7px] object-cover max-[620px]:h-[42px] max-[620px]:w-[46px]"
                      />
                    ) : (
                      <span className={IKON_THUMB}>▣</span>
                    )}
                    <span className="grid min-w-0 gap-1">
                      <strong className="text-[10px] leading-[1.3] max-[620px]:text-[12px]">
                        {item.judul}
                      </strong>
                      <small className={REDUP_RESPONSIF}>
                        {dateLabel(item.terbitPada ?? item.createdAt)}
                      </small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      ) : null}

      {punyaPengumuman ? (
        <article className={KARTU_PENGUMUMAN}>
          <div className="flex items-center justify-between gap-2.5">
            <div>
              <h2 className="m-0 font-(--public-heading-font) text-[16px] font-[850] leading-[1.25] tracking-[-0.03em] max-[620px]:text-[14px]">
                ⚑　Pengumuman
              </h2>
              <small className={SUB_KEPALA}>Informasi resmi dari pemerintah desa</small>
            </div>
            <Link href="/pengumuman" className={TAUTAN_KEPALA}>
              Lihat Semua →
            </Link>
          </div>
          {announcements.slice(0, 3).map((item) => (
            <Link
              className="flex items-center gap-2.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-1 py-[11px]"
              href={item.tautan || "/pengumuman"}
              key={item.id}
            >
              <span className={IKON_PENGUMUMAN}>▤</span>
              <span className="grid gap-1">
                <strong className="text-[10px] leading-[1.35]">{item.nama}</strong>
                <small className={REDUP}>
                  {item.tahun ?? "Pengumuman resmi"}
                  {item.keterangan ? ` · ${item.keterangan}` : ""}
                </small>
              </span>
            </Link>
          ))}
        </article>
      ) : null}
    </section>
  );
}
