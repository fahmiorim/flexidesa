import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `pesisir@1.0.0` — foto penuh dengan garis gelombang.
 *
 * Foto desa (atau foto pantai bawaan paket) memenuhi lebar layar, ditutup
 * gradasi biru laut agar teks putih tetap terbaca. Kartu kepala desa
 * mengapung di kanan bawah, dan gelombang SVG di dasar hero menyambung ke
 * kanvas pasir. CTA utama adaptif: pengajuan surat online hanya bila desa
 * melayani surat mandiri.
 */
export function HeroPesisir({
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
      data-hero="pesisir"
      data-native="pesisir"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden bg-[#0a3d55] text-white"
    >
      <Image
        src={heroImageUrl ?? "/themes/pesisir/pemandangan-desa.webp"}
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(10_61_85/0.94)_0%,rgb(11_90_122/0.78)_45%,rgb(11_90_122/0.25)_100%)] max-[700px]:bg-[linear-gradient(180deg,rgb(10_61_85/0.9)_0%,rgb(11_90_122/0.82)_100%)]"
      />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-end gap-10 pt-24 pb-36 max-[900px]:grid-cols-1 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-14 max-[700px]:pb-28">
        <div>
          <p className="m-0 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
            <span className="size-2 rounded-full bg-[#ffb39e]" aria-hidden="true" />
            Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-6 mb-0 max-w-[720px] font-['Nunito_Sans','Segoe_UI',Arial,sans-serif] text-[clamp(36px,5.4vw,62px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-white">
            {judulHero}
            {villageName ? <span className="block text-[#ffd6c9]">{villageName}</span> : null}
          </h1>
          <p className="mt-6 mb-0 max-w-[580px] text-[18px] leading-relaxed text-white/90 max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e2725b] px-6 font-bold text-white no-underline shadow-[0_10px_30px_rgb(226_114_91/0.35)] transition-colors hover:bg-[#c85c46] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-6 font-bold text-white no-underline transition-colors hover:bg-white hover:text-[#0a3d55]"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <figure className="m-0 flex items-center gap-4 justify-self-end rounded-[20px] bg-white/95 p-4 pr-6 text-[#0f2533] shadow-[0_20px_50px_rgb(10_61_85/0.35)] max-[900px]:justify-self-start">
          <span className="relative block size-16 shrink-0 overflow-hidden rounded-full bg-[#e9f5f9] ring-4 ring-[#c9e4ee]">
            <Image
              src={leaderPhotoUrl ?? "/themes/pesisir/kepala-desa.svg"}
              alt={leaderName ?? "Kepala desa"}
              fill
              unoptimized
              sizes="64px"
              className="object-cover"
            />
          </span>
          <figcaption className="min-w-0 leading-tight">
            <small className="block text-[12px] font-semibold tracking-[0.08em] text-[#0b5a7a] uppercase">
              {leaderRole ?? "Kepala Desa"}
            </small>
            <strong className="mt-1 block truncate text-[17px] font-bold">
              {leaderName ?? "Pemerintah Desa"}
            </strong>
            {location ? (
              <small className="mt-1 block truncate text-[13px] text-[#475966]">{location}</small>
            ) : null}
          </figcaption>
        </figure>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 block h-[90px] w-full max-[700px]:h-[56px]"
      >
        <path
          d="M0 70c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v50H0z"
          fill="#fbf8f1"
          opacity="0.45"
        />
        <path d="M0 90c160-36 320-36 480 0s320 36 480 0 320-36 480 0v30H0z" fill="#fbf8f1" />
      </svg>
    </section>
  );
}
