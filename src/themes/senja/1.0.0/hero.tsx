import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `senja@1.0.0`.
 *
 * Panel senja bergradasi (sienna pekat ke amber) dengan cakram matahari
 * terbenam, sorotan amber pada nama desa, dua aksi (amber penuh dan garis
 * kaca), lalu kartu kaca berisi potret serta identitas kepala desa. Bila
 * foto tidak tersedia, panel memakai gradasi bertoken agar kontras tetap
 * aman. Seluruh nilai berasal dari `ThemeHeroProps`, sehingga tidak ada
 * field hero bersama yang hilang.
 */
export function HeroSenja({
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
  return (
    <section
      className="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,var(--sj-gelap)_0%,var(--sj-panel)_100%)] text-[#fff7ed] max-[620px]:rounded-[20px]"
      data-hero="senja"
      data-native="senja"
      aria-label="Sambutan beranda"
    >
      <span
        className="pointer-events-none absolute -top-[70px] right-[12%] z-0 size-[280px] rounded-full bg-[radial-gradient(circle,#fde68a_0%,#fbbf24_45%,rgba(251,191,36,0)_72%)] opacity-85 max-[900px]:-right-10"
        aria-hidden="true"
      />
      {heroImageUrl ? (
        <Image
          src={heroImageUrl}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-32"
        />
      ) : null}
      <span
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(100deg,rgba(67,20,7,0.72)_0%,rgba(67,20,7,0.2)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-[2] grid grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] items-center gap-10 px-12 py-14 max-[900px]:grid-cols-1 max-[900px]:px-8 max-[900px]:py-11 max-[620px]:px-5 max-[620px]:py-8">
        <div className="flex flex-col items-start gap-[18px]">
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.12)] px-[14px] py-2 text-[13px] font-semibold">
            <i className="size-2 rounded-full bg-(--sj-amber)" aria-hidden="true" />
            <span>
              Portal digital resmi
              {villageName ? ` · ${villageName}` : ""}
              {location ? ` · ${location}` : ""}
            </span>
          </p>

          <h1 className="m-0 font-(--sj-kepala) text-[clamp(34px,4.5vw,54px)] leading-[1.08] font-bold text-balance max-[620px]:text-[32px]">
            {judulHero}{" "}
            <em className="bg-[linear-gradient(90deg,#fde68a,#fbbf24)] bg-clip-text text-transparent not-italic">
              {villageName ?? "Desa"}
            </em>
          </h1>

          <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-[rgba(255,247,237,0.88)]">
            {subHero}
          </p>

          <div className="mt-1.5 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--sj-amber)_70%,#fde68a)] px-[22px] py-[13px] font-bold text-[#431407] no-underline transition duration-150 hover:-translate-y-px hover:shadow-[0_10px_24px_rgba(67,20,7,0.35)]"
              href={ctaUtama.href}
            >
              {ctaUtama.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.55)] bg-[rgba(255,255,255,0.1)] px-[22px] py-[13px] font-semibold text-[#fff7ed] no-underline hover:bg-[rgba(255,255,255,0.2)]"
              href={ctaSekunder.href}
            >
              {ctaSekunder.label}
            </Link>
          </div>
        </div>

        <aside
          className="flex flex-col gap-[18px] rounded-[22px] border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.12)] p-[22px] backdrop-blur-[8px]"
          aria-label="Pemerintah desa"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.12em]">
              Pemerintah desa
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,255,255,0.14)] px-2.5 py-[5px] text-[12px] font-semibold">
              <i aria-hidden="true" className="size-[7px] rounded-full bg-[#86efac]" />
              Aktif melayani
            </span>
          </div>

          <div className="flex items-center gap-[14px]">
            {leaderPhotoUrl ? (
              <span className="relative grid h-[112px] w-24 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-[rgba(251,191,36,0.7)] bg-[#7c2d12]">
                <Image
                  src={leaderPhotoUrl}
                  alt={leaderName ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-cover"
                />
              </span>
            ) : (
              <span
                className="relative grid h-[112px] w-24 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-[rgba(251,191,36,0.7)] bg-[#7c2d12]"
                aria-hidden="true"
              >
                <b className="font-(--sj-kepala) text-[40px] text-[#fde68a]">
                  {(leaderName ?? villageName ?? "D").trim().charAt(0)}
                </b>
              </span>
            )}

            <span className="flex min-w-0 flex-col gap-[3px]">
              <small className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#fde68a]">
                {leaderRole ?? "Kepala Desa"}
              </small>
              <strong className="font-(--sj-kepala) text-[19px] leading-[1.25]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              {location ? (
                <span className="text-[13px] text-[rgba(255,247,237,0.8)]">{location}</span>
              ) : null}
            </span>
          </div>

          <div className="flex gap-5 border-t border-t-[rgba(255,255,255,0.22)] pt-[14px] text-[14px]">
            <Link
              href="/profil"
              className="font-semibold text-[#fde68a] no-underline hover:underline"
            >
              Profil lengkap <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/pemerintahan"
              className="font-semibold text-[#fde68a] no-underline hover:underline"
            >
              Struktur perangkat
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
