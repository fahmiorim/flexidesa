import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `keraton@1.0.0` — simetris di atas latar sogan gelap.
 *
 * Semua isi ditata di tengah seperti pendopo: ornamen emas, judul serif,
 * dua tombol, lalu foto desa (atau foto pendopo bawaan paket) dalam bingkai
 * gapura emas dengan kartu kepala desa di tengah bawahnya. Ornamen digambar
 * dari CSS sehingga tidak menambah unduhan. CTA utama adaptif: pengajuan surat
 * online hanya bila desa melayani surat mandiri.
 */
export const POLA_ORNAMEN =
  "bg-[radial-gradient(circle,rgb(196_154_44/0.22)_0_1.5px,transparent_2px),linear-gradient(45deg,transparent_46%,rgb(196_154_44/0.08)_47%_53%,transparent_54%),linear-gradient(-45deg,transparent_46%,rgb(196_154_44/0.08)_47%_53%,transparent_54%)] [background-size:32px_32px]";

function Ornamen() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center gap-3">
      <span className="h-px w-16 bg-[linear-gradient(90deg,transparent,#c49a2c)]" />
      <span className="size-2 rotate-45 border border-[#c49a2c]" />
      <span className="size-3 rotate-45 bg-[#c49a2c]" />
      <span className="size-2 rotate-45 border border-[#c49a2c]" />
      <span className="h-px w-16 bg-[linear-gradient(90deg,#c49a2c,transparent)]" />
    </span>
  );
}

export function HeroKeraton({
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
  return (
    <section
      data-hero="keraton"
      data-native="keraton"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden bg-[#150e09] text-[#f7efe0]"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${POLA_ORNAMEN}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[#fbf7ee]"
      />
      <div className="mx-auto w-[min(980px,calc(100%-40px))] pt-20 text-center max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-12">
        <Ornamen />
        <p className="mt-5 mb-0 text-[13px] font-semibold tracking-[0.28em] text-[#e3c158] uppercase">
          Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
        </p>
        <h1 className="mx-auto mt-5 mb-0 max-w-[820px] font-['Playfair_Display',Georgia,'Times_New_Roman',serif] text-[clamp(38px,5.6vw,68px)] leading-[1.06] font-bold text-balance text-[#fbf7ee]">
          {judulHero}
          {villageName ? <span className="block text-[#e3c158]">{villageName}</span> : null}
        </h1>
        <p className="mx-auto mt-6 mb-0 max-w-[620px] text-[18px] leading-relaxed text-[#e6d6b4] max-[620px]:text-[16px]">
          {subHero}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={aksiUtama.href}
            className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#c49a2c] px-7 font-semibold text-[#150e09] no-underline transition-colors hover:bg-[#e3c158] [--public-accent:#150e09]"
          >
            {aksiUtama.label}
          </Link>
          <Link
            href={ctaSekunder.href}
            className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#c49a2c] px-7 font-semibold text-[#f7efe0] no-underline transition-colors hover:bg-[#3b2516]"
          >
            {ctaSekunder.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
        {location ? <p className="mt-6 mb-0 text-[14px] text-[#bba57c]">{location}</p> : null}
        <div className="relative mx-auto mt-12 w-full max-w-[860px] pb-12">
          <div className="rounded-t-[50%_120px] border-2 border-[#c49a2c] p-2.5 max-[700px]:rounded-t-[50%_60px]">
            <div className="relative aspect-[16/8] overflow-hidden rounded-t-[50%_110px] bg-[#3b2516] max-[700px]:aspect-[4/3] max-[700px]:rounded-t-[50%_54px]">
              <Image
                src={heroImageUrl ?? "/themes/keraton/pemandangan-desa.webp"}
                alt=""
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 92vw, 860px"
                className="object-cover"
              />
            </div>
          </div>
          <figure className="absolute bottom-0 left-1/2 m-0 flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-3 rounded-[4px] border border-[#c49a2c] bg-[#150e09] px-5 py-3 text-left shadow-[0_14px_40px_rgb(21_14_9/0.35)]">
            <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-[#3b2516] ring-2 ring-[#c49a2c]">
              <Image
                src={leaderPhotoUrl ?? "/themes/keraton/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="48px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className="block truncate font-['Playfair_Display',Georgia,'Times_New_Roman',serif] text-[16px] font-bold text-[#fbf7ee]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="block text-[13px] text-[#e3c158]">
                {leaderRole ?? "Kepala Desa"}
              </small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
