import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `warta@1.0.0`: kolofon koran — garis tebal di atas, nama desa
 * serif, dua kolom rubrik, dan alamat redaksi (kantor desa). Tidak memuat
 * tautan kabupaten atau media sosial yang di-hardcode.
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

const SERIF = "font-['Source_Serif_4',Georgia,'Times_New_Roman',serif]";
const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] text-[#4b463f] [&_a]:text-inherit [&_a]:no-underline [&_a]:hover:text-[#b91c1c] [&_a]:hover:underline";
const JUDUL_KOLOM =
  "mb-1 w-full border-b border-[#141210] pb-1 text-[12px] font-bold tracking-[0.16em] text-[#141210] uppercase";

export function FooterWarta({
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
      data-tema="warta"
      data-native="warta"
      className="mt-12 border-t-[6px] border-double border-[#141210] bg-(--public-background,#faf7f0)"
    >
      <div className="text-[#141210]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] gap-10 pt-12 pb-10 max-[980px]:grid-cols-2 max-[700px]:w-[calc(100%-32px)] max-[620px]:grid-cols-1">
          <div>
            <div className="flex items-center gap-3">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt=""
                  width={44}
                  height={44}
                  unoptimized
                  className="object-contain grayscale"
                />
              ) : null}
              <strong className={`${SERIF} text-[28px] leading-none font-black tracking-[-0.02em]`}>
                {villageName ? `Warta ${villageName}` : "Warta Desa"}
              </strong>
            </div>
            <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-[#4b463f] italic">
              {tagline}
            </p>
            {location ? <p className="mt-2 mb-0 text-[13px] text-[#6c665c]">{location}</p> : null}
          </div>
          <nav className={KOLOM} aria-label="Menu desa">
            <strong className={JUDUL_KOLOM}>Rubrik</strong>
            {MENU.map((m) => (
              <Link key={m.href} href={m.href}>
                {m.label}
              </Link>
            ))}
          </nav>
          <nav className={KOLOM} aria-label="Informasi desa">
            <strong className={JUDUL_KOLOM}>Layanan</strong>
            {INFORMASI.map((m) => (
              <Link key={m.href} href={m.href}>
                {m.label}
              </Link>
            ))}
          </nav>
          <div className={`${KOLOM} leading-relaxed [&_a]:text-[#b91c1c]`}>
            <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </div>
        </div>
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-[#141210] py-4 text-[12px] tracking-[0.08em] text-[#4b463f] uppercase max-[700px]:w-[calc(100%-32px)]">
          <span>
            © {new Date().getFullYear()} Pemerintah {villageName ? `Desa ${villageName}` : "Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
