import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer native `senja@1.0.0`.
 *
 * Panel senja pekat bergradasi dengan garis cakrawala amber: merek desa
 * (logo, judul, tagline), navigasi utama, tautan informasi, kontak kantor,
 * dan widget jam. Dipakai `FooterTemaPublik` ketika tenant memakai tema ini.
 */
const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/berita", label: "Berita" },
  { href: "/statistik", label: "Statistik" },
  { href: "/galeri", label: "Galeri" },
  { href: "/layanan/surat", label: "Layanan Surat" },
];

const INFORMASI = [
  { href: "/pengaduan/baru", label: "Lapor & Aspirasi" },
  { href: "/pengaduan/lacak", label: "Lacak Permohonan" },
  { href: "/dokumen", label: "Dokumen Publik" },
  { href: "/transparansi/apbdes", label: "Transparansi APBDes" },
  { href: "/agenda", label: "Agenda Kegiatan" },
];

export function FooterSenja({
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
  const tahun = new Date().getFullYear();
  return (
    <footer
      className="relative mt-14 overflow-hidden bg-[linear-gradient(180deg,var(--sj-gelap),var(--sj-panel-pekat))] text-[#ffedd5]"
      data-native="senja"
      aria-label="Footer situs desa"
    >
      <span
        className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--sj-amber),var(--sj-senja),#fde68a)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-8 px-6 pt-12 pb-8 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
        <div className="flex flex-col items-start gap-3">
          {logoUrl ? (
            <span className="relative grid size-14 place-items-center overflow-hidden rounded-2xl border border-[rgba(251,191,36,0.6)] bg-[rgba(255,255,255,0.08)]">
              <Image
                src={logoUrl}
                alt={villageName ?? "Logo desa"}
                fill
                unoptimized
                sizes="56px"
                className="object-cover"
              />
            </span>
          ) : (
            <span
              className="relative grid size-14 place-items-center overflow-hidden rounded-2xl border border-[rgba(251,191,36,0.6)] bg-[rgba(255,255,255,0.08)]"
              aria-hidden="true"
            >
              <b className="font-(--sj-kepala) text-[26px] text-[#fde68a]">
                {(villageName ?? "D").trim().charAt(0)}
              </b>
            </span>
          )}
          <div>
            <strong className="block font-(--sj-kepala) text-[20px] text-[#fff7ed]">{judul}</strong>
            {location ? (
              <span className="mt-0.5 block text-[13px] text-[rgba(255,237,213,0.75)]">
                {location}
              </span>
            ) : null}
          </div>
          <p className="m-0 text-[14px] leading-[1.65] text-[rgba(255,237,213,0.85)]">{tagline}</p>
          {widget ? (
            <span className="mt-1 [&>span]:border-[rgba(255,255,255,0.25)] [&>span]:bg-[rgba(255,255,255,0.1)] [&>span]:text-[#fff7ed] [&>span>small]:text-[rgba(255,237,213,0.75)]">
              {widget}
            </span>
          ) : null}
        </div>

        <nav className="flex flex-col" aria-label="Menu utama">
          <strong className="mb-[14px] block text-[12px] font-bold uppercase tracking-[0.12em] text-[#fde68a]">
            Menu
          </strong>
          <ul className="m-0 flex list-none flex-col gap-[9px] p-0">
            {MENU.map((item) => (
              <li key={item.href}>
                <Link
                  className="text-[14px] text-[rgba(255,237,213,0.9)] no-underline hover:text-[#fff7ed] hover:underline"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="flex flex-col" aria-label="Informasi layanan">
          <strong className="mb-[14px] block text-[12px] font-bold uppercase tracking-[0.12em] text-[#fde68a]">
            Informasi
          </strong>
          <ul className="m-0 flex list-none flex-col gap-[9px] p-0">
            {INFORMASI.map((item) => (
              <li key={item.href}>
                <Link
                  className="text-[14px] text-[rgba(255,237,213,0.9)] no-underline hover:text-[#fff7ed] hover:underline"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col">
          <strong className="mb-[14px] block text-[12px] font-bold uppercase tracking-[0.12em] text-[#fde68a]">
            Kontak Kantor
          </strong>
          <ul className="m-0 flex list-none flex-col gap-[9px] p-0 text-[14px] leading-[1.6] text-[rgba(255,237,213,0.9)]">
            {alamat ? <li>{alamat}</li> : null}
            {telepon ? (
              <li>
                <a
                  className="text-[#fde68a] no-underline hover:underline"
                  href={`tel:${telepon.replace(/[^0-9+]/g, "")}`}
                >
                  {telepon}
                </a>
              </li>
            ) : null}
            {email ? (
              <li>
                <a className="text-[#fde68a] no-underline hover:underline" href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
            ) : null}
            {!alamat && !telepon && !email ? (
              <li>Kantor desa — jam layanan 08.00–15.00 WIB</li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 border-t border-t-[rgba(255,255,255,0.16)] px-6 pt-[18px] pb-6 text-[13px] text-[rgba(255,237,213,0.75)]">
        <span>
          © {tahun} {villageName ?? "Pemerintah Desa"}. Hak cipta dilindungi undang-undang.
        </span>
        <span className="font-semibold text-[#fde68a]">Senja · Tema resmi FlexiDesa</span>
      </div>
    </footer>
  );
}
