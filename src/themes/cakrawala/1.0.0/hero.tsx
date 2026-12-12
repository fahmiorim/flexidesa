import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `cakrawala@1.0.0` — susunan bento ala dasbor layanan modern.
 *
 * Ubin besar navy berpola grid memuat sambutan, nama desa bergradasi biru
 * langit, dan dua CTA. Di sampingnya ada ubin foto desa (atau foto udara
 * bawaan paket), ubin kepala desa, dan ubin status layanan surat yang membaca
 * `layananSurat`. CTA utama adaptif: pengajuan surat online hanya bila desa
 * melayani surat mandiri.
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
  layananSurat,
}: ThemeHeroProps) {
  const suratOnline = layananSurat === undefined || layananSurat.online;
  const aksiUtama = suratOnline ? ctaUtama : { href: "/layanan", label: "Info Layanan Surat" };
  const jam = layananSurat?.jamLayanan ?? null;
  return (
    <section
      data-hero="cakrawala"
      data-native="cakrawala"
      aria-label="Sambutan beranda"
      className="bg-(--public-background,#f3f6fa) text-[#0c1930]"
    >
      <div className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-12 gap-4 pt-8 pb-6 max-[900px]:grid-cols-1 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-3 max-[700px]:pt-5">
        <div className="relative isolate col-span-7 row-span-2 flex flex-col justify-center overflow-hidden rounded-[28px] bg-[#0c1930] px-12 py-14 text-white max-[900px]:col-span-1 max-[700px]:rounded-[22px] max-[700px]:px-6 max-[700px]:py-10">
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(125_211_252/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(125_211_252/0.08)_1px,transparent_1px)] bg-size-[36px_36px] [mask-image:radial-gradient(circle_at_80%_20%,#000_0%,transparent_75%)]"
          />
          <span
            aria-hidden="true"
            className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.45)_0%,transparent_70%)]"
          />
          <p className="m-0 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#bae6fd] ring-1 ring-white/15">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#34d399]" />
            Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-6 mb-0 font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif] text-[clamp(34px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance">
            {judulHero}
            {villageName ? (
              <span className="block bg-[linear-gradient(90deg,#7dd3fc_0%,#34d399_100%)] bg-clip-text text-transparent">
                {villageName}
              </span>
            ) : null}
          </h1>
          <p className="mt-5 mb-0 max-w-[520px] text-[17px] leading-relaxed text-white/75 max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-[14px] bg-[#0ea5e9] px-6 font-bold text-white! no-underline shadow-[0_10px_30px_rgb(14_165_233/0.35)] transition-colors hover:bg-[#0284c7] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-[14px] px-6 font-bold text-white! no-underline ring-1 ring-white/25 transition-colors hover:bg-white/10"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="relative col-span-5 min-h-[300px] overflow-hidden rounded-[28px] bg-[#cfe8f7] max-[900px]:col-span-1 max-[900px]:aspect-[16/10] max-[900px]:min-h-0 max-[700px]:rounded-[22px]">
          <Image
            src={heroImageUrl ?? "/themes/cakrawala/pemandangan-desa.webp"}
            alt=""
            fill
            priority
            unoptimized
            sizes="(max-width: 900px) 100vw, 520px"
            className="object-cover"
          />
          {location ? (
            <span className="absolute bottom-4 left-4 inline-flex max-w-[calc(100%-32px)] items-center gap-1.5 truncate rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-[#0c1930] backdrop-blur">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-3.5 shrink-0 fill-[#0369a1]"
              >
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              {location}
            </span>
          ) : null}
        </div>
        <figure className="col-span-3 m-0 flex items-center gap-4 rounded-[24px] bg-white p-5 ring-1 ring-[#dde5ee] max-[900px]:col-span-1 max-[700px]:rounded-[20px]">
          <span className="relative block size-16 shrink-0 overflow-hidden rounded-[18px] bg-[#eaf5fc]">
            <Image
              src={leaderPhotoUrl ?? "/themes/cakrawala/kepala-desa.svg"}
              alt={leaderName ?? "Kepala desa"}
              fill
              unoptimized
              sizes="64px"
              className="object-cover"
            />
          </span>
          <figcaption className="min-w-0 leading-tight">
            <small className="block text-[12px] font-semibold text-[#64748b]">
              {leaderRole ?? "Kepala Desa"}
            </small>
            <strong className="mt-1 block truncate text-[16px] font-bold">
              {leaderName ?? "Pemerintah Desa"}
            </strong>
          </figcaption>
        </figure>
        <Link
          href={suratOnline ? "/layanan/surat" : "/layanan"}
          className="col-span-2 flex flex-col justify-between gap-3 rounded-[24px] bg-[#e7f8f1] p-5 text-[#064e3b]! no-underline ring-1 ring-[#bfeedd] transition-transform hover:-translate-y-0.5 max-[900px]:col-span-1 max-[700px]:rounded-[20px]"
        >
          <span className="inline-flex items-center gap-2 text-[12px] font-bold">
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${suratOnline ? "bg-[#10b981]" : "bg-[#f59e0b]"}`}
            />
            {suratOnline ? "Surat online aktif" : "Surat di kantor desa"}
          </span>
          <strong className="text-[14px] leading-snug font-bold">
            {jam ? `Jam layanan ${jam}` : "Layanan desa"} <span aria-hidden="true">→</span>
          </strong>
        </Link>
      </div>
    </section>
  );
}
