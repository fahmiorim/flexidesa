import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `balai@1.0.0` — gaya formal pemerintahan.
 *
 * Pita merah-putih tipis di atas, panel navy penuh lebar dengan judul sans
 * tegas di kiri dan foto desa berbingkai di kanan. Kartu resmi kepala desa
 * menempel di sudut foto. Garis emas memisahkan judul dan nama desa. CTA
 * utama adaptif: pengajuan surat online hanya bila desa melayani surat
 * mandiri. Di ponsel (≤700px) foto tampil ringkas 16:9 dengan kartu kepala
 * desa yang lebih kecil, bukan disembunyikan. Foto kosong memakai aset bawaan paket di `public/themes/balai/`.
 */
export function HeroBalai({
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
    <section data-hero="balai" data-native="balai" aria-label="Sambutan beranda">
      <div aria-hidden="true" className="grid h-1.5 grid-rows-2">
        <span className="bg-[#b42318]" />
        <span className="bg-white" />
      </div>
      <div className="relative isolate overflow-hidden bg-[#0b2447] text-white">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgb(22_63_122/0.9),transparent_55%),repeating-linear-gradient(135deg,rgb(255_255_255/0.035)_0_2px,transparent_2px_14px)]"
        />
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] items-center gap-12 pt-16 pb-32 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-8 max-[700px]:pt-10 max-[700px]:pb-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="min-w-0">
            <p className="m-0 inline-flex items-center gap-2 border-l-4 border-[#d4a72c] pl-3 text-[13px] font-bold uppercase tracking-[0.18em] text-[#dce4f2]">
              Situs Resmi Pemerintah {villageName ?? "Desa"}
            </p>
            <h1 className="mt-5 mb-0 font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif] text-[clamp(34px,4.8vw,58px)] leading-[1.08] font-extrabold tracking-[-0.01em] text-balance text-white">
              {judulHero}
              {villageName ? (
                <span className="mt-2 block text-(--public-accent,#d4a72c)">{villageName}</span>
              ) : null}
            </h1>
            <span aria-hidden="true" className="mt-6 block h-1 w-20 bg-[#d4a72c]" />
            <p className="mt-6 mb-0 max-w-xl text-[17px] leading-relaxed text-[#dce4f2] max-[620px]:text-[15px]">
              {subHero}
            </p>
            {location ? <p className="mt-2 mb-0 text-sm text-[#c3cfe4]">{location}</p> : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={aksiUtama.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-(--public-accent,#d4a72c) px-6 py-3 font-bold text-[#0b2447] no-underline transition-colors hover:bg-[#e2bb4d]"
              >
                {aksiUtama.label}
              </Link>
              <Link
                href={ctaSekunder.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/60 px-6 py-3 font-bold text-white no-underline transition-colors hover:bg-white/10"
              >
                {ctaSekunder.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div data-hero-media="balai" className="relative max-[700px]:mb-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border-4 border-white/90 max-[700px]:aspect-[16/9] max-[700px]:rounded-lg max-[700px]:border-[3px] bg-[#163f7a] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
              <Image
                src={heroImageUrl ?? "/themes/balai/pemandangan-desa.webp"}
                alt=""
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <figure className="absolute -bottom-8 -left-6 m-0 flex items-center gap-3 rounded-md border-t-4 border-[#d4a72c] bg-white py-3 pr-5 pl-3 max-[700px]:-bottom-6 max-[700px]:left-3 max-[700px]:max-w-[calc(100%-24px)] max-[700px]:gap-2.5 max-[700px]:border-t-[3px] max-[700px]:py-2 max-[700px]:pr-4 max-[700px]:pl-2 text-[#14213d] shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]">
              <span className="relative block size-16 shrink-0 overflow-hidden rounded-md bg-[#e7edf8] max-[700px]:size-11">
                <Image
                  src={leaderPhotoUrl ?? "/themes/balai/kepala-desa.svg"}
                  alt={leaderName ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="(max-width: 700px) 44px, 64px"
                  className="object-cover"
                />
              </span>
              <figcaption className="min-w-0">
                <small className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#b42318] max-[700px]:text-[10px]">
                  {leaderRole ?? "Kepala Desa"}
                </small>
                <strong className="block truncate text-[17px] leading-tight max-[700px]:text-[15px]">
                  {leaderName ?? "Pemerintah Desa"}
                </strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
