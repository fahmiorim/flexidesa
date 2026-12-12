import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `senja@1.0.0` — foto penuh berselimut langit senja.
 *
 * Foto desa (atau foto senja bawaan paket) ditutup gradasi indigo → magenta
 * agar teks putih terbaca. Judul berada di tengah dengan nama desa bergradasi
 * jingga–merah muda, lalu kartu kaca kepala desa di bawah CTA. Dasar hero
 * melengkung ke kanvas krem. CTA utama adaptif: pengajuan surat online hanya
 * bila desa melayani surat mandiri.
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
  layananSurat,
}: ThemeHeroProps) {
  const suratOnline = layananSurat === undefined || layananSurat.online;
  const aksiUtama = suratOnline ? ctaUtama : { href: "/layanan", label: "Info Layanan Surat" };
  return (
    <section
      data-hero="senja"
      data-native="senja"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden bg-[#1e1b4b] text-white"
    >
      <Image
        src={heroImageUrl ?? "/themes/senja/pemandangan-desa.webp"}
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(30_27_75/0.92)_0%,rgb(76_29_149/0.7)_40%,rgb(157_23_77/0.45)_75%,rgb(30_27_75/0.55)_100%)]"
      />
      <div className="mx-auto flex w-[min(980px,calc(100%-40px))] flex-col items-center pt-24 pb-40 text-center max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-14 max-[700px]:pb-28">
        <p className="m-0 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[13px] font-semibold tracking-[0.04em] text-white backdrop-blur-md">
          <span
            className="size-2 rounded-full bg-[linear-gradient(90deg,#fdba74,#f9a8d4)]"
            aria-hidden="true"
          />
          Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
        </p>
        <h1 className="mt-7 mb-0 font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif] text-[clamp(38px,6vw,72px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance text-white">
          {judulHero}
          {villageName ? (
            <span className="block bg-[linear-gradient(90deg,#fdba74_0%,#fb7185_50%,#f9a8d4_100%)] bg-clip-text pb-1 text-transparent">
              {villageName}
            </span>
          ) : null}
        </h1>
        <p className="mt-6 mb-0 max-w-[620px] text-[18px] leading-relaxed text-white/85 max-[620px]:text-[16px]">
          {subHero}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={aksiUtama.href}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[linear-gradient(90deg,#f97316,#db2777)] px-7 font-bold text-white no-underline shadow-[0_14px_36px_rgb(219_39_119/0.45)] transition-transform hover:-translate-y-0.5 [--public-accent:#ffffff]"
          >
            {aksiUtama.label}
          </Link>
          <Link
            href={ctaSekunder.href}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 font-bold text-white no-underline backdrop-blur-md transition-colors hover:bg-white hover:text-[#1e1b4b]"
          >
            {ctaSekunder.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <figure className="m-0 mt-12 flex max-w-full items-center gap-4 rounded-[22px] border border-white/20 bg-white/10 p-3 pr-6 text-left text-white shadow-[0_20px_60px_rgb(30_27_75/0.4)] backdrop-blur-xl">
          <span className="relative block size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#fdba74]">
            <Image
              src={leaderPhotoUrl ?? "/themes/senja/kepala-desa.svg"}
              alt={leaderName ?? "Kepala desa"}
              fill
              unoptimized
              sizes="56px"
              className="object-cover"
            />
          </span>
          <figcaption className="min-w-0 leading-tight">
            <strong className="block truncate text-[16px] font-bold">
              {leaderName ?? "Pemerintah Desa"}
            </strong>
            <small className="mt-1 block truncate text-[13px] text-white/75">
              {leaderRole ?? "Kepala Desa"}
              {location ? ` · ${location}` : ""}
            </small>
          </figcaption>
        </figure>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 block h-[80px] w-full max-[700px]:h-[44px]"
      >
        <path d="M0 100V40c360 60 1080 60 1440 0v60z" fill="#fffaf5" />
      </svg>
    </section>
  );
}
