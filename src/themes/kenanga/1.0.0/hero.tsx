import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `kenanga@1.0.0` — anggun dan lembut bergaya editorial.
 *
 * Latar gradasi krem ke lila muda, judul serif dengan nama desa miring, dan
 * foto desa (atau foto beranda berbunga bawaan paket) dalam jendela melengkung
 * dengan garis lengkung tipis di belakangnya. Kepala desa tampil dalam kartu
 * kecil yang menempel di kaki lengkungan. CTA utama adaptif: pengajuan surat
 * online hanya bila desa melayani surat mandiri.
 */
const SERIF = "font-['Georgia','Times_New_Roman',serif]";

export function HeroKenanga({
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
      data-hero="kenanga"
      data-native="kenanga"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#fdf8f6_0%,#f9eef2_55%,#f3e6f0_100%)] text-[#2b1a24]"
    >
      <span
        aria-hidden="true"
        className="absolute top-10 -left-24 -z-10 size-72 rounded-full bg-[radial-gradient(circle,rgb(246_193_174/0.55)_0%,transparent_70%)]"
      />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-16 pt-20 pb-20 max-[900px]:grid-cols-1 max-[900px]:gap-14 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-12 max-[700px]:pb-14">
        <div>
          <p className="m-0 flex items-center gap-3 text-[13px] font-semibold tracking-[0.18em] text-[#7e3a6d] uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-[#e9967a]" />
            {villageName ? `Desa ${villageName}` : "Pemerintah desa"}
          </p>
          <h1
            className={`mt-6 mb-0 ${SERIF} text-[clamp(38px,5.4vw,66px)] leading-[1.06] font-normal tracking-[-0.02em] text-balance`}
          >
            {judulHero}
            {villageName ? (
              <span className="mt-1 block text-[#7e3a6d] italic">{villageName}</span>
            ) : null}
          </h1>
          <p className="mt-6 mb-0 max-w-[500px] text-[18px] leading-relaxed text-[#5d4a51] max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#7e3a6d] px-7 font-bold text-white! no-underline shadow-[0_12px_30px_rgb(126_58_109/0.25)] transition-colors hover:bg-[#652c57] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-2 font-bold text-[#7e3a6d]! no-underline underline-offset-[6px] hover:underline"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[420px] pb-8">
          <span
            aria-hidden="true"
            className="absolute inset-0 bottom-8 translate-x-5 -translate-y-5 rounded-t-full border border-[#e9967a] max-[700px]:translate-x-3 max-[700px]:-translate-y-3"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#ecd5df] shadow-[0_30px_60px_rgb(126_58_109/0.18)]">
            <Image
              src={heroImageUrl ?? "/themes/kenanga/pemandangan-desa.webp"}
              alt=""
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 100vw, 420px"
              className="object-cover"
            />
          </div>
          <span
            aria-hidden="true"
            className={`absolute top-6 -left-6 grid size-20 -rotate-12 place-items-center rounded-full bg-[#f6c1ae] ${SERIF} text-[28px] text-[#7e3a6d] italic max-[700px]:-left-2`}
          >
            ❀
          </span>
          <figure className="absolute -bottom-0 left-1/2 m-0 flex w-[min(320px,92%)] -translate-x-1/2 items-center gap-3 rounded-full bg-white/95 p-2 pr-5 shadow-[0_12px_30px_rgb(54_24_48/0.12)] backdrop-blur">
            <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-[#f9eef2]">
              <Image
                src={leaderPhotoUrl ?? "/themes/kenanga/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="48px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className={`block truncate ${SERIF} text-[16px] font-normal`}>
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="mt-0.5 block truncate text-[12px] text-[#7f6a71]">
                {leaderRole ?? "Kepala Desa"}
                {location ? ` · ${location}` : ""}
              </small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
