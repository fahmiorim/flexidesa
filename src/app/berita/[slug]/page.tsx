import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { agendaMendatang } from "@/features/info-desa/agenda/application/agenda-use-cases";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  catatKunjunganBerita,
  daftarBerita,
  daftarKategoriBerita,
  daftarPerangkatPublik,
  detailBerita,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { bacaPengaturan } from "@/features/pengaturan/pengaturan/application/pengaturan-use-cases";
import { mediaUrl } from "@/lib/media-url";
import { sanitasiHtml, teksPolos } from "@/lib/sanitize";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";
import { KomentarBerita } from "./komentar-berita";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

function tanggal(value: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(value);
}
function tanggalJam(value: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(value);
}
function angka(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}
function excerpt(value: string | null, limit = 100) {
  return teksPolos(value ?? "").slice(0, limit);
}
function judulOrang(nama: string, belakang: string | null) {
  return [nama, belakang].filter(Boolean).join(" ");
}

export async function generateMetadata({ params }: Props) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const berita = await detailBerita(desa.id, slug);
  if (!berita) return { title: "Berita tidak ditemukan" };
  return {
    title: berita.judul,
    description: excerpt(berita.ringkasan || berita.isi, 160),
  };
}

export default async function DetailBeritaPage({ params }: Props) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const tema = await muatTemaPublik(desa.id);
  const berita = await detailBerita(desa.id, slug);
  if (!berita) notFound();
  await catatKunjunganBerita(berita.id);

  const [pengaturan, semuaBerita, kategoriBerita, agenda, perangkat] = await Promise.all([
    bacaPengaturan(desa.id),
    daftarBerita(desa.id, { limit: 30 }),
    daftarKategoriBerita(desa.id),
    agendaMendatang(desa.id, 3),
    daftarPerangkatPublik(desa.id),
  ]);
  const image = mediaUrl(berita.gambar, desa.id);
  const date = berita.terbitPada ?? berita.createdAt;
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const related = semuaBerita.filter((item) => item.id !== berita.id).slice(0, 3);
  const popular = [...semuaBerita]
    .filter((item) => item.id !== berita.id)
    .sort((a, b) => b.hit - a.hit)
    .slice(0, 3);
  const kepalaDesa = perangkat.find((item) =>
    (item.jabatan ?? "").toLocaleLowerCase("id-ID").includes("kepala desa"),
  );
  const authorName = kepalaDesa
    ? judulOrang(kepalaDesa.nama, kepalaDesa.gelarBelakang)
    : "Admin Desa";
  const authorImage = kepalaDesa ? mediaUrl(kepalaDesa.foto, desa.id) : null;
  const shareUrl = encodeURIComponent(`/berita/${encodeURIComponent(berita.slug)}`);
  const shareText = encodeURIComponent(berita.judul);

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
              <Link href="/berita" className="text-inherit no-underline">
                Berita Desa
              </Link>
              <span>›</span>
              <span>Detail Berita</span>
            </nav>
            <h1 className="mt-2.5 mb-[5px] text-[34px] font-black leading-[1.1] tracking-[-0.04em] text-white max-[620px]:text-[27px]">
              Berita Desa
            </h1>
            <p className="m-0 max-w-[430px] text-[13px] leading-[1.5] text-white/90 max-[620px]:max-w-[260px] max-[620px]:text-xs">
              Informasi terbaru seputar kegiatan, program, dan pembangunan di{" "}
              {desa.namaDesa ?? "desa"}.
            </p>
          </div>
        </section>

        <div className="mx-auto w-[min(1180px,calc(100%_-_40px))] max-[620px]:w-[calc(100%_-_24px)]">
          <div
            data-tata={resepTata(tema?.slug).detail}
            className="dtl dtl-berita my-3 mb-[25px] grid grid-cols-[minmax(0,1.85fr)_minmax(275px,0.9fr)] items-start gap-3 max-[900px]:grid-cols-1 max-[620px]:mt-[9px] max-[620px]:gap-2"
          >
            <div className="dtl-utama grid min-w-0 gap-2.5">
              <article className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-3">
                <span className="inline-flex rounded-lg bg-(--public-primary) px-3 py-[5px] text-[11px] font-extrabold text-white">
                  {berita.kategori ?? "Informasi"}
                </span>
                <h2 className="mt-2 mb-2.5 text-[27px] font-black leading-[1.12] tracking-[-0.04em] text-(--public-text) max-[620px]:text-[22px]">
                  {berita.judul}
                </h2>
                <div className="mb-[15px] flex flex-wrap items-center gap-3 text-[11px] text-(--public-text) max-[620px]:gap-[7px] max-[620px]:text-xs">
                  <span>▣ {tanggalJam(date)} WIB</span>
                  <i className="h-[15px] w-px bg-[color-mix(in_srgb,var(--public-text)_15%,transparent)]" />
                  <span>◉ {angka(berita.hit + 1)} kali dibaca</span>
                  <i className="h-[15px] w-px bg-[color-mix(in_srgb,var(--public-text)_15%,transparent)]" />
                  <span>♙ Admin Desa</span>
                </div>
                {image ? (
                  <div className="relative aspect-[16/7] min-h-[260px] overflow-hidden rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] max-[620px]:aspect-[4/3] max-[620px]:min-h-[190px] [&>img]:object-cover">
                    <Image
                      src={image}
                      alt={berita.judul}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 850px) 100vw, 65vw"
                    />
                  </div>
                ) : (
                  <div className="grid aspect-[16/7] min-h-[260px] place-items-center overflow-hidden rounded-[11px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_25%,transparent),color-mix(in_srgb,var(--public-secondary)_35%,transparent))] text-[25px] font-black text-(--public-primary) max-[620px]:aspect-[4/3] max-[620px]:min-h-[190px]">
                    BERITA DESA
                  </div>
                )}
                <div
                  className="mt-4 text-sm leading-[1.55] text-(--public-text) [overflow-wrap:anywhere] max-[620px]:text-xs [&_a]:text-(--public-primary) [&_a]:underline [&_blockquote]:my-[15px] [&_blockquote]:rounded-lg [&_blockquote]:border-l-4 [&_blockquote]:border-l-(--public-primary) [&_blockquote]:bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] [&_blockquote]:px-4 [&_blockquote]:py-[14px] [&_h2]:mb-2 [&_h2]:mt-[18px] [&_h2]:leading-[1.25] [&_h3]:mb-2 [&_h3]:mt-[18px] [&_h3]:leading-[1.25] [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[9px] [&_p]:mb-2.5"
                  dangerouslySetInnerHTML={{ __html: sanitasiHtml(berita.isi) }}
                />
                {berita.dokumen ? (
                  <a
                    className="my-2 inline-flex text-xs font-extrabold text-(--public-primary) no-underline"
                    href={mediaUrl(berita.dokumen, desa.id) ?? "#"}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Unduh dokumen pendukung ↗
                  </a>
                ) : null}
                <div className="mt-[14px] flex flex-wrap items-center justify-between gap-3 border-t border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pt-[11px] max-[620px]:items-start">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <strong className="text-(--public-text)">♡ Tag:</strong>
                    <span className="rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[9px] py-[5px] text-[10px] font-extrabold text-(--public-primary)">
                      {berita.kategori ?? "Berita Desa"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] max-[620px]:ml-auto">
                    <strong className="text-(--public-text)">Bagikan:</strong>
                    <a
                      href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Bagikan ke WhatsApp"
                      className="grid h-[26px] w-[26px] place-items-center rounded-md bg-[#0bbf56] text-sm font-black text-white no-underline"
                    >
                      ◉
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Bagikan ke Facebook"
                      className="grid h-[26px] w-[26px] place-items-center rounded-md bg-[#1877f2] text-sm font-black text-white no-underline"
                    >
                      f
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Bagikan ke X"
                      className="grid h-[26px] w-[26px] place-items-center rounded-md bg-[#111111] text-sm font-black text-white no-underline"
                    >
                      𝕏
                    </a>
                    <a
                      href={`mailto:?subject=${shareText}&body=${shareUrl}`}
                      aria-label="Bagikan melalui email"
                      className="grid h-[26px] w-[26px] place-items-center rounded-md bg-[#7025ef] text-sm font-black text-white no-underline"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </article>

              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-3">
                <h2 className="m-0 mb-2.5 flex items-center gap-2 text-base font-black text-(--public-text)">
                  <span className="text-[22px] text-(--public-primary)">♧</span> Berita Terkait
                </h2>
                {related.length ? (
                  <div className="grid grid-cols-3 gap-[9px] max-[620px]:grid-cols-1">
                    {related.map((item) => (
                      <Link
                        className="grid min-w-0 grid-cols-[88px_minmax(0,1fr)] gap-2 rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[7px] text-(--public-text) no-underline max-[900px]:grid-cols-[75px_minmax(0,1fr)] max-[620px]:grid-cols-[100px_minmax(0,1fr)]"
                        key={item.id}
                        href={`/berita/${encodeURIComponent(item.slug)}`}
                      >
                        <span className="relative min-h-[72px] overflow-hidden rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] max-[620px]:min-h-[75px] [&>img]:object-cover">
                          {mediaUrl(item.gambar, desa.id) ? (
                            <Image
                              src={mediaUrl(item.gambar, desa.id)!}
                              alt=""
                              fill
                              unoptimized
                              sizes="100px"
                            />
                          ) : null}
                        </span>
                        <span className="grid min-w-0 content-center gap-[5px]">
                          <small className="max-w-full justify-self-start overflow-hidden text-ellipsis whitespace-nowrap rounded-md bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-1.5 py-1 text-[8px] font-black text-(--public-primary)">
                            {item.kategori ?? "Informasi"}
                          </small>
                          <strong className="line-clamp-3 overflow-hidden text-[9px] font-black leading-[1.3] max-[620px]:text-xs">
                            {item.judul}
                          </strong>
                          <em className="whitespace-nowrap text-[8px] not-italic text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-[620px]:text-xs">
                            ▣ {tanggal(item.terbitPada ?? item.createdAt)}　◉ {angka(item.hit)}
                          </em>
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="m-0 rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] px-3 py-[22px] text-center text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    Belum ada berita terkait.
                  </p>
                )}
              </section>

              <KomentarBerita
                slug={berita.slug}
                enabled={berita.bolehKomentar && pengaturan.komentarAktif}
              />
            </div>

            <aside className="dtl-samping grid min-w-0 gap-2.5 max-[900px]:grid-cols-2 max-[900px]:items-start max-[620px]:grid-cols-1 max-[620px]:gap-2">
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                <h2 className="m-0 mb-[9px] flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                  <span className="inline-grid h-[25px] w-[25px] place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-xl text-(--public-primary)">
                    ♟
                  </span>{" "}
                  Tentang Penulis
                </h2>
                <div className="flex items-center gap-3 border-t border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pt-[9px]">
                  <span className="relative grid h-[58px] w-[58px] flex-none place-items-center overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[25px] text-(--public-primary) [&>img]:object-cover">
                    {authorImage ? (
                      <Image src={authorImage} alt="" fill unoptimized sizes="60px" />
                    ) : logoUrl ? (
                      <Image src={logoUrl} alt="" fill unoptimized sizes="60px" />
                    ) : (
                      "♟"
                    )}
                  </span>
                  <span className="grid min-w-0 gap-[3px]">
                    <strong className="text-xs font-black">{authorName}</strong>
                    <small className="text-[10px] leading-[1.35] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]">
                      {kepalaDesa ? "Kepala Desa" : "Pengelola Sistem Informasi Desa"}
                    </small>
                    <small className="text-[10px] leading-[1.35] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]">
                      {desa.namaDesa ?? "Pemerintah Desa"}.
                    </small>
                  </span>
                </div>
              </section>
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                <h2 className="m-0 mb-[9px] flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                  <span className="inline-grid h-[25px] w-[25px] place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-secondary)_20%,transparent)] text-xl text-(--public-secondary)">
                    ♨
                  </span>{" "}
                  Berita Populer
                </h2>
                <div className="grid">
                  {popular.length ? (
                    popular.map((item) => (
                      <Link
                        key={item.id}
                        href={`/berita/${encodeURIComponent(item.slug)}`}
                        className="grid grid-cols-[95px_minmax(0,1fr)] gap-[9px] border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-[7px] text-(--public-text) no-underline last:border-0 last:pb-0"
                      >
                        <span className="relative min-h-[62px] overflow-hidden rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] [&>img]:object-cover">
                          {mediaUrl(item.gambar, desa.id) ? (
                            <Image
                              src={mediaUrl(item.gambar, desa.id)!}
                              alt=""
                              fill
                              unoptimized
                              sizes="100px"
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
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                <h2 className="m-0 mb-[9px] flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                  <span className="inline-grid h-[25px] w-[25px] place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-xl text-(--public-primary)">
                    ▣
                  </span>{" "}
                  Kategori Berita
                </h2>
                <div className="grid">
                  <Link
                    href="/berita"
                    className="grid grid-cols-[26px_minmax(0,1fr)] items-center gap-2 border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-1 py-[6px] text-(--public-text) no-underline last:border-b-0"
                  >
                    <span className="text-center text-[19px] font-black text-(--public-primary)">
                      ▤
                    </span>
                    <strong className="overflow-hidden text-[10px] font-extrabold text-ellipsis whitespace-nowrap">
                      Semua Berita
                    </strong>
                  </Link>
                  {kategoriBerita.map((item, i) => (
                    <Link
                      href={`/berita?kategori=${encodeURIComponent(item.slug)}`}
                      key={item.id}
                      className="grid grid-cols-[26px_minmax(0,1fr)] items-center gap-2 border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-1 py-[6px] text-(--public-text) no-underline last:border-b-0"
                    >
                      <span className="text-center text-[19px] font-black text-(--public-primary)">
                        {["♧", "▱", "♙", "♡", "♧", "♻"][i % 6]}
                      </span>
                      <strong className="overflow-hidden text-[10px] font-extrabold text-ellipsis whitespace-nowrap">
                        {item.nama}
                      </strong>
                    </Link>
                  ))}
                </div>
              </section>
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-2.5">
                <div className="flex items-center justify-between gap-1.5">
                  <h2 className="m-0 flex items-center gap-[9px] text-[15px] font-black tracking-[-0.035em] max-[620px]:text-sm">
                    <span className="inline-grid h-[25px] w-[25px] place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-xl text-(--public-primary)">
                      ▦
                    </span>{" "}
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
                      const d = new Date(`${item.mulai}T00:00:00`);
                      return (
                        <div
                          className="grid grid-cols-[50px_minmax(0,1fr)] gap-[9px] border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-2 last:border-0 last:pb-0"
                          key={item.id}
                        >
                          <span className="grid min-h-[48px] content-center justify-items-center rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-(--public-primary)">
                            <b className="text-[18px] leading-none">
                              {new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(d)}
                            </b>
                            <small className="text-[9px] font-extrabold">
                              {new Intl.DateTimeFormat("id-ID", { month: "short" }).format(d)}
                            </small>
                          </span>
                          <span className="grid min-w-0 content-center gap-[3px]">
                            <strong className="text-[10px] font-black leading-[1.3]">
                              {item.judul}
                            </strong>
                            <small className="overflow-hidden text-ellipsis text-[9px] leading-[1.3] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                              {item.deskripsi ?? item.kategori}
                            </small>
                            <small className="overflow-hidden text-ellipsis text-[9px] leading-[1.3] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                              ◷ {item.jamMulai ? item.jamMulai + " WIB" : "Waktu belum ditentukan"}
                              {item.lokasi ? " – " + item.lokasi : ""}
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
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
