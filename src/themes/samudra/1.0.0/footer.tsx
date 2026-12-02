import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `samudra@1.0.0`.
 *
 * Berbeda dari footer bersama Arunika (lima kolom kartu gelap): pita ajakan
 * layanan bergradasi, identitas desa sebagai satu blok editorial, peta situs
 * bernomor dua grup, dan kontak berlabel. Seluruh data (identitas, tagline,
 * tautan, kontak, hak cipta) berasal dari `ThemeFooterProps` yang sama
 * dengan footer bersama, sehingga tidak ada field yang hilang.
 */
const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/layanan", label: "Layanan" },
];

const INFORMASI = [
  { href: "/informasi", label: "Informasi Desa" },
  { href: "/berita", label: "Berita Desa" },
  { href: "/pengumuman", label: "Pengumuman" },
  { href: "/agenda", label: "Agenda Kegiatan" },
  { href: "/galeri", label: "Galeri" },
  { href: "/transparansi/laporan-keuangan", label: "Laporan Keuangan" },
];

export function FooterSamudra({
  villageName,
  location,
  logoUrl,
  judul,
  tagline,
  alamat,
  telepon,
  email,
  widget,
}: ThemeFooterProps) {
  return (
    <footer
      className="border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-secondary,#083344)_30%,var(--sd-dalam))] text-[#f4fbfa]"
      data-tema="samudra"
    >
      <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-[#ffffff1f] pt-[1.75rem] pb-6 max-[620px]:w-[calc(100%-28px)]">
        <div>
          <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
            Layanan publik
          </p>
          <h2 className="m-0 text-[clamp(1.25rem,2.4vw,1.7rem)] tracking-[-0.025em] text-balance text-[#f8fbff]">
            Butuh surat atau ingin menyampaikan aspirasi?
          </h2>
          <p className="m-0 mt-[0.35rem] max-w-[36rem] text-[0.88rem] leading-[1.6] text-[color-mix(in_srgb,#f8fbff_72%,transparent)]">
            Pengajuan surat online dan pengaduan warga dapat dilakukan langsung dari portal ini.
          </p>
        </div>
        <div className="flex flex-wrap gap-[0.6rem] max-[620px]:w-full">
          <Link
            className="inline-flex min-h-[2.75rem] items-center rounded-full bg-(--public-accent) px-[1.3rem] text-[0.88rem] font-extrabold text-[#10202b] hover:bg-[color-mix(in_srgb,var(--public-accent,#f59e0b)_82%,white)]"
            href="/layanan/surat"
          >
            Ajukan Surat Online →
          </Link>
          <Link
            className="inline-flex min-h-[2.75rem] items-center rounded-full border border-[#ffffff59] bg-[#ffffff14] px-[1.3rem] text-[0.88rem] font-extrabold text-[#f8fbff] hover:border-[#ffffffa6] hover:bg-[#ffffff24]"
            href="/kontak"
          >
            Kontak &amp; Pengaduan
          </Link>
        </div>
      </div>

      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.35fr)_minmax(0,1.3fr)_minmax(0,0.9fr)] gap-8 py-[1.75rem] max-[900px]:grid-cols-2 max-[620px]:w-[calc(100%-28px)] max-[620px]:grid-cols-1 max-[620px]:gap-6">
        <div className="max-[900px]:col-span-full">
          <div className="flex items-center gap-[0.7rem]">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt=""
                width={44}
                height={44}
                unoptimized
                className="flex-none object-contain"
              />
            ) : null}
            <div className="grid leading-[1.2]">
              <strong className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[color-mix(in_srgb,#f8fbff_65%,transparent)]">
                {judul}
              </strong>
              <b className="text-[1.05rem] tracking-[-0.01em] text-[#f8fbff]">
                {villageName ?? "Pemerintah Desa"}
              </b>
              <small className="mt-[0.2rem] text-[0.72rem] text-[color-mix(in_srgb,#f8fbff_60%,transparent)]">
                {location}
              </small>
            </div>
          </div>
          <p className="m-0 mt-[0.8rem] max-w-[20rem] text-[0.84rem] leading-[1.65] text-[color-mix(in_srgb,#f8fbff_68%,transparent)]">
            {tagline}
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-[1.2rem]" aria-label="Peta situs">
          <div>
            <strong className="mb-[0.6rem] block text-[0.68rem] uppercase tracking-[0.16em] text-(--public-accent)">
              Menu
            </strong>
            <ol className="m-0 grid list-none p-0">
              {MENU.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-[0.55rem] py-[0.32rem] text-[0.86rem] font-semibold text-[color-mix(in_srgb,#f8fbff_82%,transparent)] hover:text-white"
                  >
                    <b
                      aria-hidden="true"
                      className="text-[0.68rem] font-extrabold tracking-[0.06em] text-(--public-accent)"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <strong className="mb-[0.6rem] block text-[0.68rem] uppercase tracking-[0.16em] text-(--public-accent)">
              Informasi
            </strong>
            <ol className="m-0 grid list-none p-0">
              {INFORMASI.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-[0.55rem] py-[0.32rem] text-[0.86rem] font-semibold text-[color-mix(in_srgb,#f8fbff_82%,transparent)] hover:text-white"
                  >
                    <b
                      aria-hidden="true"
                      className="text-[0.68rem] font-extrabold tracking-[0.06em] text-(--public-accent)"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div>
          <strong className="mb-[0.6rem] block text-[0.68rem] uppercase tracking-[0.16em] text-(--public-accent)">
            Kontak Desa
          </strong>
          <p className="m-0 mb-[0.55rem] grid gap-[0.1rem] text-[0.86rem] leading-[1.5] text-[color-mix(in_srgb,#f8fbff_82%,transparent)]">
            <span className="text-[0.66rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,#f8fbff_60%,transparent)]">
              Alamat
            </span>
            {alamat || location || "Alamat kantor belum tersedia"}
          </p>
          {telepon ? (
            <p className="m-0 mb-[0.55rem] grid gap-[0.1rem] text-[0.86rem] leading-[1.5] text-[color-mix(in_srgb,#f8fbff_82%,transparent)]">
              <span className="text-[0.66rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,#f8fbff_60%,transparent)]">
                Telepon
              </span>
              <a
                href={`tel:${telepon}`}
                className="font-semibold text-inherit hover:text-(--public-accent)"
              >
                {telepon}
              </a>
            </p>
          ) : null}
          {email ? (
            <p className="m-0 mb-[0.55rem] grid gap-[0.1rem] text-[0.86rem] leading-[1.5] text-[color-mix(in_srgb,#f8fbff_82%,transparent)]">
              <span className="text-[0.66rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,#f8fbff_60%,transparent)]">
                Email
              </span>
              <a
                href={`mailto:${email}`}
                className="font-semibold text-inherit hover:text-(--public-accent)"
              >
                {email}
              </a>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-[#ffffff1f] py-[0.95rem] text-[0.76rem] text-[color-mix(in_srgb,#f8fbff_62%,transparent)] max-[620px]:w-[calc(100%-28px)]">
        <span>
          © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}. All rights reserved.
        </span>
        {widget ?? null}
        <span>Transparan · Informatif · Melayani</span>
      </div>
    </footer>
  );
}
