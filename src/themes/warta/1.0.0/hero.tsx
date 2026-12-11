import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `warta@1.0.0` — kop koran desa.
 *
 * Baris edisi (tanggal terbit dan lokasi), nama desa besar di antara garis
 * ganda, lalu dua kolom: tajuk (judul hero, ringkasan, dan tautan aksi) dan
 * kolom "Dari Meja Kepala Desa". Foto hero hanya tampil bila desa
 * mengunggahnya, sebagai foto berita berketerangan; tanpa foto, kop tetap
 * utuh. CTA utama adaptif: pengajuan surat online hanya bila desa melayani
 * surat mandiri.
 */
const SERIF = "font-['Source_Serif_4',Georgia,'Times_New_Roman',serif]";

function tanggalEdisi(): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date());
}

export function HeroWarta({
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
      data-hero="warta"
      data-native="warta"
      aria-label="Sambutan beranda"
      className="bg-(--public-background,#faf7f0) text-[#141210]"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-40px))] pt-8 pb-12 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-5 max-[700px]:pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141210] pb-2 text-[12px] font-semibold tracking-[0.14em] text-[#4b463f] uppercase">
          <span>{tanggalEdisi()}</span>
          <span>Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}</span>
          {location ? <span className="max-[700px]:hidden">{location}</span> : null}
        </div>
        <p
          className={`m-0 border-b-[6px] border-double border-[#141210] py-5 text-center ${SERIF} text-[clamp(40px,8vw,104px)] leading-[0.95] font-black tracking-[-0.03em] text-balance max-[700px]:py-4`}
        >
          {villageName ? `Warta ${villageName}` : "Warta Desa"}
        </p>
        <div className="mt-8 grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[700px]:mt-6">
          <div>
            <p className="m-0 text-[12px] font-bold tracking-[0.18em] text-[#b91c1c] uppercase">
              Tajuk Utama
            </p>
            <h1
              className={`mt-2 mb-0 ${SERIF} text-[clamp(30px,4.2vw,50px)] leading-[1.08] font-bold tracking-[-0.02em] text-balance`}
            >
              {judulHero}
            </h1>
            {heroImageUrl ? (
              <figure className="m-0 mt-5">
                <span className="relative block aspect-[16/8] overflow-hidden bg-[#ebe4d6]">
                  <Image
                    src={heroImageUrl}
                    alt=""
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 680px"
                    className="object-cover"
                  />
                </span>
                <figcaption className="mt-2 text-[12px] text-[#6c665c] italic">
                  {villageName ? `Suasana Desa ${villageName}.` : "Suasana desa."}
                </figcaption>
              </figure>
            ) : null}
            <p className="mt-4 mb-0 max-w-[640px] text-[18px] leading-relaxed text-[#4b463f] first-letter:float-left first-letter:mr-2 first-letter:font-['Source_Serif_4',Georgia,serif] first-letter:text-[56px] first-letter:leading-[0.85] first-letter:font-black first-letter:text-[#b91c1c] max-[620px]:text-[16px]">
              {subHero}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={aksiUtama.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-[#b91c1c] px-6 font-bold text-white no-underline transition-colors hover:bg-[#991b1b] [--public-accent:#ffffff]"
              >
                {aksiUtama.label}
              </Link>
              <Link
                href={ctaSekunder.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border-2 border-[#141210] px-6 font-bold text-[#141210] no-underline transition-colors hover:bg-[#141210] hover:text-white"
              >
                {ctaSekunder.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <aside className="border-l border-[#d9d2c5] pl-10 max-[900px]:border-t max-[900px]:border-l-0 max-[900px]:pt-8 max-[900px]:pl-0">
            <p className="m-0 border-b-2 border-[#141210] pb-2 text-[12px] font-bold tracking-[0.18em] uppercase">
              Dari Meja Kepala Desa
            </p>
            <figure className="m-0 mt-5 flex items-start gap-4">
              <span className="relative block size-24 shrink-0 overflow-hidden bg-[#ebe4d6] grayscale">
                <Image
                  src={leaderPhotoUrl ?? "/themes/warta/kepala-desa.svg"}
                  alt={leaderName ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="96px"
                  className="object-cover"
                />
              </span>
              <figcaption className="min-w-0">
                <strong className={`block ${SERIF} text-[22px] leading-tight font-bold`}>
                  {leaderName ?? "Pemerintah Desa"}
                </strong>
                <small className="mt-1 block text-[13px] text-[#6c665c]">
                  {leaderRole ?? "Kepala Desa"}
                </small>
              </figcaption>
            </figure>
            <ul className="m-0 mt-6 list-none divide-y divide-[#d9d2c5] border-t border-[#d9d2c5] p-0 text-[15px]">
              {[
                { href: "/pengumuman", label: "Pengumuman resmi" },
                { href: "/agenda", label: "Agenda kegiatan" },
                { href: "/transparansi/apbdes", label: "Transparansi APBDes" },
              ].map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className={`flex items-center justify-between py-3 ${SERIF} font-semibold text-[#141210] no-underline hover:text-[#b91c1c]`}
                  >
                    {t.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
