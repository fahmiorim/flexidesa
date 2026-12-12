import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `senja@1.0.0`: indigo malam dengan garis gradasi jingga–merah muda
 * di tepi atas, identitas desa, dua kolom menu, dan kontak tenant. Tidak
 * memuat tautan kabupaten atau media sosial yang di-hardcode.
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

const SANS = "font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif]";
const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] text-[#c7c2ea] [&_a]:text-inherit [&_a]:no-underline [&_a]:hover:text-[#fdba74]";
const JUDUL_KOLOM = "mb-1 text-[13px] font-bold tracking-[0.08em] text-white uppercase";

export function FooterSenja({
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
      data-tema="senja"
      data-native="senja"
      className="relative mt-16 overflow-hidden bg-[#1e1b4b] text-white [--public-accent:#fdba74]"
    >
      <span
        aria-hidden="true"
        className="block h-1.5 w-full bg-[linear-gradient(90deg,#f97316,#db2777,#7c3aed)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[420px] rounded-full bg-[radial-gradient(circle,rgb(219_39_119/0.28),transparent_65%)]"
      />
      <div className="relative mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] gap-10 pt-14 pb-10 max-[980px]:grid-cols-2 max-[700px]:w-[calc(100%-32px)] max-[620px]:grid-cols-1">
        <div>
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt=""
                width={48}
                height={48}
                unoptimized
                className="rounded-full bg-white object-contain p-1"
              />
            ) : (
              <span
                className={`grid size-12 place-items-center rounded-full bg-[linear-gradient(135deg,#f97316,#db2777)] ${SANS} text-xl font-extrabold text-white`}
                aria-hidden="true"
              >
                {(villageName ?? "D").slice(0, 1)}
              </span>
            )}
            <span className="grid leading-tight">
              <small className="text-[12px] text-[#c7c2ea]">Pemerintah Desa</small>
              <strong className={`${SANS} text-xl font-extrabold`}>{villageName ?? "Desa"}</strong>
            </span>
          </div>
          <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-[#c7c2ea]">
            {tagline}
          </p>
          {location ? <p className="mt-2 mb-0 text-[13px] text-[#9d97cf]">{location}</p> : null}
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
        <div className={`${KOLOM} leading-relaxed [&_a]:text-[#fdba74]`}>
          <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </div>
      </div>
      <div className="relative mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-white/10 py-5 text-[13px] text-[#9d97cf] max-[700px]:w-[calc(100%-32px)]">
        <span>
          © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
        </span>
        <span>{judul}</span>
      </div>
    </footer>
  );
}
