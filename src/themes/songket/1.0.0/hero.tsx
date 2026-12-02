import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `songket@1.0.0`.
 *
 * Panel zamrud pekat berpola songket geometris, sorotan emas pada nama desa,
 * dua aksi (emas penuh dan garis kaca), lalu kartu kaca berisi potret serta
 * identitas kepala desa. Bila foto tidak tersedia, panel memakai gradasi
 * bertoken agar kontras tetap aman. Seluruh nilai berasal dari
 * `ThemeHeroProps`, sehingga tidak ada field hero bersama yang hilang.
 */
export function HeroSongket({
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
      className="relative isolate overflow-hidden my-0 -mx-6 pt-11.5 px-6 pb-16 bg-(--sk-panel-pekat) text-[#ffffff] max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-8 max-[620px]:px-4 max-[620px]:pb-11"
      data-hero="songket"
      data-native="songket"
      aria-label="Sambutan beranda"
    >
      <span className="absolute inset-0 z-[-2] bg-(--sk-panel-pekat)" aria-hidden="true" />
      {heroImageUrl ? (
        <Image
          src={heroImageUrl}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="absolute inset-0 z-[-1] w-full h-full object-cover opacity-34"
        />
      ) : null}
      <span
        className="absolute inset-0 z-[-1] bg-[linear-gradient(_100deg,color-mix(in_srgb,var(--sk-panel-pekat)_92%,transparent)_12%,color-mix(in_srgb,var(--sk-panel-pekat)_58%,transparent)_62%,color-mix(in_srgb,var(--sk-panel-pekat)_80%,transparent)_100%_)]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)] gap-10 items-center w-[min(1180px,100%)] mx-auto max-[900px]:grid-cols-1 max-[900px]:gap-7">
        <div className="flex flex-col gap-4.5">
          <p className="inline-flex items-center gap-2 self-start max-w-full py-[7px] px-3.5 border border-[color-mix(in_srgb,var(--sk-emas)_45%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] backdrop-filter-[blur(10px)] text-[#fde3ac] text-xs font-semibold tracking-[0.01em] [&_span]:overflow-hidden [&_span]:text-ellipsis [&_span]:whitespace-nowrap">
            <i
              className="w-[7px] h-[7px] rounded-full bg-(--sk-emas) shadow-[0_0_0_4px_color-mix(in_srgb,var(--sk-emas)_24%,transparent)] flex-[none]"
              aria-hidden="true"
            />
            <span>
              Portal digital resmi
              {villageName ? ` · ${villageName}` : ""}
              {location ? ` · ${location}` : ""}
            </span>
          </p>

          <h1 className="font-(--sk-kepala) text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.12] tracking-[-0.025em] text-balance text-[#ffffff] max-[620px]:text-[clamp(26px,8vw,34px)]">
            {judulHero}{" "}
            <em className="not-italic text-[color-mix(in_srgb,var(--sk-emas)_50%,#fde68a)]">
              {villageName ?? "Desa"}
            </em>
          </h1>

          <p className="max-w-[46ch] text-[rgba(241,245,244,0.82)] text-[15px] leading-[1.7] max-[620px]:text-sm">
            {subHero}
          </p>

          <div className="flex flex-wrap gap-3 pt-1.5">
            <Link
              className="inline-flex items-center gap-2.5 py-3.5 px-6 rounded-[14px] bg-[color-mix(in_srgb,var(--sk-emas)_55%,#fde68a)] text-[#14180f] font-(--sk-kepala) text-sm font-extrabold shadow-[0_12px_32px_-24px_color-mix(in_srgb,var(--sk-emas)_48%,transparent)] transition-[transform,filter] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:translate-y-[-2px] hover:filter-[brightness(1.06)] max-[620px]:w-full max-[620px]:justify-center motion-reduce:transition-none motion-reduce:hover:transform-none"
              href={ctaUtama.href}
            >
              {ctaUtama.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex items-center gap-2 py-3.5 px-5.5 border border-[rgba(255,255,255,0.28)] rounded-[14px] bg-[rgba(255,255,255,0.08)] text-[#ffffff] text-sm font-bold backdrop-filter-[blur(10px)] transition-[background] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:bg-[rgba(255,255,255,0.16)] max-[620px]:w-full max-[620px]:justify-center"
              href={ctaSekunder.href}
            >
              {ctaSekunder.label}
            </Link>
          </div>
        </div>

        <aside
          className="flex flex-col gap-4.5 p-5.5 border border-[rgba(255,255,255,0.16)] rounded-[calc(var(--sk-radius)_+_4px)] bg-[rgba(255,255,255,0.06)] shadow-[0_12px_32px_-24px_rgba(0,0,0,0.35)] backdrop-filter-[blur(14px)] max-[900px]:max-w-115 max-[620px]:p-4.5"
          aria-label="Pemerintah desa"
        >
          <div className="flex items-center justify-between gap-2.5 flex-wrap">
            <span className="py-[5px] px-[11px] border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-[#fbd48d] text-[11px] font-bold tracking-[0.04em] uppercase">
              Pemerintah desa
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#a7f3d0] text-[11px] font-semibold [&_i]:w-[7px] [&_i]:h-[7px] [&_i]:rounded-full [&_i]:bg-[#34d399]">
              <i aria-hidden="true" />
              Aktif melayani
            </span>
          </div>

          <div className="flex items-center gap-4">
            {leaderPhotoUrl ? (
              <span className="relative flex items-center justify-center flex-[none] w-23 h-27 overflow-hidden border-2 border-[color-mix(in_srgb,var(--sk-emas)_70%,transparent)] rounded-[16px] bg-(--sk-panel-pekat) text-[#fbd48d] font-(--sk-kepala) text-[34px] font-extrabold max-[620px]:w-19 max-[620px]:h-22.5 max-[620px]:text-[28px]">
                <Image
                  src={leaderPhotoUrl}
                  alt={leaderName ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-cover object-[top_center]"
                />
              </span>
            ) : (
              <span
                className="relative flex items-center justify-center flex-[none] w-23 h-27 overflow-hidden border-2 border-[color-mix(in_srgb,var(--sk-emas)_70%,transparent)] rounded-[16px] bg-(--sk-panel-pekat) text-[#fbd48d] font-(--sk-kepala) text-[34px] font-extrabold max-[620px]:w-19 max-[620px]:h-22.5 max-[620px]:text-[28px]"
                aria-hidden="true"
              >
                <b>{(leaderName ?? villageName ?? "D").trim().charAt(0)}</b>
              </span>
            )}

            <span className="flex flex-col gap-1 min-w-0 [&_small]:text-[#fbd48d] [&_small]:text-[10px] [&_small]:font-bold [&_small]:tracking-[0.1em] [&_small]:uppercase [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-[17px] [&_strong]:font-extrabold [&_strong]:leading-tight">
              <small>{leaderRole ?? "Kepala Desa"}</small>
              <strong>{leaderName ?? "Pemerintah Desa"}</strong>
              {location ? (
                <span className="text-[rgba(226,240,232,0.8)] text-xs">{location}</span>
              ) : null}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3.5 border-t border-t-[rgba(255,255,255,0.14)] text-xs font-semibold [&_a:first-child]:inline-flex [&_a:first-child]:items-center [&_a:first-child]:gap-1.5 [&_a:first-child]:text-[#fcd34d] [&_a:last-child]:text-[rgba(226,240,232,0.86)]">
            <Link href="/profil">
              Profil lengkap <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pemerintahan">Struktur perangkat</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
