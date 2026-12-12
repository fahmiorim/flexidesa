import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `gotong@1.0.0` — poster ceria bergaya neo-brutalis.
 *
 * Latar kuning bertitik, judul hitam tebal dengan nama desa di "stiker"
 * merah muda yang sedikit miring, dan foto desa (atau foto gotong royong
 * bawaan paket) dalam bingkai hitam tebal berbayang tegas. Kartu kepala desa
 * menempel di sudut foto, dan pita hitam berjalan menutup hero. CTA utama
 * adaptif: pengajuan surat online hanya bila desa melayani surat mandiri.
 */
const PITA = [
  { label: "Layanan Surat", href: "/layanan" },
  { label: "Kabar Desa", href: "/berita" },
  { label: "Data Desa", href: "/statistik" },
  { label: "Agenda Warga", href: "/agenda" },
  { label: "Aspirasi", href: "/pengaduan" },
];

export function HeroGotong({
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
      data-hero="gotong"
      data-native="gotong"
      aria-label="Sambutan beranda"
      className="relative isolate overflow-hidden border-b-[3px] border-[#111111] bg-[#ffd23f] text-[#111111]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(17_17_17/0.14)_1.5px,transparent_1.5px)] bg-size-[22px_22px]"
      />
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-14 pt-16 pb-20 max-[900px]:grid-cols-1 max-[900px]:gap-12 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-10 max-[700px]:pb-14">
        <div>
          <p className="m-0 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-4 py-1.5 text-[13px] font-extrabold shadow-[3px_3px_0_#111111]">
            <span aria-hidden="true">★</span>
            Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
          </p>
          <h1 className="mt-7 mb-0 font-['Manrope','Segoe_UI',Arial,sans-serif] text-[clamp(38px,5.6vw,68px)] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance">
            {judulHero}
            {villageName ? (
              <span className="mt-3 block w-fit -rotate-1 rounded-[10px] border-[3px] border-[#111111] bg-[#ff5d8f] px-4 pb-1 text-white shadow-[6px_6px_0_#111111]">
                {villageName}
              </span>
            ) : null}
          </h1>
          <p className="mt-7 mb-0 max-w-[540px] text-[18px] leading-relaxed font-medium text-[#222222] max-[620px]:text-[16px]">
            {subHero}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={aksiUtama.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#111111] bg-[#2b4acb] px-6 font-extrabold text-white no-underline shadow-[4px_4px_0_#111111] transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111] [--public-accent:#ffffff]"
            >
              {aksiUtama.label}
            </Link>
            <Link
              href={ctaSekunder.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-6 font-extrabold text-[#111111] no-underline shadow-[4px_4px_0_#111111] transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111]"
            >
              {ctaSekunder.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[540px] pb-10 max-[900px]:pb-12">
          <div className="relative aspect-[4/3] rotate-[1.5deg] overflow-hidden rounded-[16px] border-[3px] border-[#111111] bg-[#3ddc97] shadow-[10px_10px_0_#111111]">
            <Image
              src={heroImageUrl ?? "/themes/gotong/pemandangan-desa.webp"}
              alt=""
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 100vw, 540px"
              className="object-cover"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -top-6 -right-4 grid size-24 rotate-12 place-items-center rounded-full border-[3px] border-[#111111] bg-[#3ddc97] text-center text-[13px] leading-tight font-extrabold shadow-[4px_4px_0_#111111] max-[700px]:size-20 max-[700px]:text-[11px]"
          >
            Ayo
            <br />
            guyub!
          </span>
          <figure className="absolute bottom-0 left-0 m-0 flex max-w-[86%] -rotate-1 items-center gap-3 rounded-[12px] border-[3px] border-[#111111] bg-white p-2.5 pr-5 shadow-[5px_5px_0_#111111]">
            <span className="relative block size-12 shrink-0 overflow-hidden rounded-[8px] border-2 border-[#111111] bg-[#ffd23f]">
              <Image
                src={leaderPhotoUrl ?? "/themes/gotong/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="48px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className="block truncate text-[15px] font-extrabold">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="mt-0.5 block truncate text-[12px] font-semibold text-[#4a4a4a]">
                {leaderRole ?? "Kepala Desa"}
                {location ? ` · ${location}` : ""}
              </small>
            </figcaption>
          </figure>
        </div>
      </div>
      <nav
        aria-label="Pintasan warga"
        className="border-t-[3px] border-[#111111] bg-[#111111] text-[#ffd23f]"
      >
        <ul className="mx-auto m-0 flex w-[min(1180px,calc(100%-40px))] list-none justify-between gap-6 overflow-x-auto p-0 py-3 text-[14px] font-extrabold tracking-[0.06em] whitespace-nowrap uppercase max-[700px]:w-[calc(100%-32px)]">
          {PITA.map((p, i) => (
            <li key={p.href} className="flex shrink-0 items-center gap-6">
              {i > 0 ? (
                <span aria-hidden="true" className="text-[#ff5d8f]">
                  ✦
                </span>
              ) : null}
              <Link
                href={p.href}
                className="text-[#ffd23f] no-underline underline-offset-4 hover:underline focus-visible:underline"
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
