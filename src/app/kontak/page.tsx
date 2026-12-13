import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarFaqKontak,
  pengaturanKontakPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { KontakFaq } from "./kontak-faq";

export const metadata: Metadata = {
  title: "Kontak & Pengaduan",
  description: "Alamat, kontak, dan saluran pengaduan pemerintah desa.",
};
export const dynamic = "force-dynamic";
function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

function socialUrl(value: string, base: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return base + encodeURIComponent(trimmed.replace(/^@/, ""));
  }
}

export default async function KontakPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [settings, faq] = await Promise.all([
    pengaturanKontakPublik(desa.id),
    daftarFaqKontak(desa.id),
  ]);
  const location = locationLabel(desa);
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const officePhotoUrl = mediaUrl(desa.fotoKantor, desa.id);
  const phone = settings.telepon || desa.telepon?.trim() || "";
  const phoneDigits = phone.replace(/\D/g, "");
  const whatsapp = settings.whatsapp || phone;
  const whatsappDigits = whatsapp.replace(/\D/g, "");
  const whatsappNumber = whatsappDigits.startsWith("0")
    ? "62" + whatsappDigits.slice(1)
    : whatsappDigits;
  const email = settings.email || desa.emailDesa?.trim() || "";
  const address = settings.alamat || desa.alamatKantor?.trim() || "";
  const mapQuery = [address, desa.namaDesa, location, settings.koordinat]
    .filter(Boolean)
    .join(", ");
  const socialLinks = [
    { label: "Instagram", href: socialUrl(settings.instagram ?? "", "https://instagram.com/") },
    { label: "Facebook", href: socialUrl(settings.facebook ?? "", "https://facebook.com/") },
    { label: "YouTube", href: socialUrl(settings.youtube ?? "", "https://youtube.com/") },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/kontak" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/kontak"
        surface="layanan"
      >
        <section className="overflow-hidden bg-[radial-gradient(ellipse_at_78%_28%,color-mix(in_srgb,white_25%,transparent)_0,transparent_35%),linear-gradient(112deg,var(--public-primary),var(--public-secondary))] text-white">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-24px)]">
            <nav className="flex gap-[9px] pt-[13px] text-[11px] text-white/80">
              <Link href="/" className="text-white">
                Beranda
              </Link>
              <span>›</span>
              <span>Kontak & Pengaduan</span>
            </nav>
            <div className="flex min-h-[190px] items-center justify-between gap-5 max-[640px]:min-h-[175px]">
              <div className="max-w-[620px] pt-[18px] pb-[26px] max-[640px]:max-w-[78%]">
                <span className="inline-block rounded-[20px] border border-white/20 bg-white/10 px-[11px] py-[5px] text-[10px] font-[850]">
                  ASPIRASI DAN PELAYANAN PUBLIK
                </span>
                <h1 className="my-[9px] text-[clamp(30px,4vw,43px)] font-[950] tracking-[-0.045em] max-[640px]:text-[27px]">
                  Kontak & Pengaduan
                </h1>
                <p className="m-0 max-w-[560px] text-[14px] leading-[1.55] text-white/90 max-[640px]:text-[12px]">
                  Hubungi Pemerintah {desa.namaDesa ?? "Desa"} melalui saluran resmi.
                </p>
                <div className="mt-[15px] flex flex-wrap gap-[10px]">
                  <a
                    className="rounded-[9px] border border-white/45 bg-white px-[15px] py-[10px] text-[11px] font-black text-(--public-primary) max-[640px]:px-[10px] max-[640px]:py-2 max-[640px]:text-[12px]"
                    href="#saluran-kontak"
                  >
                    ▤　Hubungi Kami
                  </a>
                  <a
                    className="rounded-[9px] border border-white/45 bg-white/10 px-[15px] py-[10px] text-[11px] font-black text-white max-[640px]:px-[10px] max-[640px]:py-2 max-[640px]:text-[12px]"
                    href="/pengaduan"
                  >
                    ◷　Lihat Pengaduan Publik　→
                  </a>
                </div>
              </div>
              <div
                className="relative flex h-[160px] w-[270px] flex-none items-center justify-center max-[640px]:-mr-[10px] max-[640px]:w-[115px] max-[640px]:origin-right max-[640px]:scale-[0.62]"
                aria-hidden="true"
              >
                <div className="absolute top-[6px] left-[5px] rounded-[12px] bg-white px-[13px] py-[9px] text-[20px] font-[950] text-(--public-primary)">
                  •••
                </div>
                <div className="grid h-[125px] w-[130px] content-center justify-items-center gap-2 rounded-[50%_50%_16px_16px] border-4 border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--public-primary)_18%,var(--public-surface)),var(--public-surface))] shadow-[0_12px_25px_color-mix(in_srgb,var(--public-text)_25%,transparent)]">
                  <span className="grid h-[55px] w-[55px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_25%,var(--public-surface))] text-[35px] text-(--public-text)">
                    ☺
                  </span>
                  <i className="h-[6px] w-[65%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_35%,transparent)]" />
                  <i className="h-[6px] w-[48%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_35%,transparent)]" />
                  <i className="h-[6px] w-[57%] rounded-[5px] bg-[color-mix(in_srgb,var(--public-primary)_35%,transparent)]" />
                </div>
                <div className="absolute right-2 bottom-[17px] grid h-[42px] w-[47px] place-items-center rounded-[10px] bg-white text-[26px] text-(--public-primary)">
                  ✉
                </div>
              </div>
            </div>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).kontak}
          className="ktk mx-auto w-[min(1180px,calc(100%-40px))] pt-[14px] pb-[30px] max-[640px]:w-[calc(100%-24px)]"
        >
          <nav className="ktk-tab mb-[13px] grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-2 max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:p-[6px]">
            <a
              className="rounded-[9px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] px-2 py-3 text-center text-[11px] font-black text-white max-[640px]:px-[5px] max-[640px]:py-[10px] max-[640px]:text-[12px]"
              href="#saluran-kontak"
            >
              ▤　Hubungi Kami
            </a>
            <a
              className="rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface))] px-2 py-3 text-center text-[11px] font-black text-(--public-text) max-[640px]:px-[5px] max-[640px]:py-[10px] max-[640px]:text-[12px]"
              href="#lokasi-kantor"
            >
              ⌖　Lokasi Kantor
            </a>
            <a
              className="rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface))] px-2 py-3 text-center text-[11px] font-black text-(--public-text) max-[640px]:px-[5px] max-[640px]:py-[10px] max-[640px]:text-[12px]"
              href="#faq"
            >
              ⓘ　Pertanyaan Umum (FAQ)
            </a>
            <a
              className="rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface))] px-2 py-3 text-center text-[11px] font-black text-(--public-text) max-[640px]:px-[5px] max-[640px]:py-[10px] max-[640px]:text-[12px]"
              href="/pengaduan"
            >
              ◷　Pengaduan Publik
            </a>
          </nav>
          <section className="ktk-aspirasi mb-[13px] flex items-center gap-[15px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface))_65%,color-mix(in_srgb,var(--public-primary)_14%,var(--public-surface)))] px-[18px] py-[14px] max-[640px]:flex-wrap max-[640px]:items-start max-[640px]:p-3">
            <div className="grid h-[60px] w-[65px] flex-none place-items-center rounded-[14px] bg-white/50 text-[38px] max-[640px]:h-12 max-[640px]:w-12 max-[640px]:text-[28px]">
              📣
            </div>
            <div className="flex-1 max-[640px]:flex-[1_1_calc(100%-65px)]">
              <h2 className="m-0 mb-[5px] text-[18px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                Layanan Aspirasi Masyarakat
              </h2>
              <p className="m-0 max-w-[560px] text-[10px] leading-[1.55] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] max-[640px]:text-[12px]">
                Sampaikan masukan atau laporan terkait pelayanan dan lingkungan desa melalui saluran
                resmi. Informasi pengaduan yang telah disetujui untuk publikasi dapat dilihat
                masyarakat.
              </p>
            </div>
            <ul className="m-0 grid min-w-[210px] list-none gap-[7px] border-l border-[color-mix(in_srgb,var(--public-primary)_30%,transparent)] pl-[18px] text-[10px] font-extrabold text-(--public-text) max-[900px]:min-w-[180px] max-[640px]:ml-[59px] max-[640px]:w-full max-[640px]:min-w-0 max-[640px]:border-0 max-[640px]:pl-0 max-[640px]:text-[12px]">
              <li className="before:mr-[7px] before:inline-grid before:h-[17px] before:w-[17px] before:place-items-center before:rounded-full before:bg-(--public-primary) before:text-white before:content-['✓']">
                Mudah diakses
              </li>
              <li className="before:mr-[7px] before:inline-grid before:h-[17px] before:w-[17px] before:place-items-center before:rounded-full before:bg-(--public-primary) before:text-white before:content-['✓']">
                Disampaikan melalui saluran resmi
              </li>
              <li className="before:mr-[7px] before:inline-grid before:h-[17px] before:w-[17px] before:place-items-center before:rounded-full before:bg-(--public-primary) before:text-white before:content-['✓']">
                Informasi publik menjaga privasi
              </li>
            </ul>
          </section>
          <div className="ktk-tubuh grid grid-cols-[minmax(0,1.25fr)_minmax(300px,0.8fr)] items-start gap-[13px] max-[900px]:grid-cols-1">
            <section
              className="ktk-saluran rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[640px]:p-3"
              id="saluran-kontak"
            >
              <div className="mb-3 flex items-center gap-[10px]">
                <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[26px] font-black text-(--public-primary)">
                  ♧
                </span>
                <div>
                  <h2 className="m-0 text-[17px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                    Informasi Kontak Desa
                  </h2>
                  <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    Hubungi pemerintah desa melalui informasi resmi berikut.
                  </p>
                </div>
              </div>
              <div className="ktk-daftar grid gap-2">
                <article className="ktk-item flex items-center gap-[11px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(110deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface)))] p-[11px]">
                  <span className="grid h-[43px] w-[43px] flex-none place-items-center rounded-[12px] bg-(--public-primary) text-[22px] font-black text-white">
                    ◉
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="text-[12px]">Telepon / WhatsApp</b>
                    <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] [overflow-wrap:anywhere]">
                      {whatsapp || "Nomor WhatsApp belum tersedia"}
                    </p>
                  </div>
                  {whatsappDigits ? (
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="grid h-[29px] w-[29px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-primary)"
                    >
                      ↗
                    </a>
                  ) : null}
                </article>
                <article className="ktk-item flex items-center gap-[11px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(110deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface)))] p-[11px]">
                  <span className="grid h-[43px] w-[43px] flex-none place-items-center rounded-[12px] bg-(--public-secondary) text-[22px] font-black text-white">
                    ☎
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="text-[12px]">Telepon Kantor Desa</b>
                    <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] [overflow-wrap:anywhere]">
                      {phone || "Nomor telepon belum tersedia"}
                    </p>
                  </div>
                  {phoneDigits ? (
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      className="grid h-[29px] w-[29px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-primary)"
                    >
                      ↗
                    </a>
                  ) : null}
                </article>
                <article className="ktk-item flex items-center gap-[11px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(110deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface)))] p-[11px]">
                  <span className="grid h-[43px] w-[43px] flex-none place-items-center rounded-[12px] bg-(--public-accent) text-[22px] font-black text-white">
                    ✉
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="text-[12px]">Email Resmi</b>
                    <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] [overflow-wrap:anywhere]">
                      {email || "Email resmi belum tersedia"}
                    </p>
                  </div>
                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      className="grid h-[29px] w-[29px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-primary)"
                    >
                      ↗
                    </a>
                  ) : null}
                </article>
                {settings.website ? (
                  <article className="ktk-item flex items-center gap-[11px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(110deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface)))] p-[11px]">
                    <span className="grid h-[43px] w-[43px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_70%,var(--public-accent))] text-[22px] font-black text-white">
                      ↗
                    </span>
                    <div className="min-w-0 flex-1">
                      <b className="text-[12px]">Website Resmi</b>
                      <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] [overflow-wrap:anywhere]">
                        {settings.website}
                      </p>
                    </div>
                    <a
                      href={settings.website}
                      target="_blank"
                      rel="noreferrer"
                      className="grid h-[29px] w-[29px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-primary)"
                    >
                      ↗
                    </a>
                  </article>
                ) : null}
                <article className="ktk-item flex items-center gap-[11px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(110deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface)))] p-[11px]">
                  <span className="grid h-[43px] w-[43px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_70%,var(--public-accent))] text-[22px] font-black text-white">
                    ⌖
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="text-[12px]">Alamat Kantor</b>
                    <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] [overflow-wrap:anywhere]">
                      {address || "Alamat kantor belum tersedia"}
                      {location ? ", " + location : ""}
                    </p>
                  </div>
                </article>
              </div>
              <div className="ktk-adu mt-[13px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_7%,var(--public-surface))] p-[14px]">
                <b className="text-[12px]">Ingin menyampaikan pengaduan?</b>
                <p className="my-[5px] mb-[10px] text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                  Gunakan saluran telepon atau WhatsApp resmi di atas. Anda juga dapat melihat
                  pengaduan yang telah disetujui untuk ditampilkan kepada publik.
                </p>
                <div className="flex flex-wrap gap-2">
                  {whatsappDigits ? (
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block rounded-[8px] bg-(--public-primary) px-3 py-[9px] text-[10px] font-black text-white"
                    >
                      Hubungi via WhatsApp　→
                    </a>
                  ) : null}
                  <a
                    href="/pengaduan"
                    className="inline-block rounded-[8px] border border-(--public-primary) bg-(--public-surface) px-3 py-[9px] text-[10px] font-black text-(--public-primary)"
                  >
                    Lihat Pengaduan Publik　→
                  </a>
                </div>
              </div>
            </section>
            <aside className="ktk-samping grid gap-[10px] max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:grid-cols-1">
              <section
                className="ktk-lokasi rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[640px]:p-3"
                id="lokasi-kantor"
              >
                <div className="mb-3 flex items-center gap-[10px]">
                  <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[26px] font-black text-(--public-primary)">
                    ⌖
                  </span>
                  <div>
                    <h2 className="m-0 text-[17px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                      Lokasi Kantor Desa
                    </h2>
                    <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                      Kantor Pemerintah {desa.namaDesa ?? "Desa"}
                    </p>
                  </div>
                </div>
                <div className="ktk-peta grid min-h-[125px] content-center justify-items-center gap-[7px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface)),color-mix(in_srgb,var(--public-secondary)_8%,var(--public-surface))_48%,color-mix(in_srgb,var(--public-accent)_10%,var(--public-surface)))] p-[15px] text-center">
                  {officePhotoUrl ? (
                    <Image
                      className="h-[120px] w-full rounded-[8px] object-cover"
                      src={officePhotoUrl}
                      alt={"Kantor " + (desa.namaDesa ?? "desa")}
                      width={320}
                      height={180}
                      unoptimized
                    />
                  ) : (
                    <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-(--public-primary) text-[25px] text-white">
                      ⌖
                    </span>
                  )}
                  <b className="text-[12px]">{desa.namaDesa ?? "Kantor Desa"}</b>
                  <small className="max-w-[260px] text-[9px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    {address || location || "Lokasi kantor belum dilengkapi"}
                  </small>
                </div>
                <p className="my-[9px] text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                  {address || "Alamat kantor belum tersedia"}
                  {location ? ", " + location : ""}
                </p>
                {mapQuery ? (
                  <a
                    className="inline-block w-full rounded-[8px] bg-(--public-primary) px-3 py-[9px] text-center text-[10px] font-black text-white"
                    href={
                      settings.tautanPeta ||
                      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    Lihat di Google Maps　↗
                  </a>
                ) : null}
              </section>
              <section className="ktk-jam rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[640px]:p-3">
                <div className="mb-3 flex items-center gap-[10px]">
                  <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[26px] font-black text-(--public-primary)">
                    ◷
                  </span>
                  <div>
                    <h2 className="m-0 text-[17px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                      Jam Pelayanan
                    </h2>
                    <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                      Silakan konfirmasi jadwal melalui kontak kantor.
                    </p>
                  </div>
                </div>
                <p className="m-0 rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_7%,var(--public-surface))] p-[11px] text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                  {settings.jamLayanan || "Jadwal operasional belum dicantumkan pada profil desa."}
                </p>
              </section>
              {socialLinks.length ? (
                <section className="ktk-sosial rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[640px]:p-3">
                  <div className="mb-3 flex items-center gap-[10px]">
                    <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[26px] font-black text-(--public-primary)">
                      ◎
                    </span>
                    <div>
                      <h2 className="m-0 text-[17px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                        Media Sosial Resmi
                      </h2>
                      <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                        Ikuti informasi dari kanal desa.
                      </p>
                    </div>
                  </div>
                  <div className="mt-[13px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_7%,var(--public-surface))] p-[14px]">
                    {socialLinks.map((item) => (
                      <p
                        key={item.label}
                        className="my-[5px] mb-[10px] text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]"
                      >
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block rounded-[8px] bg-(--public-primary) px-3 py-[9px] text-[10px] font-black text-white"
                        >
                          {item.label} ↗
                        </a>
                      </p>
                    ))}
                  </div>
                </section>
              ) : null}
              <section className="ktk-pengaduan flex items-start gap-[11px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[linear-gradient(120deg,color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface)))] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[900px]:col-[1/-1] max-[640px]:col-auto max-[640px]:p-3">
                <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[11px] bg-(--public-primary) text-[23px] text-white">
                  ▣
                </span>
                <div>
                  <h2 className="m-0 text-[13px]">Pengaduan Masyarakat</h2>
                  <p className="my-[5px] text-[9px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                    Lihat informasi pengaduan yang telah dipublikasikan.
                  </p>
                  <a href="/pengaduan" className="text-[10px] font-black text-(--public-primary)">
                    Lihat Pengaduan　→
                  </a>
                </div>
              </section>
            </aside>
          </div>
          <section
            className="ktk-faq mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[640px]:p-3"
            id="faq"
          >
            <div className="mb-3 flex items-center gap-[10px]">
              <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[26px] font-black text-(--public-primary)">
                ⓘ
              </span>
              <div>
                <h2 className="m-0 text-[17px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                  Pertanyaan Umum (FAQ)
                </h2>
                <p className="mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Informasi umum mengenai komunikasi dan pengaduan kepada pemerintah desa.
                </p>
              </div>
            </div>
            <KontakFaq items={faq} />
          </section>
          <section className="ktk-saran mt-[13px] flex items-center gap-4 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface))_65%,color-mix(in_srgb,var(--public-primary)_14%,var(--public-surface)))] px-[22px] py-[17px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:p-[14px]">
            <div className="grid h-[60px] w-[72px] flex-none place-items-center rounded-[12px] bg-white/50 text-[27px] text-(--public-primary) max-[640px]:hidden">
              ✉　✓
            </div>
            <div className="flex-1">
              <h2 className="m-0 mb-[5px] text-[18px] font-[950] text-(--public-text) max-[640px]:text-[16px]">
                Saran & Masukan Anda Sangat Berarti
              </h2>
              <p className="m-0 max-w-[550px] text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]">
                Bantu meningkatkan kualitas pelayanan dan pembangunan desa dengan menyampaikan saran
                melalui saluran resmi.
              </p>
            </div>
            <a
              href={
                whatsappDigits
                  ? `https://wa.me/${whatsappNumber}`
                  : email
                    ? `mailto:${email}`
                    : "#saluran-kontak"
              }
              target={whatsappDigits || email ? "_blank" : undefined}
              rel={whatsappDigits || email ? "noreferrer" : undefined}
              className="rounded-[24px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-[15px] py-[11px] text-center text-[10px] font-black text-white max-[640px]:w-full"
            >
              Sampaikan Saran　→
            </a>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
