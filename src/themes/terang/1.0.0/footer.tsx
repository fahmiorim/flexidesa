import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `terang@1.0.0`: panel hitam berkontras tinggi dengan judul kolom kuning, huruf besar, dan tautan bergaris bawah, identitas desa, dua kolom menu, dan kontak tenant. Tidak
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
  "flex flex-col items-start gap-2.5 text-[17px] text-[#ffffff] [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 ";
const JUDUL_KOLOM = "mb-1 text-[15px] font-bold tracking-[0.06em] text-[#ffd400] uppercase";

export function FooterTerang({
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
      data-tema="terang"
      data-native="terang"
      className="px-3 pb-3 sm:px-4 [--public-accent:#ffd400]"
    >
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[8px] bg-[#0a0a0a] text-[#ffffff] sm:rounded-[12px] [--public-accent:#ffd400]">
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
                  className="grid size-[52px] place-items-center rounded-[6px] bg-[#ffd400] font-['Atkinson_Hyperlegible',Verdana,Tahoma,Arial,sans-serif] text-xl font-bold text-[#0a0a0a]"
                  aria-hidden="true"
                >
                  {(villageName ?? "D").slice(0, 1)}
                </span>
              )}
              <span className="grid leading-tight">
                <small className="text-[15px] text-[#ffffff]">Pemerintah Desa</small>
                <strong className="font-['Atkinson_Hyperlegible',Verdana,Tahoma,Arial,sans-serif] text-xl">
                  {villageName ?? "Desa"}
                </strong>
              </span>
            </div>
            <p className="mt-4 mb-0 max-w-[340px] text-[17px] leading-relaxed text-[#ffffff]">
              {tagline}
            </p>
            {location ? <p className="mt-2 mb-0 text-[16px] text-[#ffffff]">{location}</p> : null}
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
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-white/15 py-5 text-[16px] text-[#ffffff]">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
