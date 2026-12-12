import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `rimba@1.0.0` — gelap dan imersif bernuansa hutan tropis.
 *
 * Latar hijau rimba dengan pendar hijau limau, judul besar dengan nama desa
 * miring bergaya serif berwarna limau, dan foto desa (atau foto hutan bawaan
 * paket) dalam bingkai berbentuk daun. Kepala desa tampil sebagai baris
 * identitas di bawah CTA. CTA utama adaptif: pengajuan surat online hanya bila
 * desa melayani surat mandiri.
 */
export function HeroRimba({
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
      data-hero="rimba"
      data-native="rimba"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden bg-[#0b2116] text-white"
    >
      <span
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-[560px] rounded-full bg-[radial-gradient(circle,rgb(101_163_13/0.35)_0%,transparent_65%)]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-32 -bottom-48 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(198_244_50/0.18)_0%,transparent_65%)]"
      />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-16 pt-20 pb-24 max-[900px]:grid-cols-1 max-[900px]:gap-12 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-12 max-[700px]:pb-16">
        <div>
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[#c6f432]/40 px-4 py-1.5 text-[13px] font-semibold tracking-[0.04em] text-[#e3fa9c]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#c6f432]" />
            Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-7 mb-0 font-['DM_Sans','Segoe_UI',Arial,sans-serif] text-[clamp(40px,6vw,76px)] leading-[0.98] font-bold tracking-[-0.045em] text-balance">
            {judulHero}
            {villageName ? (
              <span className="mt-2 block font-['Georgia','Times_New_Roman',serif] font-normal tracking-[-0.02em] text-[#c6f432] italic">
                {villageName}
              </span>
            ) : null}
          </h1>
          <p className="mt-7 mb-0 max-w-[520px] text-[18px] leading-relaxed text-white/70 max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#c6f432] px-7 font-bold text-[#0b2116]! no-underline transition-colors hover:bg-[#d8fb6a] [--public-accent:#0b2116]"
            >
              {aksiUtama.label}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-13 items-center gap-2 rounded-full border border-white/25 px-7 font-bold text-white! no-underline transition-colors hover:border-[#c6f432] hover:text-[#c6f432]!"
            >
              {ctaSekunder.label}
            </Link>
          </div>
          <figure className="mt-12 mb-0 flex items-center gap-4 border-t border-white/12 pt-6">
            <span className="relative block size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#c6f432]">
              <Image
                src={leaderPhotoUrl ?? "/themes/rimba/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="56px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className="block truncate text-[16px] font-semibold">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="mt-1 block truncate text-[13px] text-white/60">
                {leaderRole ?? "Kepala Desa"}
                {location ? ` · ${location}` : ""}
              </small>
            </figcaption>
          </figure>
        </div>
        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[180px] rounded-tr-[28px] rounded-br-[180px] rounded-bl-[28px] bg-[#14532d] ring-1 ring-[#c6f432]/30 max-[700px]:rounded-tl-[120px] max-[700px]:rounded-br-[120px]">
            <Image
              src={heroImageUrl ?? "/themes/rimba/pemandangan-desa.webp"}
              alt=""
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 100vw, 440px"
              className="object-cover"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 grid size-24 place-items-center rounded-full bg-[#c6f432] text-[#0b2116] max-[700px]:-left-2 max-[700px]:size-20"
          >
            <svg viewBox="0 0 24 24" className="size-10 fill-current">
              <path d="M17 8C8 10 5.9 16.2 3.8 21.3l1.9.7.9-2.3c.5.2 1 .3 1.4.3C19 20 22 3 22 3c-1 2-8 2.3-13 3.3S2 11.5 2 13.5s1.8 3.8 1.8 3.8C7 8 17 8 17 8z" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
