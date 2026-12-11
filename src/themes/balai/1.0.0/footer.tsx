import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `balai@1.0.0`: pita navy resmi bergaris emas, identitas desa, dua kolom menu, dan kontak tenant. Tidak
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

const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] text-[#ffffff]/80 [&_a]:no-underline [&_a]:hover:text-[#d4a72c]";
const JUDUL_KOLOM = "mb-1 text-[12px] font-bold tracking-[0.16em] text-[#d4a72c] uppercase";

export function FooterBalai({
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
    <footer data-tema="balai" data-native="balai" className="px-3 pb-3 sm:px-4">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[10px] bg-[#0b2447] text-[#ffffff] sm:rounded-[12px]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] gap-10 pt-14 pb-10 max-[980px]:grid-cols-2 max-[620px]:grid-cols-1">
          <div>
            <div className="flex items-center gap-3">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt=""
                  width={52}
                  height={52}
                  unoptimized
                  className="object-contain"
                />
              ) : (
                <span
                  className="grid size-[52px] place-items-center rounded-[6px] bg-[#d4a72c] font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif] text-xl font-bold text-[#0b2447]"
                  aria-hidden="true"
                >
                  {(villageName ?? "D").slice(0, 1)}
                </span>
              )}
              <span className="grid leading-tight">
                <small className="text-[12px] text-[#ffffff]/70">Pemerintah Desa</small>
                <strong className="font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif] text-xl">
                  {villageName ?? "Desa"}
                </strong>
              </span>
            </div>
            <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-[#ffffff]/80">
              {tagline}
            </p>
            {location ? (
              <p className="mt-2 mb-0 text-[13px] text-[#ffffff]/65">{location}</p>
            ) : null}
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
          <div className={`${KOLOM} leading-relaxed [&_a]:text-[#ffffff]`}>
            <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </div>
        </div>
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-white/15 py-5 text-[13px] text-[#ffffff]/65">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
