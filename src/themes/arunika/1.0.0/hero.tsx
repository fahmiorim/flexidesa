import Image from "next/image";
import Link from "next/link";

import { inisialNama } from "@/lib/utils";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `arunika@1.0.0` — mengikuti mockup portal desa.
 *
 * Gradasi terakota fajar bertoken dengan foto udara desa di sisi kanan (foto asli
 * bila ada, bila tidak foto pemandangan desa), badge portal
 * resmi, judul dua baris (nama desa memakai warna aksen), dua aksi
 * ("Layanan Warga" dan "Profil Desa"), empat butir kepercayaan, dan kartu
 * kepala desa berlatar terang di kanan hero. Bila foto kepala desa tidak
 * tersedia, kartu memakai foto pejabat tanpa muka (gambar kiriman pengguna)
 * — bukan monogram dan bukan kotak penanda kosong. Kartu surat tidak lagi tampil di hero;
 * layanan surat hidup di seksi Layanan beranda. Seluruh nilai berasal
 * dari `ThemeHeroProps`, sehingga tidak ada field hero bersama yang hilang.
 */
const KEPERCAYAAN = [
  {
    label: "Transparan",
    keterangan: "Terbuka & Akuntabel",
    ikon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Cepat",
    keterangan: "Layanan Digital",
    ikon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
      </svg>
    ),
  },
  {
    label: "Melayani",
    keterangan: "Untuk Masyarakat",
    ikon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 15c2.8.3 4.6 1.8 5 4.5" />
      </svg>
    ),
  },
  {
    label: "Berkembang",
    keterangan: "Desa Mandiri",
    ikon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
];

export function HeroArunika({
  villageName,
  location,
  leaderName,
  leaderRole,
  leaderPhotoUrl,
  heroImageUrl,
  judulHero,
  subHero,
}: ThemeHeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden bg-[linear-gradient(120deg,var(--public-secondary)_0%,var(--public-primary)_55%,color-mix(in_srgb,var(--public-primary)_72%,var(--public-accent)_28%)_100%)] text-white"
      data-hero="arunika"
      data-native="arunika"
      aria-label="Sambutan beranda"
    >
      <span
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[420px] bg-[url(/themes/arunika/pola-dekoratif.svg)] bg-repeat opacity-[0.08] max-[900px]:hidden"
        aria-hidden="true"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[38%] z-[1] size-[420px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--public-accent)_55%,transparent)_0%,color-mix(in_srgb,var(--public-accent)_18%,transparent)_45%,transparent_70%)] max-[900px]:left-[55%]"
      />
      <div className="relative z-[2] mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)] items-stretch gap-10 pt-[clamp(44px,5vw,64px)] pb-[clamp(72px,6vw,96px)] max-[900px]:grid-cols-1 max-[900px]:gap-8">
        <div className="flex flex-col items-start gap-[18px]">
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/[0.12] px-[14px] py-2 text-[13px] font-bold shadow-[0_4px_16px_rgba(0,0,0,0.18)]">
            <i className="size-2 rounded-full bg-(--public-accent)" aria-hidden="true" />
            <span>Portal Resmi Pemerintah Desa {villageName ?? "Desa"}</span>
          </p>

          <h1 className="m-0 font-(--public-heading-font) text-[clamp(40px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] font-extrabold text-balance">
            {judulHero}
            {villageName ? (
              <>
                <br />
                <span className="text-(--public-accent)">{villageName}</span>
              </>
            ) : null}
          </h1>

          <p className="m-0 max-w-[560px] text-[17px] leading-[1.6] text-white/85 max-[620px]:text-[15px]">
            {subHero}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-(--public-accent) px-[22px] py-[13px] text-[15px] font-bold text-black/85 no-underline shadow-[0_14px_30px_-12px_rgb(0_0_0/0.45)] transition duration-150 hover:-translate-y-px"
              href="/layanan"
            >
              Layanan Warga
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-12 items-center gap-2 self-center rounded-full border border-white/55 bg-white/10 px-[22px] py-[13px] text-[15px] font-semibold text-white no-underline backdrop-blur-[8px] transition duration-150 hover:-translate-y-px hover:bg-white/20"
              href="/profil"
            >
              Profil Desa
            </Link>
          </div>

          <ul className="m-0 mt-2 grid list-none grid-cols-4 gap-3 p-0 max-[620px]:grid-cols-2">
            {KEPERCAYAAN.map((item) => (
              <li key={item.label} className="flex items-start gap-2.5">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white"
                  aria-hidden="true"
                >
                  {item.ikon}
                </span>
                <span className="grid gap-0.5">
                  <strong className="text-[13px] leading-tight">{item.label}</strong>
                  <small className="text-[11px] leading-snug text-white/75">
                    {item.keterangan}
                  </small>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <aside
          className="flex flex-col justify-start gap-4 self-start rounded-[22px] bg-[color-mix(in_srgb,var(--public-surface)_94%,var(--public-primary)_6%)] p-[22px] text-(--public-text) shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)]"
          aria-label="Pemerintah desa"
        >
          <div className="flex gap-4">
            <span className="relative h-[190px] w-[128px] shrink-0 overflow-hidden rounded-[16px]">
              <Image
                src={leaderPhotoUrl ?? "/themes/arunika/kepala-desa.webp"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="160px"
                className="object-cover"
              />
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <small className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-(--public-primary)">
                {leaderRole ?? "Kepala Desa"}
              </small>
              <strong className="text-[22px] leading-[1.2] font-extrabold">
                {leaderName ?? villageName ?? "Pemerintah Desa"}
              </strong>
              <span className="mt-1 flex items-center gap-2">
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-(--public-accent) text-[11px] font-extrabold text-black/85"
                  aria-hidden="true"
                >
                  {inisialNama(villageName)}
                </span>
                <span className="text-[13px] font-semibold">
                  Pemerintah Desa {villageName ?? "Desa"}
                </span>
              </span>
              {location ? (
                <span className="text-[12px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  {location}
                </span>
              ) : null}
            </span>
          </div>

          <div className="flex gap-5 border-t border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pt-[14px] text-[14px]">
            <Link
              href="/profil"
              className="font-semibold text-(--public-primary) no-underline hover:underline"
            >
              Profil Lengkap <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/pemerintahan"
              className="font-semibold text-(--public-primary) no-underline hover:underline"
            >
              Struktur perangkat
            </Link>
          </div>
        </aside>
      </div>

      <div className="absolute inset-y-0 right-0 z-0 w-[55%] max-[900px]:relative max-[900px]:h-[240px] max-[900px]:w-full">
        <Image
          src={heroImageUrl ?? "/themes/arunika/pemandangan-desa.webp"}
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 900px) 100vw, 55vw"
          className="object-cover"
        />
        <span
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-secondary)_92%,transparent)_0%,color-mix(in_srgb,var(--public-primary)_55%,transparent)_30%,transparent_62%)] max-[900px]:hidden"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
