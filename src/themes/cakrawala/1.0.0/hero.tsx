import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import type { ThemeHeroProps } from "../../types";
import landscape from "./assets/cakrawala-landscape.svg";

/**
 * Hero beranda `cakrawala@1.0.0`.
 *
 * Komposisi modern: satu panel foto membulat selebar konten dengan tirai
 * gelap bergradasi, chip status kaca di atas, judul besar di kiri bawah,
 * dua aksi pil, dan kartu kaca berisi potret Kepala Desa di kanan bawah.
 * Bila foto utama tidak tersedia, panel memakai gradasi gelap bertoken
 * sehingga tetap kontras. Seluruh nilai berasal dari `ThemeHeroProps`,
 * termasuk `heroImageUrl` dan `leaderPhotoUrl`, sehingga tidak ada field
 * hero bersama yang hilang.
 */
export function HeroCakrawala({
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
      className="relative mx-auto my-0 flex min-h-[clamp(430px,48vw,590px)] w-full items-end overflow-hidden rounded-[24px] bg-(--public-secondary) bg-[var(--ck-hero-bg)] bg-[center_55%] bg-cover bg-no-repeat px-[clamp(28px,6vw,80px)] py-[clamp(44px,7vw,96px)] text-white shadow-[0_24px_48px_-24px_rgb(16_24_40/0.35)] isolate max-[900px]:min-h-[500px] max-[900px]:bg-[58%_center] max-[900px]:px-[22px] max-[900px]:pt-[52px] max-[900px]:pb-[64px] max-[560px]:min-h-[460px] max-[560px]:px-[18px] max-[560px]:pt-[38px] max-[560px]:pb-[52px]"
      style={{ "--ck-hero-bg": `url(${landscape.src})` } as CSSProperties}
      data-hero="cakrawala"
      data-native="cakrawala"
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
          className="absolute inset-0 -z-[2] h-full w-full object-cover"
        />
      ) : null}
      <div
        className="absolute inset-0 -z-[1] bg-[linear-gradient(90deg,rgba(4,38,30,0.68)_0%,rgba(4,55,41,0.34)_54%,rgba(4,55,41,0.06)_100%),linear-gradient(0deg,rgba(4,38,30,0.45),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="flex w-full items-end justify-between gap-8 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-[1.6rem]">
        <div className="grid max-w-[720px] justify-items-start gap-[18px] max-[560px]:gap-[14px]">
          <p className="m-0 inline-flex items-center gap-[0.55rem] rounded-full border border-[rgb(255_255_255/0.3)] bg-[rgb(255_255_255/0.14)] px-4 py-[9px] text-xs font-bold tracking-[0.02em] backdrop-blur-[10px] before:h-2 before:w-2 before:rounded-full before:bg-[#f0c75e] before:shadow-[0_0_0_4px_rgb(240_198_94/0.25)] before:content-['']">
            Portal Resmi {villageName ?? "Desa"}
            {location ? ` · ${location}` : null}
          </p>
          <h1 className="m-0 max-w-[760px] text-[clamp(42px,6vw,76px)] font-[850] leading-[0.98] text-white [text-shadow:0_3px_24px_#002c2266] max-[900px]:text-[clamp(38px,9vw,58px)]">
            {judulHero}
            {villageName ? (
              <>
                <br />
                <em className="text-[#f0c75e] not-italic">{villageName}</em>
              </>
            ) : null}
          </h1>
          <p className="m-0 max-w-[590px] text-[clamp(15px,1.5vw,18px)] leading-[1.65] text-[#f0f8f2]">
            {subHero}
          </p>
          <div className="mt-2 flex flex-wrap gap-3 max-[560px]:w-full">
            <Link
              className="inline-flex min-h-12 items-center gap-[0.55rem] rounded-full bg-(--public-primary) px-6 text-[0.92rem] font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(0_0_0/0.45)] transition-[transform_.18s_ease,box-shadow_.18s_ease,background-color_.18s_ease] hover:-translate-y-0.5 max-[620px]:w-full max-[620px]:justify-center max-[560px]:flex-[1_1_100%]"
              href={ctaUtama.href}
            >
              {ctaUtama.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-12 items-center gap-[0.55rem] rounded-full border border-white/45 bg-white/[0.08] px-6 text-[0.92rem] font-extrabold text-white backdrop-blur-[8px] transition-[transform_.18s_ease,box-shadow_.18s_ease,background-color_.18s_ease] hover:-translate-y-0.5 hover:bg-white/[0.18] max-[620px]:w-full max-[620px]:justify-center max-[560px]:flex-[1_1_100%]"
              href={ctaSekunder.href}
            >
              {ctaSekunder.label}
            </Link>
          </div>
        </div>

        <aside
          className="flex w-[min(19rem,100%)] flex-none items-center gap-[0.9rem] rounded-[18px] border border-white bg-[#ffffffdf] px-[1.15rem] py-4 text-[#173d32] shadow-[0_20px_44px_-18px_rgb(0_0_0/0.5)] backdrop-blur-[16px] max-[900px]:hidden"
          aria-label="Kepala desa"
        >
          {leaderPhotoUrl ? (
            <span className="relative h-[58px] w-[58px] flex-none overflow-hidden rounded-full border-2 border-white/70">
              <Image
                src={leaderPhotoUrl}
                alt={leaderName ?? ""}
                fill
                unoptimized
                sizes="96px"
                className="object-cover"
              />
            </span>
          ) : null}
          <span>
            <strong className="block text-base leading-[1.2]">
              {leaderName ?? "Pemerintah Desa"}
            </strong>
            <small className="mt-[0.2rem] block text-[0.78rem] font-semibold text-[#5b756b]">
              {leaderRole ?? "Kepala Desa"}
            </small>
          </span>
        </aside>
      </div>
    </section>
  );
}
