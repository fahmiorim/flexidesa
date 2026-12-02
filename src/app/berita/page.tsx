import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { agendaMendatang } from "@/features/info-desa/agenda/application/agenda-use-cases";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarBerita,
  daftarKategoriBerita,
  hitungBeritaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { resolveTema } from "@/themes/registry";
import type { ThemeBeritaData } from "@/themes/types";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Berita Desa",
  description: "Berita dan kabar terbaru dari pemerintah desa.",
};
export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; kategori?: string; page?: string }>;
};

function tanggal(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "Tanggal belum tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function angka(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

type BarisBerita = Awaited<ReturnType<typeof daftarBerita>>[number];

/** Satu bentuk data berita untuk renderer tema, tanpa mengubah sumbernya. */
function itemBerita(item: BarisBerita, villageId: number) {
  return {
    id: item.id,
    slug: item.slug,
    judul: item.judul,
    ringkasan: item.ringkasan ?? null,
    kategori: item.kategori ?? null,
    tanggal: tanggal(item.terbitPada ?? item.createdAt),
    gambarUrl: mediaUrl(item.gambar, villageId),
    dibaca: item.hit,
  };
}

function urlBerita(page: number, q: string, kategori: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (kategori) params.set("kategori", kategori);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/berita?${query}` : "/berita";
}

function Icon({
  children,
  className = "inline-grid h-[29px] w-[29px] flex-none place-items-center text-[25px] font-black leading-none text-(--public-primary)",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={className} aria-hidden="true">
      {children}
    </span>
  );
}

export default async function BeritaPage({ searchParams }: Props) {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const params = await searchParams;
  const q = params.q?.trim().slice(0, 100) ?? "";
  const kategori = params.kategori?.trim().slice(0, 100) ?? "";
  const page = Math.max(1, Math.min(999, Number.parseInt(params.page ?? "1", 10) || 1));
  const pageSize = 6;
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);

  const [allNews, kategoriBerita, agenda] = await Promise.all([
    daftarBerita(desa.id, {
      limit: 100,
      cari: q || undefined,
      kategoriSlug: kategori || undefined,
    }),
    daftarKategoriBerita(desa.id),
    agendaMendatang(desa.id, 3),
  ]);
  const [total, ...counts] = await Promise.all([
    hitungBeritaPublik(desa.id, kategori || undefined),
    ...kategoriBerita.map((item) => hitungBeritaPublik(desa.id, item.slug)),
  ]);
  const categoryCounts = new Map(
    kategoriBerita.map((item, index) => [item.slug, counts[index] ?? 0]),
  );
  const featured =
    !q && !kategori ? (allNews.find((item) => item.headline) ?? allNews[0] ?? null) : null;
  const popular = [...allNews].sort((a, b) => b.hit - a.hit).slice(0, 3);
  const listing = featured ? allNews.filter((item) => item.id !== featured.id) : allNews;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, pageCount);
  const pageItems = listing.slice((safePage - 1) * pageSize, safePage * pageSize);
  const visibleCategories = [
    { nama: "Semua Berita", slug: "", jumlah: total, icon: "▤" },
    ...kategoriBerita.map((item, index) => ({
      nama: item.nama,
      slug: item.slug,
      jumlah: categoryCounts.get(item.slug) ?? 0,
      icon: ["♧", "▱", "♙", "♧", "♡", "♧", "♧", "♻"][index % 8],
    })),
  ];

  // Paket tema boleh merender halaman berita sendiri; data tetap dari use case
  // yang sama sehingga pencarian, filter kategori, paginasi, dan agenda tetap ada.
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const BeritaTema = definisiTema?.berita ?? null;
  const dataBerita: ThemeBeritaData | null = BeritaTema
    ? {
        villageName: desa.namaDesa ?? null,
        location,
        query: q,
        kategori,
        total,
        halaman: safePage,
        jumlahHalaman: pageCount,
        unggulan: featured ? itemBerita(featured, desa.id) : null,
        daftar: pageItems.map((item) => itemBerita(item, desa.id)),
        kategoriDaftar: visibleCategories.map(({ nama, slug, jumlah }) => ({ nama, slug, jumlah })),
        populer: popular.map((item) => itemBerita(item, desa.id)),
        agenda: agenda.map((item) => ({
          id: item.id,
          judul: item.judul,
          keterangan: item.deskripsi ?? item.kategori ?? null,
          tanggal: tanggal(item.mulai),
          jam: item.jamMulai ?? null,
          lokasi: item.lokasi ?? null,
        })),
      }
    : null;

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/berita" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/berita"
        surface="konten"
      >
        {BeritaTema && dataBerita ? (
          <BeritaTema {...dataBerita} />
        ) : (
          <>
            <section className="relative overflow-hidden bg-[linear-gradient(110deg,var(--public-primary),color-mix(in_srgb,var(--public-primary)_72%,var(--public-secondary)))] text-white before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_75%_0%,color-mix(in_srgb,white_30%,transparent),transparent_38%),linear-gradient(155deg,transparent_58%,color-mix(in_srgb,var(--public-secondary)_85%,transparent)_58.5%,color-mix(in_srgb,var(--public-secondary)_70%,transparent)_68%,transparent_68.5%)] before:content-[''] after:absolute after:-right-[5%] after:-bottom-[74px] after:-left-[5%] after:h-[110px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_80%,transparent),color-mix(in_srgb,var(--public-secondary)_85%,transparent))] after:content-['']">
              <div className="relative z-[1] m-auto min-h-[172px] w-[min(1180px,calc(100%_-_84px))] pt-[15px] pb-[26px] max-[620px]:min-h-[155px] max-[620px]:w-[calc(100%_-_32px)] max-[620px]:pt-3 max-[620px]:pb-[23px]">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-[9px] text-[11px] text-white/85"
                >
                  <Link href="/" className="text-inherit no-underline">
                    Beranda
                  </Link>
                  <span>›</span>
                  <Link href="/berita" className="text-inherit no-underline">
                    Informasi
                  </Link>
                  <span>›</span>
                  <span>Berita Desa</span>
                </nav>
                <h1 className="mt-2.5 mb-[5px] text-[34px] font-black leading-[1.1] tracking-[-0.04em] text-white max-[620px]:text-[27px]">
                  Berita Desa
                </h1>
                <p className="m-0 max-w-[430px] text-[13px] leading-[1.5] text-white/90 max-[620px]:max-w-[260px] max-[620px]:text-xs">
                  Informasi terbaru seputar kegiatan, program, dan pembangunan di{" "}
                  {desa.namaDesa ?? "desa"}.
                </p>
                <div
                  className="absolute top-10 right-[38%] grid h-[105px] w-[142px] rotate-[8deg] grid-cols-2 gap-[7px] rounded-[10px] border-[7px] border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) p-2.5 text-(--public-primary) shadow-[0_8px_20px_color-mix(in_srgb,black_33%,transparent)] max-[800px]:right-[18%] max-[620px]:top-[68px] max-[620px]:right-[1%] max-[620px]:h-[63px] max-[620px]:w-[78px] max-[620px]:gap-1 max-[620px]:border-4 max-[620px]:p-[5px] max-[620px]:opacity-50"
                  aria-hidden="true"
                >
                  <strong className="col-span-full text-[15px] italic max-[620px]:text-xs">
                    BERITA DESA
                  </strong>
                  <span className="row-[2/4] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_25%,transparent),color-mix(in_srgb,var(--public-primary)_12%,transparent))]" />
                  <i className="h-2 bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] max-[620px]:h-[5px]" />
                  <i className="h-2 bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] max-[620px]:h-[5px]" />
                </div>
              </div>
            </section>

            <div className="mx-auto w-[min(1180px,calc(100%_-_40px))] max-[620px]:w-[calc(100%_-_24px)]">
              <div className="my-3 mb-[25px] grid grid-cols-[minmax(0,1.85fr)_minmax(275px,0.9fr)] items-start gap-3 max-[1050px]:grid-cols-[minmax(0,1.5fr)_minmax(250px,0.85fr)] max-[800px]:grid-cols-1 max-[620px]:mt-[9px] max-[620px]:gap-2">
                <div className="grid min-w-0 gap-2.5 max-[620px]:gap-2">
                  {featured ? (
                    <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3.5 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                      <h2 className="m-0 mb-[11px] flex items-center gap-[9px] text-[19px] font-black tracking-[-0.035em] max-[620px]:text-base">
                        <Icon>▤</Icon> Berita Terbaru
                      </h2>
                      <article className="relative min-h-[380px] overflow-hidden rounded-xl bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_30%,transparent),color-mix(in_srgb,var(--public-secondary)_45%,transparent))] max-[1050px]:min-h-[330px] max-[620px]:min-h-[300px] [&>img]:object-cover">
                        {mediaUrl(featured.gambar, desa.id) ? (
                          <Image
                            src={mediaUrl(featured.gambar, desa.id)!}
                            alt={featured.judul}
                            fill
                            priority
                            unoptimized
                            sizes="(max-width: 900px) 100vw, 65vw"
                          />
                        ) : (
                          <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_25%,transparent),color-mix(in_srgb,var(--public-secondary)_35%,transparent))] text-[28px] font-black text-(--public-primary)">
                            BERITA DESA
                          </div>
                        )}
                        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(0_0_0/0.8)_0%,rgb(0_0_0/0.33)_45%,transparent_100%)]" />
                        <div className="absolute right-6 bottom-5 left-6 text-white max-[620px]:right-[13px] max-[620px]:bottom-[13px] max-[620px]:left-[13px]">
                          <span className="mb-[9px] inline-flex rounded-[9px] bg-(--public-primary) px-3 py-1.5 text-[11px] font-extrabold text-white">
                            {featured.kategori ?? "Informasi"}
                          </span>
                          <h3 className="m-0 mb-[9px] max-w-[650px] text-[25px] font-black leading-[1.12] tracking-[-0.035em] max-[620px]:text-[19px]">
                            <Link
                              href={`/berita/${encodeURIComponent(featured.slug)}`}
                              className="text-inherit no-underline"
                            >
                              {featured.judul}
                            </Link>
                          </h3>
                          <div className="flex flex-wrap gap-[17px] text-[11px] text-white/90">
                            <span>▣ {tanggal(featured.terbitPada ?? featured.createdAt)}</span>
                            <span>◉ {angka(featured.hit)} kali dibaca</span>
                          </div>
                          {featured.ringkasan ? (
                            <p className="my-3 max-w-[620px] text-xs leading-[1.5] text-white/95 max-[620px]:my-2">
                              {featured.ringkasan}
                            </p>
                          ) : null}
                          <Link
                            className="mt-px inline-flex items-center gap-3 rounded-[9px] bg-(--public-primary) px-[15px] py-[9px] text-[11px] font-black text-white no-underline"
                            href={`/berita/${encodeURIComponent(featured.slug)}`}
                          >
                            Baca Selengkapnya <b className="text-lg">→</b>
                          </Link>
                        </div>
                      </article>
                    </section>
                  ) : null}

                  <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3.5 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                    <h2 className="m-0 mb-[11px] flex items-center gap-[9px] text-[19px] font-black tracking-[-0.035em] max-[620px]:text-base">
                      <Icon>▤</Icon> {q || kategori ? "Hasil Pencarian Berita" : "Semua Berita"}
                    </h2>
                    {pageItems.length ? (
                      <div className="grid grid-cols-2 gap-[9px] max-[620px]:grid-cols-1 max-[620px]:gap-[7px]">
                        {pageItems.map((item) => (
                          <article
                            className="grid min-w-0 grid-cols-[130px_minmax(0,1fr)] gap-2.5 overflow-hidden rounded-[13px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_3px_10px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-[1050px]:grid-cols-[110px_minmax(0,1fr)] max-[620px]:grid-cols-[116px_minmax(0,1fr)] max-[620px]:gap-2 max-[620px]:p-[7px]"
                            key={item.id}
                          >
                            <Link
                              className="relative grid min-h-[145px] place-items-center overflow-hidden rounded-[9px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_12%,transparent),color-mix(in_srgb,var(--public-secondary)_18%,transparent))] text-[10px] font-black text-(--public-primary) no-underline max-[620px]:min-h-[125px] [&>img]:object-cover"
                              href={`/berita/${encodeURIComponent(item.slug)}`}
                            >
                              {mediaUrl(item.gambar, desa.id) ? (
                                <Image
                                  src={mediaUrl(item.gambar, desa.id)!}
                                  alt=""
                                  fill
                                  unoptimized
                                  sizes="(max-width: 700px) 120px, 180px"
                                />
                              ) : (
                                <span>INFO DESA</span>
                              )}
                            </Link>
                            <div className="min-w-0 py-px">
                              <span className="inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[5px] text-[9px] font-black text-(--public-primary)">
                                {item.kategori ?? "Informasi"}
                              </span>
                              <h3 className="my-[7px] text-xs font-black leading-[1.3] max-[620px]:my-1.5">
                                <Link
                                  href={`/berita/${encodeURIComponent(item.slug)}`}
                                  className="text-(--public-text) no-underline hover:text-(--public-accent)"
                                >
                                  {item.judul}
                                </Link>
                              </h3>
                              <div className="flex flex-wrap gap-[9px] text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                                <span>▣ {tanggal(item.terbitPada ?? item.createdAt)}</span>
                                <span>◉ {angka(item.hit)}</span>
                              </div>
                              {item.ringkasan ? (
                                <p className="mt-2 line-clamp-3 overflow-hidden text-[10px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] max-[620px]:text-xs max-[620px]:line-clamp-2">
                                  {item.ringkasan}
                                </p>
                              ) : null}
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] px-3 py-[22px] text-center text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-[620px]:px-2.5 max-[620px]:py-6">
                        <strong className="block text-sm text-(--public-text)">
                          {q || kategori
                            ? "Berita tidak ditemukan"
                            : "Belum ada berita yang diterbitkan"}
                        </strong>
                        <p className="mt-[7px] mb-0">
                          {q || kategori
                            ? "Coba kata kunci atau kategori lainnya."
                            : "Berita desa akan tampil di sini setelah diterbitkan."}
                        </p>
                      </div>
                    )}
                    {pageCount > 1 ? (
                      <nav
                        className="mt-[14px] mb-px flex justify-center gap-[5px]"
                        aria-label="Paginasi berita"
                      >
                        <Link
                          href={urlBerita(1, q, kategori)}
                          aria-label="Halaman pertama"
                          className="grid h-[31px] min-w-[31px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-2 text-[11px] font-extrabold text-(--public-text) no-underline max-[620px]:h-[29px] max-[620px]:min-w-[28px]"
                        >
                          «
                        </Link>
                        <Link
                          href={urlBerita(Math.max(1, safePage - 1), q, kategori)}
                          aria-label="Halaman sebelumnya"
                          className="grid h-[31px] min-w-[31px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-2 text-[11px] font-extrabold text-(--public-text) no-underline max-[620px]:h-[29px] max-[620px]:min-w-[28px]"
                        >
                          ‹
                        </Link>
                        {Array.from(
                          { length: Math.min(5, pageCount) },
                          (_, i) => Math.max(1, Math.min(pageCount - 4, safePage - 2)) + i,
                        ).map((number) => (
                          <Link
                            key={number}
                            className={
                              number === safePage
                                ? "grid h-[31px] min-w-[31px] place-items-center rounded-[7px] border border-(--public-primary) bg-(--public-primary) px-2 text-[11px] font-extrabold text-white no-underline max-[620px]:h-[29px] max-[620px]:min-w-[28px]"
                                : "grid h-[31px] min-w-[31px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-2 text-[11px] font-extrabold text-(--public-text) no-underline max-[620px]:h-[29px] max-[620px]:min-w-[28px]"
                            }
                            href={urlBerita(number, q, kategori)}
                          >
                            {number}
                          </Link>
                        ))}
                        <Link
                          href={urlBerita(Math.min(pageCount, safePage + 1), q, kategori)}
                          aria-label="Halaman berikutnya"
                          className="grid h-[31px] min-w-[31px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-2 text-[11px] font-extrabold text-(--public-text) no-underline max-[620px]:h-[29px] max-[620px]:min-w-[28px]"
                        >
                          ›
                        </Link>
                        <Link
                          href={urlBerita(pageCount, q, kategori)}
                          aria-label="Halaman terakhir"
                          className="grid h-[31px] min-w-[31px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-2 text-[11px] font-extrabold text-(--public-text) no-underline max-[620px]:h-[29px] max-[620px]:min-w-[28px]"
                        >
                          »
                        </Link>
                      </nav>
                    ) : null}
                  </section>
                </div>

                <aside className="grid min-w-0 gap-2.5 max-[800px]:grid-cols-2 max-[800px]:items-start max-[620px]:grid-cols-1 max-[620px]:gap-2">
                  <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                    <h2 className="m-0 mb-[9px] flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                      <Icon className="inline-grid h-6 w-6 flex-none place-items-center text-[22px] font-black leading-none text-(--public-primary)">
                        ⌕
                      </Icon>{" "}
                      Cari Berita
                    </h2>
                    <form
                      action="/berita"
                      method="get"
                      className="flex overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--public-text)_25%,transparent)] bg-(--public-surface)"
                    >
                      {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
                      <input
                        name="q"
                        type="search"
                        defaultValue={q}
                        placeholder="Masukkan kata kunci..."
                        aria-label="Cari berita"
                        className="w-full min-w-0 border-0 bg-transparent px-3 py-2.5 text-[11px] text-(--public-text) outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Cari"
                        className="w-[45px] flex-none cursor-pointer border-0 bg-(--public-primary) text-[21px] text-white"
                      >
                        ⌕
                      </button>
                    </form>
                  </section>
                  <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                    <h2 className="m-0 mb-[9px] flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                      <Icon className="inline-grid h-6 w-6 flex-none place-items-center text-[22px] font-black leading-none text-(--public-primary)">
                        ▤
                      </Icon>{" "}
                      Kategori Berita
                    </h2>
                    <div className="grid">
                      {visibleCategories.map((item) => {
                        const aktif =
                          (!kategori && !item.slug) || (kategori === item.slug && item.slug);
                        return (
                          <Link
                            key={item.slug || "all"}
                            href={urlBerita(1, q, item.slug)}
                            className={
                              aktif
                                ? "grid grid-cols-[27px_minmax(0,1fr)_auto] items-center gap-2 rounded-lg border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[5px] py-[6px] text-(--public-primary) no-underline last:border-b-0"
                                : "grid grid-cols-[27px_minmax(0,1fr)_auto] items-center gap-2 border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[5px] py-[6px] text-(--public-text) no-underline last:border-b-0"
                            }
                          >
                            <span className="text-center text-[19px] font-black text-(--public-primary)">
                              {item.icon}
                            </span>
                            <strong className="overflow-hidden text-[11px] font-extrabold text-ellipsis whitespace-nowrap">
                              {item.nama}
                            </strong>
                            <small
                              className={
                                aktif
                                  ? "min-w-[31px] rounded-xl bg-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] px-[7px] py-1 text-center text-[9px] font-extrabold text-(--public-primary)"
                                  : "min-w-[31px] rounded-xl bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-1 text-center text-[9px] font-extrabold text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]"
                              }
                            >
                              {angka(item.jumlah)}
                            </small>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                  <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                    <h2 className="m-0 mb-[9px] flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                      <Icon className="inline-grid h-6 w-6 flex-none place-items-center text-[22px] font-black leading-none text-(--public-primary)">
                        ♨
                      </Icon>{" "}
                      Berita Populer
                    </h2>
                    <div className="grid">
                      {popular.length ? (
                        popular.map((item) => (
                          <Link
                            key={item.id}
                            href={`/berita/${encodeURIComponent(item.slug)}`}
                            className="grid grid-cols-[105px_minmax(0,1fr)] gap-[9px] border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-[7px] text-(--public-text) no-underline last:border-0 last:pb-0"
                          >
                            <span className="relative min-h-[60px] overflow-hidden rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] [&>img]:object-cover">
                              {mediaUrl(item.gambar, desa.id) ? (
                                <Image
                                  src={mediaUrl(item.gambar, desa.id)!}
                                  alt=""
                                  fill
                                  unoptimized
                                  sizes="110px"
                                />
                              ) : null}
                            </span>
                            <span className="grid min-w-0 content-center gap-[5px]">
                              <strong className="line-clamp-2 overflow-hidden text-[10px] font-black leading-[1.3]">
                                {item.judul}
                              </strong>
                              <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                                ▣ {tanggal(item.terbitPada ?? item.createdAt)}　◉ {angka(item.hit)}
                              </small>
                            </span>
                          </Link>
                        ))
                      ) : (
                        <p className="m-0 rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] px-3 py-[22px] text-center text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                          Belum ada berita populer.
                        </p>
                      )}
                    </div>
                  </section>
                  <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                    <div className="flex items-center justify-between gap-1.5">
                      <h2 className="m-0 flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                        <Icon className="inline-grid h-6 w-6 flex-none place-items-center text-[22px] font-black leading-none text-(--public-primary)">
                          ▦
                        </Icon>{" "}
                        Agenda Kegiatan
                      </h2>
                      <Link
                        href="/agenda"
                        className="whitespace-nowrap text-[9px] font-extrabold text-(--public-primary) no-underline"
                      >
                        Lihat Semua →
                      </Link>
                    </div>
                    <div className="mt-2 grid">
                      {agenda.length ? (
                        agenda.map((item) => {
                          const date = new Date(`${item.mulai}T00:00:00`);
                          const day = new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(
                            date,
                          );
                          const month = new Intl.DateTimeFormat("id-ID", { month: "short" }).format(
                            date,
                          );
                          return (
                            <div
                              className="grid grid-cols-[48px_minmax(0,1fr)] gap-[9px] border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-2 last:border-0 last:pb-0"
                              key={item.id}
                            >
                              <span className="grid min-h-[48px] content-center justify-items-center rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-(--public-primary)">
                                <b className="text-[18px] leading-none">{day}</b>
                                <small className="text-[9px] font-extrabold">{month}</small>
                              </span>
                              <span className="grid min-w-0 content-center gap-[3px]">
                                <strong className="text-[10px] font-black leading-[1.3]">
                                  {item.judul}
                                </strong>
                                <small className="overflow-hidden text-ellipsis text-[9px] leading-[1.3] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                                  {item.deskripsi ?? item.kategori}
                                </small>
                                <small className="overflow-hidden text-ellipsis text-[9px] leading-[1.3] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                                  ◷{" "}
                                  {item.jamMulai
                                    ? `${item.jamMulai} WIB`
                                    : "Waktu belum ditentukan"}
                                  {item.lokasi ? ` – ${item.lokasi}` : ""}
                                </small>
                              </span>
                            </div>
                          );
                        })
                      ) : (
                        <p className="m-0 rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] px-3 py-[22px] text-center text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                          Belum ada agenda mendatang.
                        </p>
                      )}
                    </div>
                  </section>
                </aside>
              </div>
            </div>
          </>
        )}
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
