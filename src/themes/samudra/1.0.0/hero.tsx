import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `samudra@1.0.0`.
 *
 * Komposisi "sampul majalah": teks besar di kiri dengan penanda lokasi dan
 * dua aksi utama, potret kepala desa berbingkai lengkung di kanan, latar
 * gelap bergradasi dengan sorot aksen dan gelombang di kaki hero. Seluruh
 * data (nama desa, lokasi, kepala desa, judul, subjudul, tautan aksi) berasal
 * dari `ThemeHeroProps`, jadi tidak ada field hero bersama yang hilang.
 */
export function HeroSamudra({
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
}: ThemeHeroProps) {
  const nama = leaderName ? leaderName.toLocaleUpperCase("id-ID") : null;

  return (
    <section
      className="relative isolate overflow-hidden bg-[color-mix(in_srgb,var(--public-secondary,#083344)_30%,var(--sd-dalam))] text-[#f4fbfa]"
      data-hero="samudra"
      aria-label="Sambutan beranda"
    >
      {heroImageUrl ? (
        <Image
          src={heroImageUrl}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover opacity-[0.22] mix-blend-luminosity"
        />
      ) : null}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--sd-dalam)_82%,transparent)_0%,color-mix(in_srgb,var(--sd-dalam)_55%,transparent)_48%,transparent_100%)]"
        aria-hidden="true"
      />
      <div className="relative z-1 mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-10 pt-[3.25rem] pb-[4.5rem] max-[900px]:grid-cols-1 max-[900px]:justify-items-start max-[900px]:gap-8 max-[900px]:pt-10 max-[900px]:pb-14 max-[620px]:w-[calc(100%-28px)] max-[620px]:pt-[1.9rem] max-[620px]:pb-12">
        <div className="grid max-w-[34rem] gap-[0.85rem]">
          <p className="m-0 inline-flex items-center gap-2 justify-self-start rounded-full border border-[color-mix(in_srgb,var(--public-accent,#f59e0b)_55%,transparent)] bg-[#ffffff14] px-[0.9rem] py-[0.35rem] text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[#f8fafc] backdrop-blur-[4px]">
            <span className="h-2 w-2 rounded-full bg-(--public-accent)" aria-hidden="true" />
            Portal Resmi {villageName ?? "Desa"}
          </p>
          <h1 className="m-0 text-[clamp(2rem,4.6vw,3.4rem)] font-[850] leading-[1.02] tracking-[-0.035em] text-balance text-[#f8fbff]">
            {judulHero}
            {villageName ? (
              <>
                <br />
                <span className="text-(--public-accent)">{villageName}</span>
              </>
            ) : null}
          </h1>
          <p className="m-0 max-w-[30rem] text-[0.98rem] leading-[1.6] text-[color-mix(in_srgb,#f8fbff_78%,transparent)]">
            {subHero}
          </p>
          {location ? (
            <p className="m-0 inline-flex items-center gap-[0.4rem] text-[0.82rem] tracking-[0.02em] text-[color-mix(in_srgb,#f8fbff_66%,transparent)]">
              <span aria-hidden="true">⌖</span> {location}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-3 max-[620px]:gap-2">
            <Link
              className="inline-flex min-h-[2.9rem] items-center gap-2 rounded-full bg-(--public-accent) px-[1.4rem] text-[0.9rem] font-extrabold text-[#10202b] shadow-(--sd-bayang) hover:bg-[color-mix(in_srgb,var(--public-accent,#f59e0b)_82%,white)] max-[620px]:min-h-[2.65rem] max-[620px]:px-[1.1rem] max-[620px]:text-[0.85rem]"
              href={ctaUtama.href}
            >
              {ctaUtama.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-[2.9rem] items-center gap-2 rounded-full border border-[#ffffff59] bg-[#ffffff14] px-[1.4rem] text-[0.9rem] font-extrabold text-[#f8fbff] hover:border-[#ffffffa6] hover:bg-[#ffffff24] max-[620px]:min-h-[2.65rem] max-[620px]:px-[1.1rem] max-[620px]:text-[0.85rem]"
              href={ctaSekunder.href}
            >
              {ctaSekunder.label}
            </Link>
          </div>
        </div>

        <div className="relative w-[min(340px,100%)] justify-self-center max-[900px]:w-[min(260px,72%)] max-[900px]:justify-self-start">
          <div className="relative aspect-[3/3.4] overflow-hidden rounded-[var(--public-radius,15px)] border border-[#ffffff2e] bg-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_12%,var(--sd-panel))] shadow-(--sd-bayang)">
            {leaderPhotoUrl ? (
              <Image
                src={leaderPhotoUrl}
                alt={leaderName ?? ""}
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 60vw, 340px"
                className="object-cover object-[center_bottom]"
              />
            ) : (
              <p className="absolute inset-0 m-0 grid place-content-center gap-[0.35rem] text-center text-[0.85rem] text-[color-mix(in_srgb,#f8fbff_72%,transparent)]">
                Foto Kepala Desa
                <small className="text-[0.72rem] opacity-70">Belum tersedia</small>
              </p>
            )}
          </div>
          {nama ? (
            <div className="absolute right-6 bottom-[-0.9rem] left-[-0.75rem] grid gap-[0.15rem] rounded-[0.9rem] border border-[color-mix(in_srgb,var(--public-accent,#f59e0b)_45%,transparent)] bg-[color-mix(in_srgb,var(--public-secondary,#083344)_30%,var(--sd-dalam))] px-4 py-[0.7rem] shadow-(--sd-bayang) max-[900px]:right-[0.6rem] max-[900px]:left-[0.6rem]">
              <strong className="text-[0.86rem] tracking-[0.04em] text-[#f8fbff]">{nama}</strong>
              <span className="text-[0.74rem] text-[color-mix(in_srgb,#f8fbff_68%,transparent)]">
                {leaderRole ?? "Kepala Desa"}
              </span>
            </div>
          ) : null}
        </div>
      </div>
      <svg
        className="absolute inset-x-0 top-auto -bottom-px block h-[90px] w-full max-[620px]:h-[54px]"
        viewBox="0 0 1440 120"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          d="M0 74c180-44 320 26 520 26s330-62 520-46 300 44 400 34v46H0z"
          fill="var(--public-background, #06202a)"
        />
      </svg>
    </section>
  );
}
