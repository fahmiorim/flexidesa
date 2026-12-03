import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `arunika@1.0.0` — mengikuti mockup portal desa.
 *
 * Siluet pohon di atas pita ungu gelap bertoken dengan pola dekoratif
 * halus: identitas desa dengan lambang dan tagline, kolom Menu Utama,
 * kolom Informasi, dan blok kontak yang memakai alamat/telepon/email
 * tenant. Baris bawah memuat hak cipta, widget paket (jam/statistik bila
 * opsi mengaktifkannya), dan lencana layanan. Ikon sosial tidak dirender
 * karena tidak ada tautan sosial yang terkonfigurasi di data footer.
 * Semua data berasal dari `ThemeFooterProps` yang sama dengan footer
 * bersama.
 */
const MENU_UTAMA = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/berita", label: "Berita" },
  { href: "/agenda", label: "Agenda" },
];

const INFORMASI = [
  { href: "/statistik", label: "Data Desa" },
  { href: "/transparansi/apbdes", label: "APBDes" },
  { href: "/agenda", label: "Jadwal Kegiatan" },
  { href: "/pengaduan/baru", label: "Pengaduan" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function FooterArunika({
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
    <footer data-tema="arunika" data-native="arunika">
      <Image
        src="/themes/arunika/siluet-pohon.svg"
        alt=""
        aria-hidden="true"
        width={1440}
        height={120}
        unoptimized
        className="block h-auto w-full"
      />
      <div className="relative overflow-hidden bg-[color-mix(in_srgb,var(--public-secondary)_78%,black)] text-white">
        <span
          className="pointer-events-none absolute inset-0 bg-[url(/themes/arunika/pola-dekoratif.svg)] bg-repeat opacity-[0.05]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.4fr_0.7fr_0.8fr_1.1fr] gap-8 pt-10 pb-8 max-[980px]:grid-cols-2 max-[620px]:grid-cols-1">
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
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-white/25 bg-white/10 text-[22px] text-(--public-accent)"
                  aria-hidden="true"
                >
                  ❖
                </span>
              )}
              <span className="grid leading-[1.2]">
                <strong className="text-[11px] font-medium text-white/70">Pemerintah Desa</strong>
                <b className="text-[17px] font-extrabold">{villageName ?? "Desa"}</b>
                <small className="mt-0.5 text-[11px] text-white/70">{location}</small>
              </span>
            </div>
            <p className="mt-4 mb-0 max-w-[300px] text-[13px] leading-[1.7] text-white/75">
              {tagline}
            </p>
            <p className="mt-3 mb-0 text-[11px] font-bold tracking-[0.08em] text-white/50 uppercase">
              {judul}
            </p>
          </div>

          <nav
            className="flex flex-col items-start gap-2.5 text-[13px] text-white/75 [&_strong]:mb-1 [&_strong]:text-[12px] [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:text-white [&_strong]:uppercase [&_a]:hover:text-white [&_a]:hover:underline"
            aria-label="Menu utama"
          >
            <strong>Menu Utama</strong>
            {MENU_UTAMA.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav
            className="flex flex-col items-start gap-2.5 text-[13px] text-white/75 [&_strong]:mb-1 [&_strong]:text-[12px] [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:text-white [&_strong]:uppercase [&_a]:hover:text-white [&_a]:hover:underline"
            aria-label="Informasi desa"
          >
            <strong>Informasi</strong>
            {INFORMASI.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-2.5 text-[13px] leading-[1.6] text-white/75 [&_strong]:mb-1 [&_strong]:text-[12px] [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:text-white [&_strong]:uppercase [&_a]:text-white [&_a]:hover:underline">
            <strong>Kontak Desa</strong>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </div>
        </div>

        <div className="relative mx-auto flex w-[min(1180px,calc(100%-40px))] flex-wrap items-center justify-between gap-2.5 border-t border-white/15 py-4 text-[12px] text-white/60 max-[620px]:flex-col max-[620px]:items-start">
          <span>
            © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"}. All rights reserved.
          </span>
          {widget ?? null}
          <span className="font-semibold text-white/75">Transparan · Informatif · Melayani</span>
        </div>
      </div>
    </footer>
  );
}
