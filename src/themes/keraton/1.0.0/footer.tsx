import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `keraton@1.0.0`: hitam sogan dengan pita ornamen emas di tepi atas,
 * identitas desa bertipografi serif, dua kolom menu, dan kontak tenant. Tidak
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

const SERIF = "font-['Playfair_Display',Georgia,'Times_New_Roman',serif]";
const KOLOM =
  "flex flex-col items-start gap-2.5 text-[14px] text-[#e6d6b4] [&_a]:text-inherit [&_a]:no-underline [&_a]:hover:text-[#e3c158]";
const JUDUL_KOLOM = `mb-1 ${SERIF} text-[16px] font-bold text-[#e3c158]`;

export function FooterKeraton({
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
    <footer data-tema="keraton" data-native="keraton" className="mt-16 bg-[#150e09]">
      <div
        aria-hidden="true"
        className="h-4 bg-[#3b2516] bg-[radial-gradient(circle,#e3c158_0_3px,transparent_4px),radial-gradient(circle,rgb(227_193_88/0.5)_0_6px,transparent_7px)] [background-position:0_0,8px_8px] [background-size:16px_16px]"
      />
      <div className="text-white [--public-accent:#e3c158]">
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
                  className={`grid size-12 place-items-center rounded-full border-2 border-[#e3c158] ${SERIF} text-xl font-bold text-[#e3c158]`}
                  aria-hidden="true"
                >
                  {(villageName ?? "D").slice(0, 1)}
                </span>
              )}
              <span className="grid leading-tight">
                <small className="text-[12px] tracking-[0.12em] text-[#e6d6b4] uppercase">
                  Pemerintah Desa
                </small>
                <strong className={`${SERIF} text-xl font-bold`}>{villageName ?? "Desa"}</strong>
              </span>
            </div>
            <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-[#e6d6b4]">
              {tagline}
            </p>
            {location ? <p className="mt-2 mb-0 text-[13px] text-[#bba57c]">{location}</p> : null}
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
          <div className={`${KOLOM} leading-relaxed [&_a]:text-[#e3c158]`}>
            <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </div>
        </div>
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-[#e3c158]/25 py-5 text-[13px] text-[#bba57c] max-[700px]:w-[calc(100%-32px)]">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
