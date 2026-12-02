import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `songket@1.0.0`.
 *
 * Pita zamrud pekat berpola songket tipis: wordmark desa dengan lambang,
 * tagline, kolom navigasi, kolom informasi, dan blok kontak yang memakai
 * alamat/telepon/email tenant. Baris bawah memuat hak cipta, widget paket
 * (jam/statistik), dan lencana layanan. Semua data berasal dari
 * `ThemeFooterProps` yang sama dengan footer bersama.
 */
const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/potensi", label: "Potensi Desa" },
  { href: "/galeri", label: "Galeri" },
];

const INFORMASI = [
  { href: "/berita", label: "Berita Desa" },
  { href: "/pengumuman", label: "Pengumuman" },
  { href: "/agenda", label: "Agenda Kegiatan" },
  { href: "/transparansi/apbdes", label: "Transparansi APBDes" },
  { href: "/statistik", label: "Statistik Desa" },
];

const LAYANAN = [
  { href: "/layanan/surat", label: "Pengajuan Surat" },
  { href: "/layanan", label: "Indeks Layanan" },
  { href: "/pengaduan/baru", label: "Pengaduan Warga" },
  { href: "/pengaduan/lacak", label: "Lacak Permohonan" },
  { href: "/kontak", label: "Kontak Desa" },
];

export function FooterSongket({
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
      className="relative overflow-hidden mt-0 pt-13 px-6 pb-6.5 bg-(--sk-panel-pekat) text-[#e6efe9] max-[620px]:pt-9 max-[620px]:px-4 max-[620px]:pb-5"
      data-tema="songket"
      data-native="songket"
    >
      <span className="absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="relative w-[min(1180px,100%)] mx-auto flex flex-wrap items-start justify-between gap-5 pb-6.5 border-b border-b-[rgba(255,255,255,0.12)] max-[620px]:flex-col">
        <div className="flex items-center gap-3.5 [&_small]:block [&_small]:text-(--sk-emas) [&_small]:text-[10px] [&_small]:font-extrabold [&_small]:tracking-[0.14em] [&_small]:uppercase [&_strong]:block [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-[19px] [&_strong]:font-extrabold [&_strong]:leading-tight [&_p]:text-[rgba(214,232,222,0.72)] [&_p]:text-xs">
          <span className="inline-flex items-center justify-center w-13 h-13 border border-[color-mix(in_srgb,var(--sk-emas)_45%,transparent)] rounded-[16px] bg-(--sk-panel-pekat) text-[#fbd48d] text-xl">
            {logoUrl ? (
              <Image src={logoUrl} alt="" width={44} height={44} unoptimized />
            ) : (
              <i aria-hidden="true">❖</i>
            )}
          </span>
          <div>
            <small>Pemerintah desa</small>
            <strong>{villageName ?? "Desa"}</strong>
            <p>{judul}</p>
          </div>
        </div>
        <p className="max-w-[42ch] text-[rgba(214,232,222,0.8)] text-[13px] leading-[1.7]">
          {tagline}
        </p>
      </div>

      <div className="relative w-[min(1180px,100%)] mx-auto grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.15fr)] gap-6 py-7 px-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
        <nav
          className="flex flex-col gap-[9px] [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-xs [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:uppercase [&_a]:text-[rgba(219,234,225,0.78)] [&_a]:text-[13px] [&_a:hover]:text-[#fbd48d]"
          aria-label="Menu situs"
        >
          <strong>Menu</strong>
          {MENU.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav
          className="flex flex-col gap-[9px] [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-xs [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:uppercase [&_a]:text-[rgba(219,234,225,0.78)] [&_a]:text-[13px] [&_a:hover]:text-[#fbd48d]"
          aria-label="Informasi desa"
        >
          <strong>Informasi</strong>
          {INFORMASI.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav
          className="flex flex-col gap-[9px] [&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-xs [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:uppercase [&_a]:text-[rgba(219,234,225,0.78)] [&_a]:text-[13px] [&_a:hover]:text-[#fbd48d]"
          aria-label="Layanan warga"
        >
          <strong>Layanan</strong>
          {LAYANAN.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="[&_strong]:text-[#ffffff] [&_strong]:font-(--sk-kepala) [&_strong]:text-xs [&_strong]:font-extrabold [&_strong]:tracking-[0.1em] [&_strong]:uppercase flex flex-col gap-2.5 [&_p]:flex [&_p]:items-start [&_p]:gap-2 [&_p]:text-[rgba(219,234,225,0.8)] [&_p]:text-[13px] [&_p]:leading-[1.6] [&_p_span]:text-(--sk-emas) [&_a]:text-[#fbd48d]">
          <strong>Kontak</strong>
          <p>
            <span aria-hidden="true">⌖</span>
            {alamat || location || "Alamat kantor desa belum tersedia"}
          </p>
          {telepon ? (
            <p>
              <span aria-hidden="true">✆</span>
              <a href={`tel:${telepon}`}>{telepon}</a>
            </p>
          ) : null}
          {email ? (
            <p>
              <span aria-hidden="true">✉</span>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          ) : null}
        </div>
      </div>

      <div className="relative w-[min(1180px,100%)] mx-auto flex flex-wrap items-center justify-between gap-2.5 pt-4.5 border-t border-t-[rgba(255,255,255,0.12)] text-[rgba(207,226,216,0.7)] text-xs max-[620px]:flex-col max-[620px]:items-start">
        <span>
          © {new Date().getFullYear()} {villageName ?? "Pemerintah Desa"} · Seluruh hak cipta
          dilindungi
        </span>
        <span className="text-[#fbd48d]">{widget ?? null}</span>
        <span className="py-1 px-2.5 border border-[rgba(255,255,255,0.16)] rounded-[8px] bg-[rgba(255,255,255,0.06)] text-[#a7f3d0] text-[11px] font-semibold">
          Transparan · Informatif · Melayani
        </span>
      </div>
    </footer>
  );
}
