import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `sawah@1.0.0`: hijau tua dengan pita garis pematang kuning gabah di tepi atas,
 * identitas desa, dua kolom menu, dan kontak tenant. Tidak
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

const HURUF_JUDUL = "font-['Manrope',system-ui,sans-serif]";
const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] text-[#dbe5c8] [&_a]:text-inherit [&_a]:no-underline [&_a]:hover:text-[#e8c35a]";
const JUDUL_KOLOM = `mb-1 ${HURUF_JUDUL} text-[16px] font-bold text-[#e8c35a]`;

export function FooterSawah({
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
    <footer data-tema="sawah" data-native="sawah" className="mt-16 bg-[#17351a]">
      <div
        aria-hidden="true"
        className="h-3 bg-[#2f6b2a] bg-[repeating-linear-gradient(90deg,#e8c35a_0_18px,transparent_18px_26px)]"
      />
      <div className="text-white [--public-accent:#e8c35a]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] gap-10 pt-14 pb-10 max-[980px]:grid-cols-2 max-[700px]:w-[calc(100%-32px)] max-[620px]:grid-cols-1">
          <div>
            <div className="flex items-center gap-3">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt=""
                  width={48}
                  height={48}
                  unoptimized
                  className="object-contain"
                />
              ) : (
                <span
                  className={`grid size-12 place-items-center rounded-full border-2 border-[#e8c35a] ${HURUF_JUDUL} text-xl font-bold text-[#e8c35a]`}
                  aria-hidden="true"
                >
                  {(villageName ?? "D").slice(0, 1)}
                </span>
              )}
              <span className="grid leading-tight">
                <small className="text-[12px] tracking-[0.12em] text-[#dbe5c8] uppercase">
                  Pemerintah Desa
                </small>
                <strong className={`${HURUF_JUDUL} text-xl font-bold`}>
                  {villageName ?? "Desa"}
                </strong>
              </span>
            </div>
            <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-[#dbe5c8]">
              {tagline}
            </p>
            {location ? <p className="mt-2 mb-0 text-[13px] text-[#a9b894]">{location}</p> : null}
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
          <div className={`${KOLOM} leading-relaxed [&_a]:text-[#e8c35a]`}>
            <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </div>
        </div>
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-[#e8c35a]/25 py-5 text-[13px] text-[#a9b894] max-[700px]:w-[calc(100%-32px)]">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
