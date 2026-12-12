import Image from "next/image";
import Link from "next/link";

import { ServiceStatus } from "../../beranda-edisi";
import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `bening@1.0.0` — "mata air": minimalis dan ringan.
 *
 * Identitas Bening adalah air jernih: riak melingkar dari SVG garis (tanpa
 * gambar raster) di sisi kanan dengan kartu status layanan berlapis kaca di
 * pusat riak, gelombang tipis di bawah nama desa, dan tepi bawah hero yang
 * bergelombang. Huruf Outfit yang ringan menjaga kesan bening. Satu baris
 * kepala desa dengan foto bundar kecil. Foto hero desa sengaja tidak dipakai agar halaman pertama
 * tetap cepat di koneksi lambat dan rapi untuk desa yang belum punya foto
 * bagus. CTA utama adaptif: pengajuan surat online hanya bila desa melayani
 * surat mandiri.
 */
export function HeroBening({
  villageName,
  location,
  leaderName,
  leaderRole,
  leaderPhotoUrl,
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
      data-hero="bening"
      data-native="bening"
      aria-label="Sambutan beranda"
      className="bening-hero relative isolate overflow-hidden"
    >
      <div className="mx-auto w-[min(1080px,calc(100%-40px))] pt-16 pb-14 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-12 max-[700px]:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0">
            <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-(--public-surface,#ffffff) py-1 pr-3 pl-1.5 text-[13px] font-medium text-[#52525b]">
              <span
                className="size-2 rounded-full bg-(--public-primary,#0f766e) [--public-accent:#ffffff]"
                aria-hidden="true"
              />
              Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
            </p>
            <h1 className="bening-judul mt-6 mb-0 max-w-[820px] text-[clamp(38px,5.8vw,68px)] leading-[1.02] font-medium tracking-[-0.035em] text-balance text-(--public-text,#18181b)">
              {judulHero}
              {villageName ? (
                <span className="bening-riak-teks block text-(--public-primary,#0f766e)">
                  {villageName}
                </span>
              ) : null}
            </h1>
            <p className="mt-6 mb-0 max-w-[620px] text-[18px] leading-relaxed text-[#52525b] max-[620px]:text-[16px]">
              {subHero}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={aksiUtama.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-(--public-primary,#0f766e) px-6 font-semibold text-white no-underline transition-colors hover:bg-[#115e59] [--public-accent:#ffffff]"
              >
                {aksiUtama.label}
              </Link>
              <Link
                href={ctaSekunder.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#d4d4d8] bg-(--public-surface,#ffffff) px-6 font-semibold text-(--public-text,#18181b) no-underline transition-colors hover:border-[#0f766e] hover:text-[#0f766e]"
              >
                {ctaSekunder.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div data-hero-kolam="bening" className="bening-kolam">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="bening-kolam-riak"
              fill="none"
              stroke="currentColor"
            >
              {[40, 72, 104, 136, 168, 196].map((r, i) => (
                <ellipse
                  key={r}
                  cx="200"
                  cy="200"
                  rx={r}
                  ry={r * 0.92}
                  strokeWidth={i === 0 ? 2 : 1.25}
                  opacity={1 - i * 0.14}
                />
              ))}
              <path
                d="M200 120c14 20 22 34 22 46a22 22 0 01-44 0c0-12 8-26 22-46z"
                strokeWidth="2"
              />
            </svg>
            <ServiceStatus
              layananSurat={layananSurat}
              className="bening-status relative max-lg:max-w-[420px]"
            />
          </div>
        </div>
        <ul className="mt-10 mb-0 grid list-none grid-cols-3 gap-3 p-0 max-[700px]:grid-cols-1">
          {[
            { href: aksiUtama.href, n: "01", judul: "Urus surat", ket: "Syarat dan pengajuan" },
            { href: "/pengaduan", n: "02", judul: "Sampaikan aspirasi", ket: "Pengaduan warga" },
            {
              href: "/transparansi/apbdes",
              n: "03",
              judul: "Pantau anggaran",
              ket: "APBDes terbuka",
            },
          ].map((p) => (
            <li key={p.n}>
              <Link
                href={p.href}
                className="group flex h-full items-center gap-4 rounded-[14px] border border-[#ccebe6] bg-white/80 p-4 backdrop-blur-sm text-(--public-text,#18181b) no-underline transition-colors hover:border-[#0f766e]"
              >
                <span className="bening-tetes grid size-10 shrink-0 place-items-center text-[13px] font-semibold text-[#0f766e]">
                  {p.n}
                </span>
                <span className="min-w-0 leading-tight">
                  <strong className="block text-[15px] font-semibold">{p.judul}</strong>
                  <small className="block text-[13px] text-[#52525b]">{p.ket}</small>
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto text-[#0f766e] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#ccebe6] pt-6 max-[700px]:mt-10">
          <figure className="m-0 flex min-w-0 items-center gap-3">
            <span className="relative block size-11 shrink-0 overflow-hidden rounded-full bg-[#f0fdfa]">
              <Image
                src={leaderPhotoUrl ?? "/themes/bening/kepala-desa.svg"}
                alt={leaderName ?? "Kepala desa"}
                fill
                unoptimized
                sizes="44px"
                className="object-cover"
              />
            </span>
            <figcaption className="min-w-0 leading-tight">
              <strong className="block truncate text-[15px] font-semibold text-(--public-text,#18181b)">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              <small className="block text-[13px] text-[#52525b]">
                {leaderRole ?? "Kepala Desa"}
              </small>
            </figcaption>
          </figure>
          {location ? (
            <p className="m-0 flex items-center gap-2 text-[14px] text-[#52525b]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 text-[#0f766e]"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
              {location}
            </p>
          ) : null}
        </div>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="bening-tepi block h-8 w-full max-[700px]:h-5"
      >
        <path d="M0 24c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0v24H0z" />
      </svg>
    </section>
  );
}
