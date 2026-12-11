import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `lumbung@1.0.0`.
 *
 * Foto desa besar di dalam bingkai bersudut membulat dengan lapisan gelap
 * hangat, judul serif dengan nama desa miring berwarna kunyit, dua aksi,
 * dan foto kepala desa bergaya polaroid. CTA utama adaptif: pengajuan surat
 * online hanya bila desa melayani surat mandiri. Foto kosong memakai aset
 * bawaan paket di `public/themes/lumbung/`.
 */
export function HeroLumbung({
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
      className="px-3 pt-3 sm:px-4"
      data-hero="lumbung"
      data-native="lumbung"
      aria-label="Sambutan beranda"
    >
      <div className="relative isolate mx-auto flex min-h-[600px] max-w-[1400px] items-end overflow-hidden rounded-[2rem] bg-[#1f3a2a] sm:rounded-[2.5rem] max-[700px]:min-h-[560px]">
        <Image
          src={heroImageUrl ?? "/themes/lumbung/pemandangan-desa.webp"}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <span
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(20_32_22/0.35)_0%,rgb(20_32_22/0.55)_45%,rgb(20_32_22/0.88)_100%)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid w-full max-w-[1240px] items-end gap-10 px-5 pt-24 pb-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 text-[#fbf6ea]">
            <p className="m-0 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">
              <span className="text-(--public-accent,#e8b04a)" aria-hidden="true">
                ◉
              </span>
              Portal Resmi {villageName ?? "Desa"}
            </p>
            <h1 className="mt-5 mb-0 font-[Fraunces,Georgia,'Times_New_Roman',serif] text-[clamp(38px,6vw,72px)] leading-[1.05] font-bold text-balance text-[#fbf6ea]">
              {judulHero}
              {villageName ? (
                <span className="block text-(--public-accent,#e8b04a) italic">{villageName}</span>
              ) : null}
            </h1>
            <p className="mt-6 mb-0 max-w-xl text-[17px] leading-relaxed text-[#fbf6ea]/90 max-[620px]:text-[15px]">
              {subHero}
            </p>
            {location ? <p className="mt-2 mb-0 text-sm text-[#fbf6ea]/75">{location}</p> : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={aksiUtama.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-(--public-accent,#e8b04a) px-7 py-3.5 font-bold text-[#3b2a12] no-underline shadow-lg transition-transform hover:-translate-y-0.5"
              >
                {aksiUtama.label}
              </Link>
              <Link
                href={ctaSekunder.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/15 px-7 py-3.5 font-bold text-[#fbf6ea] no-underline backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                {ctaSekunder.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <figure className="m-0 hidden rotate-[2.5deg] rounded-md bg-[#fffdf8] p-3 pb-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)] lg:block">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-[#f3ead8]">
              <Image
                src={leaderPhotoUrl ?? "/themes/lumbung/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="280px"
                className="object-cover"
              />
            </span>
            <figcaption className="mt-3 text-center text-[#2f241b]">
              <strong className="block font-[Fraunces,Georgia,'Times_New_Roman',serif] text-lg leading-tight">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="text-[13px] text-[#6b5a48]">{leaderRole ?? "Kepala Desa"}</small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
