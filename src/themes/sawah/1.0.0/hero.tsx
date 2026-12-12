import Image from "next/image";
import Link from "next/link";

import { ServiceStatus } from "../../beranda-edisi";
import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `sawah@1.0.0` — foto lanskap membentang penuh.
 *
 * Foto desa (atau foto sawah bawaan paket) mengisi lebar layar dengan sudut
 * bawah membulat. Kartu sambutan krem menumpang di kiri bawah foto, berisi
 * judul, dua tombol, dan kepala desa. Garis pematang kuning gabah memisahkan
 * hero dari isi beranda. CTA utama adaptif: pengajuan surat online hanya bila
 * desa melayani surat mandiri.
 */
export const GARIS_PEMATANG =
  "bg-[repeating-linear-gradient(90deg,#e8c35a_0_18px,transparent_18px_26px)]";

export function HeroSawah({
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
      data-hero="sawah"
      data-native="sawah"
      aria-label="Sambutan beranda"
      className="relative bg-(--public-background,#f8f7ee) pb-10"
    >
      <div className="relative mx-auto h-[min(68vh,620px)] min-h-[440px] w-[calc(100%-24px)] overflow-hidden rounded-b-[40px] max-[700px]:h-[360px] max-[700px]:min-h-0 max-[700px]:rounded-b-[24px]">
        <Image
          src={heroImageUrl ?? "/themes/sawah/pemandangan-desa.webp"}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_53_26/0)_45%,rgb(23_53_26/0.55)_100%)]"
        />
        {location ? (
          <p className="absolute top-5 right-6 m-0 rounded-full bg-white/90 px-4 py-1.5 text-[13px] font-semibold text-[#17351a] max-[700px]:hidden">
            {location}
          </p>
        ) : null}
      </div>
      <div className="relative mx-auto -mt-44 w-[min(1180px,calc(100%-40px))] max-[700px]:-mt-16 max-[700px]:w-[calc(100%-32px)] lg:grid lg:grid-cols-[minmax(0,640px)_minmax(0,340px)] lg:items-end lg:justify-between lg:gap-8">
        <div className="max-w-[640px] rounded-[28px] border border-[#dfe3cf] bg-[#f8f7ee] p-9 shadow-[0_24px_60px_rgb(23_53_26/0.18)] max-[700px]:p-6">
          <p className="m-0 inline-flex items-center gap-2 rounded-full bg-[#f1f5e4] px-3 py-1 text-[13px] font-bold text-[#2f6b2a]">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#c8961e]" />
            Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-5 mb-0 font-['Manrope',system-ui,sans-serif] text-[clamp(34px,4.6vw,56px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-[#1f2a17]">
            {judulHero} {villageName ? <span className="text-[#2f6b2a]">{villageName}</span> : null}
          </h1>
          <p className="mt-5 mb-0 text-[17px] leading-relaxed text-[#4b5641] max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#2f6b2a] px-6 font-bold text-white no-underline transition-colors hover:bg-[#24561f] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#c8961e] px-6 font-bold text-[#1f2a17] no-underline transition-colors hover:bg-[#f1f5e4]"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <figure className="mt-7 mb-0 flex items-center gap-3 border-t border-[#dfe3cf] pt-5">
            <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-[#f1f5e4] ring-2 ring-[#c8961e]">
              <Image
                src={leaderPhotoUrl ?? "/themes/sawah/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="48px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className="block truncate text-[16px] font-bold text-[#1f2a17]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="block text-[13px] text-[#66705a]">
                {leaderRole ?? "Kepala Desa"}
              </small>
            </figcaption>
          </figure>
        </div>
        <ServiceStatus layananSurat={layananSurat} className="sawah-status mt-6 lg:mt-0" />
      </div>
      <span
        aria-hidden="true"
        className={`mx-auto mt-10 block h-1.5 w-[min(1180px,calc(100%-40px))] rounded-full ${GARIS_PEMATANG}`}
      />
    </section>
  );
}
