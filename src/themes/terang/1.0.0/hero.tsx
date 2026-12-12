import { ArrowRight, BarChart3, FileText, Megaphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `terang@1.0.0` — "pagi cerah" ramah lansia.
 *
 * Terang adalah tema keterbacaan: huruf Atkinson Hyperlegible yang dirancang
 * untuk penglihatan rendah, teks biru tua di atas latar langit pagi, dan
 * matahari lembut sebagai motif. Tiga langkah layanan tampil sebagai kartu
 * putih besar bernomor bulat sehingga mudah disentuh, tanpa teks di atas foto.
 * CTA utama adaptif: pengajuan surat online hanya bila desa melayani surat
 * mandiri.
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
  const langkah = [
    {
      no: "1",
      href: aksiUtama.href,
      label: "Mengurus surat",
      ket: "Syarat dan cara pengajuan",
      Ikon: FileText,
    },
    {
      no: "2",
      href: "/pengaduan",
      label: "Menyampaikan pengaduan",
      ket: "Dibaca perangkat desa",
      Ikon: Megaphone,
    },
    {
      no: "3",
      href: "/transparansi/apbdes",
      label: "Melihat anggaran",
      ket: "APBDes terbuka untuk warga",
      Ikon: BarChart3,
    },
  ];
  return (
    <section
      data-hero="terang"
      data-native="terang"
      aria-label="Sambutan beranda"
      className="terang-hero relative isolate overflow-hidden text-[#0b1b3a]"
    >
      <span aria-hidden="true" className="terang-matahari" />
      <div className="relative mx-auto grid w-[min(1180px,calc(100%-40px))] items-start gap-12 pt-14 pb-16 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-8 max-[700px]:pt-10 max-[700px]:pb-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="min-w-0">
          <p className="terang-label m-0">
            <span aria-hidden="true" className="terang-titik" />
            Situs Resmi {villageName ? `Desa ${villageName}` : "Pemerintah Desa"}
          </p>
          <h1 className="terang-judul mt-6 mb-0 text-[clamp(38px,5.2vw,64px)] leading-[1.08] font-bold text-balance">
            {judulHero}
            {villageName ? <span className="terang-judul-desa">{villageName}</span> : null}
          </h1>
          <p className="mt-7 mb-0 max-w-[620px] text-[21px] leading-relaxed text-[#1e2b47] max-[620px]:text-[19px]">
            {subHero}
          </p>
          {location ? (
            <p className="mt-3 mb-0 text-[18px] font-bold text-[#0a3f99]">{location}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={aksiUtama.href} className="terang-tombol" data-jenis="utama">
              {aksiUtama.label} <ArrowRight aria-hidden="true" className="size-6" />
            </Link>
            <Link href={ctaSekunder.href} className="terang-tombol" data-jenis="kedua">
              {ctaSekunder.label}
            </Link>
          </div>
          <figure className="terang-kades m-0 mt-9">
            <span className="relative block size-16 shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-[#eaf2ff] shadow-[0_0_0_2px_#0a3f99]">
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
              <small className="block text-[16px] font-bold text-[#0a3f99]">
                {leaderRole ?? "Kepala Desa"}
              </small>
              <strong className="block text-[21px] leading-tight">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
            </figcaption>
          </figure>
        </div>

        <div data-hero-media="terang" className="terang-papan min-w-0">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[18px] bg-[#eaf2ff]">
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
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-5 pb-3">
            <p className="m-0 text-[20px] font-bold">Apa yang ingin Anda lakukan?</p>
            <p className="terang-lampu m-0" data-buka={suratOnline ? "ya" : "tidak"}>
              <span aria-hidden="true" />
              {suratOnline ? "Surat online buka" : "Layani di kantor"}
              {layananSurat?.jamLayanan ? ` · ${layananSurat.jamLayanan}` : ""}
            </p>
          </div>
          <ol className="m-0 grid list-none gap-3 p-0">
            {langkah.map(({ no, href, label, ket, Ikon }) => (
              <li key={no}>
                <Link href={href} className="terang-loket">
                  <span aria-hidden="true" className="terang-loket-no">
                    {no}
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block text-[21px] leading-tight max-[420px]:text-[19px]">
                      {label}
                    </strong>
                    <small className="block text-[16px] text-[#33405c]">{ket}</small>
                  </span>
                  <Ikon
                    aria-hidden="true"
                    className="size-8 shrink-0 text-[#0a3f99] max-[420px]:hidden"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
