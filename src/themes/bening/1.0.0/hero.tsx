import Image from "next/image";
import Link from "next/link";

import { ServiceStatus } from "../../beranda-edisi";
import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `bening@1.0.0` — minimalis dan ringan.
 *
 * Kanvas putih dengan pola titik tipis dari CSS (tanpa gambar), label situs
 * resmi, judul besar, dua tombol, dan satu baris kepala desa dengan foto
 * bundar kecil. Foto hero desa sengaja tidak dipakai agar halaman pertama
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
      className="relative isolate border-b border-[#e4e4e7] bg-(--public-background,#ffffff)"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(15_118_110/0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000_20%,transparent_95%)]"
      />
      <div className="mx-auto w-[min(1080px,calc(100%-40px))] pt-16 pb-14 max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-12 max-[700px]:pb-12">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-(--public-surface,#ffffff) py-1 pr-3 pl-1.5 text-[13px] font-medium text-[#52525b]">
              <span
                className="size-2 rounded-full bg-(--public-primary,#0f766e) [--public-accent:#ffffff]"
                aria-hidden="true"
              />
              Situs resmi {villageName ? `Desa ${villageName}` : "pemerintah desa"}
            </p>
            <h1 className="mt-6 mb-0 max-w-[820px] font-['Inter',system-ui,'Segoe_UI',Arial,sans-serif] text-[clamp(36px,5.6vw,64px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-(--public-text,#18181b)">
              {judulHero}
              {villageName ? (
                <span className="block text-(--public-primary,#0f766e)">{villageName}</span>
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
          <ServiceStatus
            layananSurat={layananSurat}
            className="bening-status max-lg:max-w-[420px]"
          />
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
                className="group flex h-full items-center gap-4 rounded-[14px] border border-[#e4e4e7] bg-(--public-surface,#ffffff) p-4 text-(--public-text,#18181b) no-underline transition-colors hover:border-[#0f766e]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#f0fdfa] text-[13px] font-semibold text-[#0f766e]">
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
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#e4e4e7] pt-6 max-[700px]:mt-10">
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
    </section>
  );
}
