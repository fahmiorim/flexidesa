import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `gotong@1.0.0`: biru kobalt bergaris hitam tebal, identitas desa
 * dalam kotak kuning berbayang tegas, dua kolom menu, dan kontak tenant.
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

const SANS = "font-['Manrope','Segoe_UI',Arial,sans-serif]";
const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] font-semibold text-white/85 [&_a]:text-inherit [&_a]:no-underline [&_a]:hover:text-[#ffd23f]";
const JUDUL_KOLOM =
  "mb-1 inline-block rounded-full border-2 border-[#111111] bg-[#ffd23f] px-3 py-0.5 text-[12px] font-extrabold tracking-[0.06em] text-[#111111] uppercase";

export function FooterGotong({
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
      data-tema="gotong"
      data-native="gotong"
      className="mt-16 border-t-[3px] border-[#111111] bg-[#2b4acb] text-white [--public-accent:#ffd23f]"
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
                className="rounded-[10px] border-2 border-[#111111] bg-white object-contain p-1 shadow-[3px_3px_0_#111111]"
              />
            ) : (
              <span
                className={`grid size-13 place-items-center rounded-[10px] border-2 border-[#111111] bg-[#ffd23f] ${SANS} text-2xl font-extrabold text-[#111111] shadow-[3px_3px_0_#111111]`}
                aria-hidden="true"
              >
                {(villageName ?? "D").slice(0, 1)}
              </span>
            )}
            <span className="grid leading-tight">
              <small className="text-[12px] font-semibold text-white/75">Pemerintah Desa</small>
              <strong className={`${SANS} text-xl font-extrabold`}>{villageName ?? "Desa"}</strong>
            </span>
          </div>
          <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed font-medium text-white/85">
            {tagline}
          </p>
          {location ? <p className="mt-2 mb-0 text-[13px] text-white/65">{location}</p> : null}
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
        <div className={`${KOLOM} leading-relaxed [&_a]:text-[#ffd23f]`}>
          <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </div>
      </div>
      <div className="border-t-[3px] border-[#111111] bg-[#111111]">
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 py-4 text-[13px] font-semibold text-white/70 max-[700px]:w-[calc(100%-32px)]">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
