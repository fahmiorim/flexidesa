import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `kenanga@1.0.0`: lila muda dengan nama desa serif, garis persik, identitas desa, dua
 * kolom menu, dan kontak tenant.
 * Tidak memuat tautan kabupaten atau media sosial yang di-hardcode.
 */
const MENU = [
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/berita", label: "Berita" },
  { href: "/agenda", label: "Agenda" },
  { href: "/galeri", label: "Galeri" },
];

const INFORMASI = [
  { href: "/layanan", label: "Layanan" },
  { href: "/pengaduan", label: "Pengaduan" },
  { href: "/statistik", label: "Data Desa" },
  { href: "/transparansi/apbdes", label: "APBDes" },
  { href: "/kontak", label: "Kontak" },
];

const SANS = "font-['Georgia','Times_New_Roman',serif]";
const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] font-semibold text-[#5d4a51] [&_a]:text-inherit! [&_a]:no-underline [&_a]:hover:text-[#7e3a6d]!";
const JUDUL_KOLOM = "mb-1 text-[12px] font-bold tracking-[0.16em] text-[#7e3a6d] uppercase";

export function FooterKenanga({
  villageName,
  location,
  logoUrl,
  judul,
  tagline,
  alamat,
  telepon,
  email,
}: ThemeFooterProps) {
  return (
    <footer
      data-tema="kenanga"
      data-native="kenanga"
      className="mt-16 border-t border-[#ecd5df] bg-[#f9eef2] text-[#2b1a24] [--public-accent:#7e3a6d]"
    >
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] gap-10 pt-14 pb-10 max-[980px]:grid-cols-2 max-[700px]:w-[calc(100%-32px)] max-[620px]:grid-cols-1">
        <div>
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt=""
                width={52}
                height={52}
                unoptimized
                className="rounded-[12px] bg-white object-contain p-1"
              />
            ) : (
              <span
                className={`grid size-13 place-items-center rounded-full bg-[#7e3a6d] text-white ${SANS} text-2xl font-normal`}
                aria-hidden="true"
              >
                {(villageName ?? "D").slice(0, 1)}
              </span>
            )}
            <span className="grid leading-tight">
              <small className="text-[12px] font-semibold text-[#7f6a71]">Pemerintah Desa</small>
              <strong className={`${SANS} text-xl font-normal`}>{villageName ?? "Desa"}</strong>
            </span>
          </div>
          <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed font-medium text-[#5d4a51]">
            {tagline}
          </p>
          {location ? <p className="mt-2 mb-0 text-[13px] text-[#7f6a71]">{location}</p> : null}
        </div>
        <nav className={KOLOM} aria-label="Menu desa">
          <strong className={JUDUL_KOLOM}>Jelajahi</strong>
          {MENU.map((m) => (
            <Link key={m.href} href={m.href}>
              {m.label}
            </Link>
          ))}
        </nav>
        <nav className={KOLOM} aria-label="Informasi desa">
          <strong className={JUDUL_KOLOM}>Informasi</strong>
          {INFORMASI.map((m) => (
            <Link key={m.href} href={m.href}>
              {m.label}
            </Link>
          ))}
        </nav>
        <div className={`${KOLOM} leading-relaxed [&_a]:text-[#7e3a6d]!`}>
          <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </div>
      </div>
      <div className="border-t border-[#ecd5df]">
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 py-4 text-[13px] font-semibold text-[#7f6a71] max-[700px]:w-[calc(100%-32px)]">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
