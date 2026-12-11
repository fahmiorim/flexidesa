import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `pesisir@1.0.0`: biru samudra dengan gelombang di tepi atas,
 * identitas desa, dua kolom menu, dan kontak tenant. Tidak memuat tautan
 * kabupaten atau media sosial yang di-hardcode.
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
  "flex flex-col items-start gap-2.5 text-[14px] text-[#cfe3ec] [&_a]:text-inherit [&_a]:no-underline [&_a]:hover:text-[#ffb39e]";
const JUDUL_KOLOM = "mb-1 text-[13px] font-bold tracking-[0.08em] text-white uppercase";

export function FooterPesisir({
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
    <footer data-tema="pesisir" data-native="pesisir" className="relative mt-16 bg-[#0a3d55]">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-[59px] block h-[60px] w-full max-[700px]:-top-[35px] max-[700px]:h-9"
      >
        <path d="M0 40c180-40 360-40 540 0s360 40 540 0 270-30 360-10v50H0z" fill="#0a3d55" />
      </svg>
      <div className="text-white [--public-accent:#ffb39e]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] gap-10 pt-12 pb-10 max-[980px]:grid-cols-2 max-[700px]:w-[calc(100%-32px)] max-[620px]:grid-cols-1">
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
                  className="grid size-12 place-items-center rounded-full bg-[#e2725b] font-['Nunito_Sans','Segoe_UI',Arial,sans-serif] text-xl font-extrabold text-white"
                  aria-hidden="true"
                >
                  {(villageName ?? "D").slice(0, 1)}
                </span>
              )}
              <span className="grid leading-tight">
                <small className="text-[12px] text-[#cfe3ec]">Pemerintah Desa</small>
                <strong className="font-['Nunito_Sans','Segoe_UI',Arial,sans-serif] text-xl font-extrabold">
                  {villageName ?? "Desa"}
                </strong>
              </span>
            </div>
            <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-[#cfe3ec]">
              {tagline}
            </p>
            {location ? <p className="mt-2 mb-0 text-[13px] text-[#9fc3d3]">{location}</p> : null}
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
          <div className={`${KOLOM} leading-relaxed [&_a]:text-[#ffb39e]`}>
            <strong className={JUDUL_KOLOM}>Kantor Desa</strong>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </div>
        </div>
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2 border-t border-white/15 py-5 text-[13px] text-[#9fc3d3] max-[700px]:w-[calc(100%-32px)]">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}
          </span>
          <span>{judul}</span>
        </div>
      </div>
    </footer>
  );
}
