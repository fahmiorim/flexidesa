import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { agendaMendatang } from "@/features/info-desa/agenda/application/agenda-use-cases";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getStatistikDesa } from "@/features/info-desa/desa/application/statistik-desa";
import {
  daftarBerita,
  daftarDokumenPublik,
  profilDesaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { isSafeDocumentLink } from "@/features/info-desa/publik/domain/dokumen";
import { mediaUrl } from "@/lib/media-url";
import { plainText } from "@/lib/plain-text";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const dynamic = "force-dynamic";

function dateLabel(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value + "T00:00:00");
  if (Number.isNaN(date.getTime())) return "Tanggal belum tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}
function number(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

export const metadata: Metadata = {
  title: "Informasi Desa",
  description: "Pusat informasi resmi, dokumen, berita, dan agenda desa.",
};

export default async function InformasiDesaPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [profil, statistik, berita, agenda, dokumen] = await Promise.all([
    profilDesaPublik(desa.id),
    getStatistikDesa(desa.id),
    daftarBerita(desa.id, { limit: 4 }),
    agendaMendatang(desa.id, 4),
    daftarDokumenPublik(desa.id),
  ]);
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const informationGroups = [
    {
      title: "Profil Desa",
      description: "Kenali identitas, sejarah, visi dan misi desa.",
      href: "/profil",
      icon: "⌂",
      tone: "blue",
    },
    {
      title: "Pemerintahan Desa",
      description: "Informasi pemerintah dan perangkat desa.",
      href: "/pemerintahan",
      icon: "♙",
      tone: "purple",
    },
    {
      title: "Wilayah Desa",
      description: "Wilayah administratif dan pembagian dusun.",
      href: "/wilayah",
      icon: "⌖",
      tone: "green",
    },
    {
      title: "Data Statistik",
      description: "Data kependudukan dan gambaran statistik desa.",
      href: "/statistik",
      icon: "▥",
      tone: "orange",
    },
    {
      title: "Potensi Desa",
      description: "Potensi dan sumber daya unggulan desa.",
      href: "/potensi",
      icon: "♧",
      tone: "teal",
    },
    {
      title: "APBDes",
      description: "Transparansi anggaran dan realisasi keuangan.",
      href: "/transparansi/apbdes",
      icon: "▤",
      tone: "pink",
    },
  ];
  return (
    // Kelas `site` dipertahankan: token tema `--public-*` disuntik lewat
    // selektor `main[class*="site"]` di public-site-layout.tsx.
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/informasi" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/informasi"
        surface="konten"
      >
        <section className="overflow-hidden bg-[radial-gradient(ellipse_at_82%_20%,color-mix(in_srgb,var(--public-primary)_55%,white)_0,transparent_36%),linear-gradient(110deg,var(--public-primary),color-mix(in_srgb,var(--public-primary)_65%,var(--public-accent))_58%,var(--public-accent))] text-white">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[560px]:w-[calc(100%-24px)]">
            <nav className="flex gap-[10px] pt-[13px] text-[11px] text-white/85">
              <Link href="/" className="text-white">
                Beranda
              </Link>
              <span>›</span>
              <span>Informasi</span>
              <span>›</span>
              <span>Informasi Desa</span>
            </nav>
            <div className="grid min-h-[235px] grid-cols-[1.2fr_0.8fr] items-center max-[800px]:grid-cols-[1fr_0.6fr] max-[560px]:grid-cols-1">
              <div className="py-[22px] pb-[30px] max-[560px]:pb-[10px]">
                <span className="inline-block rounded-[20px] border border-white/25 bg-white/10 px-[11px] py-[6px] text-[10px] font-black tracking-[1.5px] text-white">
                  PORTAL INFORMASI RESMI
                </span>
                <h1 className="my-[13px] mb-[9px] max-w-[700px] font-(--public-heading-font) text-[clamp(34px,4.5vw,48px)] leading-[1.08] font-[950] tracking-[-1.5px] text-white max-[560px]:text-[31px]">
                  Informasi Desa {desa.namaDesa ?? ""}
                </h1>
                <p className="m-0 max-w-[620px] text-[14px] leading-[1.7] text-white/90">
                  Pusat informasi resmi desa.
                </p>
                <div className="mt-4 text-[11px] text-white/85">
                  ⌖　{location || "Informasi wilayah belum dilengkapi"}
                </div>
              </div>
              <div className="relative grid min-h-[190px] place-items-center max-[560px]:hidden">
                <div className="relative z-[1] grid h-[145px] w-[230px] rotate-[-5deg] content-center justify-items-center rounded-[20px] border border-white/45 bg-[linear-gradient(135deg,rgba(255,255,255,0.93),rgba(223,234,255,0.86))] text-(--public-secondary) shadow-[0_18px_45px_rgba(6,29,86,0.25)] max-[800px]:scale-[0.85]">
                  <span className="text-[11px] font-black tracking-[4px]">INFORMASI</span>
                  <strong className="text-[39px] font-[950] tracking-[2px]">DESA</strong>
                  <i className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)] not-italic">
                    Terbuka · Akurat · Terpercaya
                  </i>
                </div>
                <div className="absolute h-[180px] w-[180px] rounded-full border border-white/25 shadow-[0_0_0_25px_rgba(255,255,255,0.04),0_0_0_50px_rgba(255,255,255,0.03)]" />
              </div>
            </div>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).informasi}
          className="inf mx-auto w-[min(1180px,calc(100%-40px))] pt-4 pb-[30px] max-[560px]:w-[calc(100%-24px)]"
        >
          <section className="inf-sambut flex items-center justify-between gap-[25px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[27px] py-[23px] shadow-[0_5px_18px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-[560px]:p-4">
            <div>
              <span className="block text-[9px] font-[950] tracking-[1.4px] text-(--public-accent)">
                SELAMAT DATANG
              </span>
              <h2 className="my-[6px] font-(--public-heading-font) text-[21px] font-[950] tracking-[-0.5px] text-(--public-text) max-[560px]:text-[17px]">
                Pusat Informasi {desa.namaDesa ?? "Desa"}
              </h2>
              <p className="m-0 max-w-[850px] text-[11px] leading-[1.8] text-[color-mix(in_srgb,var(--public-text)_62%,transparent)]">
                {plainText(profil?.sambutan, 520) ||
                  "Selamat datang di portal informasi resmi " +
                    (desa.namaDesa ?? "desa") +
                    ". Temukan informasi pemerintahan, layanan, data, dokumen, serta kegiatan desa melalui halaman ini."}
              </p>
              <Link
                href="/profil"
                className="mt-[13px] inline-block rounded-lg bg-(--public-primary) px-[13px] py-[9px] text-[10px] font-black text-white"
              >
                Kenali Desa Kami　→
              </Link>
            </div>
            <div className="grid h-[82px] w-[82px] shrink-0 place-items-center rounded-[22px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[49px] text-(--public-primary) max-[560px]:h-[55px] max-[560px]:w-[55px] max-[560px]:text-[32px]">
              ⌂
            </div>
          </section>
          <section className="inf-angka mt-3 grid grid-cols-4 gap-[11px] max-[800px]:grid-cols-2 max-[560px]:gap-[7px]">
            <article className="flex items-center gap-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[15px] max-[560px]:gap-2 max-[560px]:p-[10px]">
              <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[22px] text-(--public-primary) max-[560px]:h-[34px] max-[560px]:w-[34px] max-[560px]:text-[18px]">
                ♙
              </span>
              <div className="flex flex-wrap items-baseline gap-1">
                <small className="w-full text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                  Jumlah Penduduk
                </small>
                <strong className="text-[23px] font-[950] text-(--public-text) max-[560px]:text-[19px]">
                  {number(statistik.total)}
                </strong>
                <em className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)] not-italic">
                  Jiwa
                </em>
              </div>
            </article>
            <article className="flex items-center gap-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[15px] max-[560px]:gap-2 max-[560px]:p-[10px]">
              <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[22px] text-(--public-accent) max-[560px]:h-[34px] max-[560px]:w-[34px] max-[560px]:text-[18px]">
                ⌂
              </span>
              <div className="flex flex-wrap items-baseline gap-1">
                <small className="w-full text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                  Kepala Keluarga
                </small>
                <strong className="text-[23px] font-[950] text-(--public-text) max-[560px]:text-[19px]">
                  {number(statistik.keluarga)}
                </strong>
                <em className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)] not-italic">
                  KK
                </em>
              </div>
            </article>
            <article className="flex items-center gap-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[15px] max-[560px]:gap-2 max-[560px]:p-[10px]">
              <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-secondary)_10%,transparent)] text-[22px] text-(--public-secondary) max-[560px]:h-[34px] max-[560px]:w-[34px] max-[560px]:text-[18px]">
                ▦
              </span>
              <div className="flex flex-wrap items-baseline gap-1">
                <small className="w-full text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                  Dusun Terdata
                </small>
                <strong className="text-[23px] font-[950] text-(--public-text) max-[560px]:text-[19px]">
                  {number(statistik.perDusun.filter((item) => item.label !== "Belum diisi").length)}
                </strong>
                <em className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)] not-italic">
                  Dusun
                </em>
              </div>
            </article>
            <article className="flex items-center gap-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[15px] max-[560px]:gap-2 max-[560px]:p-[10px]">
              <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] text-[22px] text-(--public-primary) max-[560px]:h-[34px] max-[560px]:w-[34px] max-[560px]:text-[18px]">
                ▤
              </span>
              <div className="flex flex-wrap items-baseline gap-1">
                <small className="w-full text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                  Dokumen Publik
                </small>
                <strong className="text-[23px] font-[950] text-(--public-text) max-[560px]:text-[19px]">
                  {number(dokumen.length)}
                </strong>
                <em className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)] not-italic">
                  Dokumen
                </em>
              </div>
            </article>
          </section>
          <section className="inf-jelajah mt-[23px]">
            <div className="mb-[11px] flex items-end justify-between gap-3 max-[560px]:flex-col max-[560px]:items-start">
              <div>
                <span className="block text-[9px] font-[950] tracking-[1.4px] text-(--public-accent)">
                  JELAJAHI DESA
                </span>
                <h2 className="my-[6px] font-(--public-heading-font) text-[19px] font-[950] tracking-[-0.5px] text-(--public-text) max-[560px]:text-[17px]">
                  Informasi Umum Desa
                </h2>
                <p className="mt-[3px] mb-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Akses informasi penting tentang {desa.namaDesa ?? "desa"}.
                </p>
              </div>
              <Link
                href="/profil"
                className="text-[10px] font-black whitespace-nowrap text-(--public-primary)"
              >
                Lihat Profil Desa　→
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-[10px] max-[800px]:grid-cols-2 max-[560px]:grid-cols-1">
              {informationGroups.map((item) => (
                <Link
                  href={item.href}
                  key={item.href}
                  className="flex items-center gap-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] text-(--public-text) shadow-[0_3px_12px_color-mix(in_srgb,var(--public-text)_5%,transparent)]"
                >
                  <span
                    className={
                      item.tone === "blue"
                        ? "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[23px] text-(--public-primary)"
                        : item.tone === "purple"
                          ? "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[23px] text-(--public-accent)"
                          : item.tone === "green"
                            ? "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-secondary)_10%,transparent)] text-[23px] text-(--public-secondary)"
                            : item.tone === "orange"
                              ? "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] text-[23px] text-(--public-primary)"
                              : item.tone === "teal"
                                ? "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_8%,transparent)] text-[23px] text-(--public-accent)"
                                : "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-secondary)_16%,transparent)] text-[23px] text-(--public-secondary)"
                    }
                  >
                    {item.icon}
                  </span>
                  <div className="flex-1">
                    <h3 className="m-0 mb-1 font-(--public-heading-font) text-[12px] font-[950] text-(--public-text)">
                      {item.title}
                    </h3>
                    <p className="m-0 text-[9px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      {item.description}
                    </p>
                  </div>
                  <b className="text-[20px] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                    ›
                  </b>
                </Link>
              ))}
            </div>
          </section>
          <div className="inf-pasang mt-[18px] grid grid-cols-2 gap-3 max-[800px]:grid-cols-1">
            <section className="inf-berita rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[560px]:p-3">
              <div className="mb-[11px] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[9px] font-[950] tracking-[1.4px] text-(--public-accent)">
                    KABAR TERBARU
                  </span>
                  <h2 className="my-[6px] mb-0 font-(--public-heading-font) text-[19px] font-[950] tracking-[-0.5px] text-(--public-text)">
                    Berita & Pengumuman
                  </h2>
                </div>
                <Link
                  href="/berita"
                  className="text-[10px] font-black whitespace-nowrap text-(--public-primary)"
                >
                  Semua Berita →
                </Link>
              </div>
              {berita.length ? (
                <div className="grid gap-2">
                  {berita.map((item) => (
                    <article
                      key={item.id}
                      className="flex gap-[10px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-surface)_70%,var(--public-background))] p-[9px]"
                    >
                      <div className="relative grid h-[65px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[12px] font-black text-(--public-primary)">
                        {mediaUrl(item.gambar, desa.id) ? (
                          <Image
                            src={mediaUrl(item.gambar, desa.id)!}
                            alt=""
                            fill
                            unoptimized
                            sizes="100px"
                            className="object-cover"
                          />
                        ) : (
                          <span>INFO</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <small className="text-[8px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                          {item.kategori ?? "Informasi"}　·　
                          {dateLabel(item.terbitPada ?? item.createdAt)}
                        </small>
                        <h3 className="my-1 font-(--public-heading-font) text-[11px] leading-[1.4] text-(--public-text)">
                          <Link
                            href={
                              item.kategoriSlug === "pengumuman"
                                ? "/pengumuman/" + encodeURIComponent(item.slug)
                                : "/berita/" + encodeURIComponent(item.slug)
                            }
                            className="text-(--public-text)"
                          >
                            {item.judul}
                          </Link>
                        </h3>
                        <p className="m-0 text-[9px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                          {plainText(item.ringkasan) || "Baca informasi selengkapnya."}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] p-[22px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                  Belum ada berita atau pengumuman yang diterbitkan.
                </div>
              )}
            </section>
            <section className="inf-agenda rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[560px]:p-3">
              <div className="mb-[11px] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[9px] font-[950] tracking-[1.4px] text-(--public-accent)">
                    JADWAL DESA
                  </span>
                  <h2 className="my-[6px] mb-0 font-(--public-heading-font) text-[19px] font-[950] tracking-[-0.5px] text-(--public-text)">
                    Agenda Kegiatan
                  </h2>
                </div>
                <Link
                  href="/agenda"
                  className="text-[10px] font-black whitespace-nowrap text-(--public-primary)"
                >
                  Semua Agenda →
                </Link>
              </div>
              {agenda.length ? (
                <div className="grid gap-2">
                  {agenda.map((item) => (
                    <Link
                      href={"/agenda/" + item.id}
                      key={item.id}
                      className="grid gap-[5px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-surface)_70%,var(--public-background))] p-[11px] text-(--public-text)"
                    >
                      <span className="text-[9px] font-black text-(--public-accent)">
                        {dateLabel(item.mulai)}
                      </span>
                      <strong className="text-[11px]">{item.judul}</strong>
                      <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                        ◷　
                        {item.jamMulai
                          ? item.jamMulai.slice(0, 5) + " WIB"
                          : "Waktu belum ditentukan"}
                        　·　{item.lokasi ?? "Lokasi belum ditentukan"}
                      </small>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] p-[22px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                  Belum ada agenda yang dipublikasikan.
                </div>
              )}
            </section>
          </div>
          <section className="inf-dok mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[560px]:p-3">
            <div className="mb-[11px] flex items-center justify-between gap-3">
              <div>
                <span className="block text-[9px] font-[950] tracking-[1.4px] text-(--public-accent)">
                  TRANSPARANSI INFORMASI
                </span>
                <h2 className="my-[6px] mb-0 font-(--public-heading-font) text-[19px] font-[950] tracking-[-0.5px] text-(--public-text)">
                  Dokumen Publik Desa
                </h2>
                <p className="mt-[3px] mb-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Dokumen resmi yang dipublikasikan pemerintah desa.
                </p>
              </div>
              <Link
                href="/dokumen"
                className="text-[10px] font-black whitespace-nowrap text-(--public-primary)"
              >
                Lihat Semua Dokumen →
              </Link>
            </div>
            {dokumen.length ? (
              <div className="grid gap-2">
                {dokumen.slice(0, 5).map((doc) => (
                  <article
                    key={doc.id}
                    className="flex items-center gap-[11px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] p-[10px] max-[560px]:items-start"
                  >
                    <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[20px] text-(--public-accent)">
                      ▤
                    </span>
                    <div className="flex-1">
                      <h3 className="m-0 mb-1 font-(--public-heading-font) text-[11px] text-(--public-text)">
                        {doc.nama}
                      </h3>
                      <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                        {doc.kategori}
                        {doc.tahun ? " · " + doc.tahun : ""}
                        {doc.nomor ? " · " + doc.nomor : ""}
                      </small>
                    </div>
                    {doc.tautan && isSafeDocumentLink(doc.tautan) ? (
                      <a
                        href={doc.tautan}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] font-black text-(--public-primary)"
                      >
                        Buka ↗
                      </a>
                    ) : mediaUrl(doc.berkas, desa.id) ? (
                      <a
                        href={mediaUrl(doc.berkas, desa.id)!}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] font-black text-(--public-primary)"
                      >
                        Buka berkas ↗
                      </a>
                    ) : (
                      <span className="text-[9px] font-black text-(--public-primary) max-[560px]:whitespace-nowrap">
                        Berkas belum tersedia
                      </span>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] p-[22px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]">
                Belum ada dokumen publik yang tersedia.
              </div>
            )}
          </section>
          <section className="inf-ajak mt-[13px] flex items-center justify-between gap-[15px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-accent)_10%,var(--public-surface))] px-[22px] py-[18px] max-[560px]:flex-col max-[560px]:items-start">
            <div>
              <h2 className="m-0 mb-[5px] font-(--public-heading-font) text-[17px] font-[950] text-(--public-text)">
                Butuh Informasi Lebih Lanjut?
              </h2>
              <p className="m-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Hubungi pemerintah {desa.namaDesa ?? "desa"} melalui kanal kontak resmi.
              </p>
            </div>
            <Link
              href="/kontak"
              className="rounded-[22px] bg-(--public-primary) px-4 py-[11px] text-[10px] font-black whitespace-nowrap text-white max-[560px]:w-full max-[560px]:text-center"
            >
              Hubungi Kami　→
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
