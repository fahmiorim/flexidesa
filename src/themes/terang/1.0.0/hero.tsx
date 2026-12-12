import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `terang@1.0.0` — kontras tinggi dan ramah lansia.
 *
 * Latar kuning penuh dengan teks hitam (kontras ±14:1), judul sangat besar,
 * dua tombol tinggi bergaris hitam tebal. Foto desa berbingkai hitam di kanan
 * dan kartu kepala desa diletakkan di bawah foto, bukan di atasnya, sehingga
 * tidak ada teks yang menumpuk di atas gambar. Di ponsel foto tetap tampil
 * 16:9 di bawah tombol. CTA utama adaptif: pengajuan surat online hanya bila
 * desa melayani surat mandiri.
 */
export function HeroTerang({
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
      data-hero="terang"
      data-native="terang"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden border-b-4 border-[#0a0a0a] bg-[#ffd400] text-[#0a0a0a]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30%] -right-[10%] -z-10 aspect-square w-[80%] rounded-full bg-[repeating-conic-gradient(from_0deg,rgb(255_255_255/0.32)_0deg_6deg,transparent_6deg_18deg)] [mask-image:radial-gradient(circle,#000_25%,transparent_68%)] max-[700px]:w-[150%]"
      />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] items-center gap-12 py-16 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-8 max-[700px]:py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0">
          <p className="m-0 inline-block rounded-md bg-[#0a0a0a] px-3 py-1.5 text-[17px] font-bold text-[#ffffff] [--public-accent:#ffd400]">
            Situs Resmi {villageName ? `Desa ${villageName}` : "Pemerintah Desa"}
          </p>
          <h1 className="mt-6 mb-0 font-['Atkinson_Hyperlegible',Verdana,Tahoma,Arial,sans-serif] text-[clamp(38px,5.4vw,66px)] leading-[1.06] font-bold text-balance text-[#0a0a0a]">
            {judulHero}
            {villageName ? (
              <span className="mt-1 block underline decoration-[6px] underline-offset-[10px]">
                {villageName}
              </span>
            ) : null}
          </h1>
          <p className="mt-8 mb-0 max-w-[620px] text-[21px] leading-relaxed font-medium text-[#0a0a0a] max-[620px]:text-[19px]">
            {subHero}
          </p>
          {location ? (
            <p className="mt-3 mb-0 text-[18px] font-bold text-[#0a0a0a]">{location}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-14 items-center gap-2 rounded-md border-2 border-[#0a0a0a] bg-[#0a0a0a] px-7 text-[19px] font-bold text-[#ffffff] no-underline transition-colors hover:bg-[#262626] [--public-accent:#ffd400]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-14 items-center gap-2 rounded-md border-2 border-[#0a0a0a] bg-[#ffffff] px-7 text-[19px] font-bold text-[#0a0a0a] underline decoration-2 underline-offset-4 transition-colors hover:bg-[#fff4b3]"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div data-hero-media="terang" className="min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] border-4 border-[#0a0a0a] bg-[#ffffff] max-[700px]:aspect-[16/9]">
            <Image
              src={heroImageUrl ?? "/themes/terang/pemandangan-desa.webp"}
              alt={villageName ? `Pemandangan Desa ${villageName}` : "Pemandangan desa"}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <figure className="m-0 mt-4 flex items-center gap-4 rounded-[8px] border-4 border-[#0a0a0a] bg-[#ffffff] p-3 max-[700px]:gap-3">
            <span className="relative block size-16 shrink-0 overflow-hidden rounded-md border-2 border-[#0a0a0a] bg-[#f0f0f0] max-[700px]:size-14">
              <Image
                src={leaderPhotoUrl ?? "/themes/terang/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="64px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0">
              <small className="block text-[16px] font-bold text-[#0033a0]">
                {leaderRole ?? "Kepala Desa"}
              </small>
              <strong className="block text-[21px] leading-tight text-[#0a0a0a] max-[700px]:text-[19px]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
