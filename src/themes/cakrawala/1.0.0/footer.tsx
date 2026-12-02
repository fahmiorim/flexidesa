import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `cakrawala@1.0.0`.
 *
 * Berbeda dari footer bersama (lima kolom kartu) dan footer Samudra (pita
 * gelap): kolofon terang bergaya halaman belakang terbitan — wordmark serif
 * besar, tiga kolom beralas garis rambut, kontak berlabel, lalu baris hak
 * cipta dengan widget jam/statistik paket. Semua data berasal dari
 * `ThemeFooterProps` yang sama dengan footer bersama.
 */
const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/layanan", label: "Layanan" },
  { href: "/kontak", label: "Kontak" },
];

const INFORMASI = [
  { href: "/informasi", label: "Informasi Desa" },
  { href: "/berita", label: "Berita" },
  { href: "/pengumuman", label: "Pengumuman" },
  { href: "/agenda", label: "Agenda Kegiatan" },
  { href: "/galeri", label: "Galeri" },
  { href: "/transparansi/apbdes", label: "APBDes" },
];

export function FooterCakrawala({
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
    <footer
      className="mt-12 rounded-t-[28px] bg-(--public-secondary) px-[clamp(1.2rem,4vw,3rem)] pt-0 pb-[1.4rem] text-[#f4fbf7]"
      data-tema="cakrawala"
      data-native="cakrawala"
    >
      <div className="mx-auto flex w-[min(1240px,100%)] flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b border-white/10 px-0 pt-[2.4rem] pb-[1.8rem]">
        <div className="flex items-center gap-[0.9rem]">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt=""
              width={46}
              height={46}
              unoptimized
              className="rounded-[14px] bg-white/[0.08] object-contain"
            />
          ) : null}
          <div>
            <strong className="block text-[1.7rem] font-[850] leading-none tracking-[-0.03em]">
              {villageName ?? "Pemerintah Desa"}
            </strong>
            <small className="mt-[0.35rem] block text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[rgb(232_237_244/0.6)]">
              {judul}
            </small>
          </div>
        </div>
        <p className="m-0 max-w-[30rem] text-[1.02rem] leading-[1.6] text-[rgb(232_237_244/0.68)]">
          {tagline}
        </p>
      </div>

      <div className="mx-auto grid w-[min(1240px,100%)] grid-cols-[repeat(3,minmax(0,1fr))] gap-8 py-[1.8rem] max-[620px]:grid-cols-1 max-[620px]:gap-6">
        <nav className="grid content-start gap-[0.15rem]" aria-label="Menu situs">
          <strong className="mb-[0.8rem] mt-[0.35rem] text-[0.72rem] leading-[1.12] tracking-[0.16em] text-[#efc65f] uppercase">
            Menu
          </strong>
          {MENU.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-baseline gap-[0.6rem] py-[0.4rem] text-[0.9rem] font-semibold text-[rgb(232_237_244/0.72)] hover:text-white"
            >
              <b aria-hidden="true" className="text-[0.68rem] text-[rgb(239_198_95/0.85)]">
                {String(index + 1).padStart(2, "0")}
              </b>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className="grid content-start gap-[0.15rem]" aria-label="Informasi desa">
          <strong className="mb-[0.8rem] mt-[0.35rem] text-[0.72rem] leading-[1.12] tracking-[0.16em] text-[#efc65f] uppercase">
            Informasi
          </strong>
          {INFORMASI.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-baseline gap-[0.6rem] py-[0.4rem] text-[0.9rem] font-semibold text-[rgb(232_237_244/0.72)] hover:text-white"
            >
              <b aria-hidden="true" className="text-[0.68rem] text-[rgb(239_198_95/0.85)]">
                {String(index + 1).padStart(2, "0")}
              </b>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="grid content-start gap-[0.15rem]">
          <strong className="mb-[0.8rem] mt-[0.35rem] text-[0.72rem] leading-[1.12] tracking-[0.16em] text-[#efc65f] uppercase">
            Kontak
          </strong>
          <p className="mb-[0.8rem] text-[0.9rem] leading-[1.6] text-[rgb(232_237_244/0.72)]">
            <span className="mb-[0.2rem] block text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[rgb(232_237_244/0.5)]">
              Alamat
            </span>
            {alamat || location || "Alamat kantor belum tersedia"}
          </p>
          {telepon ? (
            <p className="mb-[0.8rem] text-[0.9rem] leading-[1.6] text-[rgb(232_237_244/0.72)]">
              <span className="mb-[0.2rem] block text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[rgb(232_237_244/0.5)]">
                Telepon
              </span>
              <a href={`tel:${telepon}`} className="inline p-0 font-[750] text-white">
                {telepon}
              </a>
            </p>
          ) : null}
          {email ? (
            <p className="mb-[0.8rem] text-[0.9rem] leading-[1.6] text-[rgb(232_237_244/0.72)]">
              <span className="mb-[0.2rem] block text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[rgb(232_237_244/0.5)]">
                Email
              </span>
              <a href={`mailto:${email}`} className="inline p-0 font-[750] text-white">
                {email}
              </a>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mx-auto flex w-[min(1240px,100%)] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-[1.2rem] text-[0.78rem] text-[rgb(232_237_244/0.55)]">
        <span>
          © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"} · Seluruh hak cipta
          dilindungi
        </span>
        <span className="text-white">{widget ?? null}</span>
        <span>Terbit berkala · Terbuka untuk warga</span>
      </div>
    </footer>
  );
}
