import { ArrowRight, BarChart3, FileText, Megaphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `terang@1.0.0` — "papan loket" ramah lansia.
 *
 * Identitas Terang meminjam bahasa rambu dan papan petunjuk kantor pelayanan:
 * latar kuning, huruf Atkinson Hyperlegible yang dirancang untuk penglihatan
 * rendah, dan papan hitam bernomor besar seperti loket. Foto desa menjadi
 * kepala papan tanpa teks di atasnya; kepala desa tampil di kolom teks.
 * Pita garis rambu kuning-hitam menutup hero. CTA utama adaptif: pengajuan
 * surat online hanya bila desa melayani surat mandiri.
 */
export function HeroTerang({
  villageName,
  location,
  leaderName,
  leaderRole,
  leaderPhotoUrl,
  heroImageUrl,
  judulHero,
  subHero,
  ctaUtama,
  ctaSekunder,
  layananSurat,
}: ThemeHeroProps) {
  const suratOnline = layananSurat === undefined || layananSurat.online;
  const aksiUtama = suratOnline ? ctaUtama : { href: "/layanan", label: "Info Layanan Surat" };
  const loket = [
    {
      no: "1",
      href: aksiUtama.href,
      label: "Mengurus surat",
      ket: "Syarat dan pengajuan",
      Ikon: FileText,
    },
    {
      no: "2",
      href: "/pengaduan",
      label: "Menyampaikan pengaduan",
      ket: "Didengar perangkat desa",
      Ikon: Megaphone,
    },
    {
      no: "3",
      href: "/transparansi/apbdes",
      label: "Melihat anggaran",
      ket: "APBDes terbuka",
      Ikon: BarChart3,
    },
  ];
  return (
    <section
      data-hero="terang"
      data-native="terang"
      aria-label="Sambutan beranda"
      className="terang-hero relative isolate overflow-hidden bg-[#ffd400] text-[#0a0a0a]"
    >
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] items-center gap-12 pt-14 pb-16 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-8 max-[700px]:pt-10 max-[700px]:pb-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="min-w-0">
          <p className="m-0 inline-flex items-center gap-2 rounded-md bg-[#0a0a0a] px-3 py-1.5 text-[17px] font-bold text-[#ffffff] [--public-accent:#ffd400]">
            <span aria-hidden="true" className="terang-penanda" />
            Situs Resmi {villageName ? `Desa ${villageName}` : "Pemerintah Desa"}
          </p>
          <h1 className="terang-judul mt-6 mb-0 text-[clamp(38px,5.4vw,66px)] leading-[1.06] font-bold text-balance text-[#0a0a0a]">
            {judulHero}
            {villageName ? (
              <span className="mt-1 block underline decoration-[6px] underline-offset-[10px]">
                {villageName}
              </span>
            ) : null}
          </h1>
          <p className="mt-8 mb-0 max-w-[620px] text-[21px] leading-relaxed font-medium text-[#0a0a0a] max-[620px]:text-[19px]">
            {subHero}
          </p>
          {location ? (
            <p className="mt-3 mb-0 text-[18px] font-bold text-[#0a0a0a]">{location}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-14 items-center gap-2 rounded-md border-2 border-[#0a0a0a] bg-[#0a0a0a] px-7 text-[19px] font-bold text-[#ffffff] no-underline transition-colors hover:bg-[#262626] [--public-accent:#ffd400]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-14 items-center gap-2 rounded-md border-2 border-[#0a0a0a] bg-[#ffffff] px-7 text-[19px] font-bold text-[#0a0a0a] underline decoration-2 underline-offset-4 transition-colors hover:bg-[#fff4b3]"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <figure className="m-0 mt-8 inline-flex max-w-full items-center gap-4 rounded-[8px] border-[3px] border-[#0a0a0a] bg-[#ffffff] py-2.5 pr-5 pl-2.5">
            <span className="relative block size-14 shrink-0 overflow-hidden rounded-md border-2 border-[#0a0a0a] bg-[#f0f0f0]">
              <Image
                src={leaderPhotoUrl ?? "/themes/terang/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="56px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0">
              <small className="block text-[16px] font-bold text-[#0033a0]">
                {leaderRole ?? "Kepala Desa"}
              </small>
              <strong className="block text-[20px] leading-tight text-[#0a0a0a]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
            </figcaption>
          </figure>
        </div>

        <div data-hero-media="terang" className="terang-papan min-w-0">
          <div className="relative aspect-[16/7] overflow-hidden border-b-4 border-[#0a0a0a] bg-[#ffffff] max-[700px]:aspect-[16/8]">
            <Image
              src={heroImageUrl ?? "/themes/terang/pemandangan-desa.webp"}
              alt={villageName ? `Pemandangan Desa ${villageName}` : "Pemandangan desa"}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-2">
            <p className="m-0 text-[15px] font-bold tracking-[0.14em] text-[#ffd400] uppercase">
              Papan layanan desa
            </p>
            <p className="terang-lampu m-0" data-buka={suratOnline ? "ya" : "tidak"}>
              <span aria-hidden="true" />
              {suratOnline ? "Surat online buka" : "Layani di kantor"}
              {layananSurat?.jamLayanan ? ` · ${layananSurat.jamLayanan}` : ""}
            </p>
          </div>
          <ol className="m-0 list-none p-0">
            {loket.map(({ no, href, label, ket, Ikon }) => (
              <li key={no}>
                <Link href={href} className="terang-loket">
                  <span aria-hidden="true" className="terang-loket-no">
                    {no}
                  </span>
                  <Ikon
                    aria-hidden="true"
                    className="size-8 shrink-0 text-[#ffd400] max-[420px]:hidden"
                  />
                  <span className="min-w-0 flex-1">
                    <strong className="block text-[21px] leading-tight max-[420px]:text-[19px]">
                      {label}
                    </strong>
                    <small className="block text-[16px] text-[#e5e5e5]">{ket}</small>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-7 shrink-0 text-[#ffd400]" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <span aria-hidden="true" className="terang-pita block" />
    </section>
  );
}
