import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `wastra@1.0.0` — dua kolom di atas pola kawung.
 *
 * Kiri: ornamen garis emas, judul serif marun, dan dua tombol. Kanan: foto
 * desa (atau foto balai adat bawaan paket) dalam bingkai tumpal berlapis
 * emas dengan kartu kepala desa yang menumpang di bawahnya. Pola kawung
 * digambar dari CSS sehingga tidak menambah unduhan. CTA utama adaptif:
 * pengajuan surat online hanya bila desa melayani surat mandiri.
 */
export const POLA_KAWUNG =
  "bg-[radial-gradient(circle_at_0_0,rgb(184_137_43/0.16)_0_9px,transparent_10px),radial-gradient(circle_at_100%_0,rgb(184_137_43/0.16)_0_9px,transparent_10px),radial-gradient(circle_at_0_100%,rgb(184_137_43/0.16)_0_9px,transparent_10px),radial-gradient(circle_at_100%_100%,rgb(184_137_43/0.16)_0_9px,transparent_10px),radial-gradient(circle,rgb(122_31_43/0.12)_0_2px,transparent_3px)] [background-size:28px_28px]";

export function HeroWastra({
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
      data-hero="wastra"
      data-native="wastra"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden border-b-4 border-double border-[#b8892b] bg-(--public-background,#fdf8f0)"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${POLA_KAWUNG} [mask-image:linear-gradient(90deg,#000_0%,transparent_70%)]`}
      />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center gap-14 pt-20 pb-20 max-[900px]:grid-cols-1 max-[900px]:gap-12 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-12 max-[700px]:pb-14">
        <div>
          <p className="m-0 flex items-center gap-3 text-[13px] font-semibold tracking-[0.18em] text-[#7a1f2b] uppercase">
            <span className="h-px w-10 bg-[#b8892b]" aria-hidden="true" />
            <span aria-hidden="true" className="size-2 rotate-45 bg-[#b8892b]" />
            Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-6 mb-0 font-['Playfair_Display',Georgia,'Times_New_Roman',serif] text-[clamp(38px,5.4vw,64px)] leading-[1.06] font-bold text-balance text-[#2a1a12]">
            {judulHero}
            {villageName ? (
              <span className="block text-[#7a1f2b] italic">{villageName}</span>
            ) : null}
          </h1>
          <p className="mt-6 mb-0 max-w-[560px] text-[18px] leading-relaxed text-[#5e4b3c] max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#7a1f2b] px-6 font-semibold text-white no-underline transition-colors hover:bg-[#64171f] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#b8892b] px-6 font-semibold text-[#2a1a12] no-underline transition-colors hover:bg-[#fbf1e6]"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {location ? (
            <p className="mt-8 mb-0 text-[14px] text-[#7d6a55]">
              <span className="text-[#b8892b]" aria-hidden="true">
                ◆{" "}
              </span>
              {location}
            </p>
          ) : null}
        </div>
        <div className="relative mx-auto w-full max-w-[460px] pb-10">
          <div className="rounded-[6px] border-2 border-[#b8892b] bg-[#5a1a22] bg-[linear-gradient(135deg,#b8892b_25%,transparent_25%),linear-gradient(225deg,#b8892b_25%,transparent_25%),linear-gradient(315deg,#b8892b_25%,transparent_25%),linear-gradient(45deg,#b8892b_25%,transparent_25%)] [background-size:22px_22px] p-3.5 shadow-[0_24px_50px_-24px_rgb(61_16_22/0.55)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] border-2 border-[#f3e3c3] bg-[#f5e6d3]">
              <Image
                src={heroImageUrl ?? "/themes/wastra/pemandangan-desa.webp"}
                alt=""
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 90vw, 460px"
                className="object-cover"
              />
            </div>
          </div>
          <figure className="absolute inset-x-6 bottom-0 m-0 flex items-center gap-3 rounded-[6px] border border-[#e7dccd] bg-white p-3 shadow-[0_14px_40px_rgb(61_16_22/0.18)]">
            <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-[#fbf1e6] ring-2 ring-[#b8892b]">
              <Image
                src={leaderPhotoUrl ?? "/themes/wastra/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="48px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className="block truncate font-['Playfair_Display',Georgia,'Times_New_Roman',serif] text-[16px] font-bold text-[#2a1a12]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="block text-[13px] text-[#7d6a55]">
                {leaderRole ?? "Kepala Desa"}
              </small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
