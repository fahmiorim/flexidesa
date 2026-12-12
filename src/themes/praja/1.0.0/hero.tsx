import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `praja@1.0.0` — papan resmi pemerintahan desa.
 *
 * Kiri: lencana portal resmi, judul sans tegas, dan dua tombol. Kanan: foto
 * kantor desa (atau foto bawaan paket) bersudut tajam. Di bawahnya pita
 * informasi tiga kolom: kepala desa, status layanan surat, dan jam layanan.
 * CTA utama adaptif: pengajuan surat online hanya bila desa melayani surat
 * mandiri.
 */
export function HeroPraja({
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
      data-hero="praja"
      data-native="praja"
      aria-label="Sambutan beranda"
      className="relative border-b border-[#d6e2e6] bg-(--public-background,#f5f8f9)"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2 bg-[#0f5566]" />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-stretch gap-12 pt-16 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-10">
        <div className="flex flex-col justify-center">
          <p className="m-0 inline-flex w-max items-center gap-2 border border-[#0f5566] px-3 py-1 text-[12px] font-bold tracking-[0.14em] text-[#0f5566] uppercase">
            <span aria-hidden="true" className="size-2 bg-[#d9752b]" />
            Portal resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-6 mb-0 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(34px,4.8vw,58px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance text-[#13242b]">
            {judulHero}
            {villageName ? <span className="block text-[#0f5566]">{villageName}</span> : null}
          </h1>
          <p className="mt-6 mb-0 max-w-[540px] text-[17px] leading-relaxed text-[#3f5159] max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-[#0f5566] px-6 font-bold text-white no-underline transition-colors hover:bg-[#0b4452] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border-2 border-[#13242b] px-6 font-bold text-[#13242b] no-underline transition-colors hover:bg-white"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {location ? (
            <p className="mt-7 mb-0 text-[14px] text-[#5b6d74]">Wilayah: {location}</p>
          ) : null}
        </div>
        <div className="relative min-h-[380px] overflow-hidden border-t-4 border-[#d9752b] bg-[#dbe9ed] max-[700px]:min-h-[260px]">
          <Image
            src={heroImageUrl ?? "/themes/praja/pemandangan-desa.webp"}
            alt=""
            fill
            priority
            unoptimized
            sizes="(max-width: 900px) 92vw, 580px"
            className="object-cover"
          />
        </div>
      </div>
      <dl className="mx-auto mt-10 grid w-[min(1180px,calc(100%-40px))] grid-cols-3 border-x border-t border-[#d6e2e6] bg-white max-[800px]:grid-cols-1 max-[700px]:w-[calc(100%-32px)]">
        <div className="flex items-center gap-3 border-[#d6e2e6] p-5 max-[800px]:border-b min-[801px]:border-r">
          <span className="relative block size-11 shrink-0 overflow-hidden rounded-full bg-[#eaf3f5]">
            <Image
              src={leaderPhotoUrl ?? "/themes/praja/kepala-desa.svg"}
              alt={leaderName ?? "Kepala desa"}
              fill
              unoptimized
              sizes="44px"
              className="object-cover"
            />
          </span>
          <div className="min-w-0 leading-tight">
            <dt className="text-[12px] text-[#5b6d74]">{leaderRole ?? "Kepala Desa"}</dt>
            <dd className="m-0 truncate font-bold text-[#13242b]">
              {leaderName ?? "Pemerintah Desa"}
            </dd>
          </div>
        </div>
        <div className="border-[#d6e2e6] p-5 max-[800px]:border-b min-[801px]:border-r">
          <dt className="text-[12px] text-[#5b6d74]">Layanan surat</dt>
          <dd className="m-0 mt-1 flex items-center gap-2 font-bold text-[#13242b]">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${suratOnline ? "bg-[#1f9d55]" : "bg-[#d9752b]"}`}
            />
            {suratOnline ? "Pengajuan online dibuka" : "Dilayani di kantor desa"}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-[12px] text-[#5b6d74]">Jam layanan</dt>
          <dd className="m-0 mt-1 font-bold text-[#13242b]">
            {layananSurat?.jamLayanan ?? "Belum tersedia"}
          </dd>
        </div>
      </dl>
    </section>
  );
}
