import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Bahan bersama halaman native `terang@1.0.0` (Profil, Berita, Statistik,
 * Galeri). Bahasa visualnya sama dengan beranda: kontras tinggi, huruf besar,
 * garis hitam tebal, tautan selalu bergaris bawah, tombol besar, dan kepala
 * halaman hitam polos tanpa teks di atas foto.
 */

export const SERIF = "font-['Atkinson_Hyperlegible',Verdana,Tahoma,Arial,sans-serif]";
export const KARTU = "rounded-[6px] border-2 border-[#0a0a0a] bg-(--public-surface,#ffffff)";
export const EYEBROW = "m-0 text-[16px] font-bold text-[#0033a0]";
export const JUDUL_SEKSI = `m-0 mt-1 ${SERIF} text-[clamp(28px,3vw,38px)] font-bold leading-[1.15] text-(--public-text,#0a0a0a)`;
export const TAUTAN =
  "inline-flex items-center gap-1 text-[18px] font-bold text-(--public-primary,#0033a0) underline decoration-2 underline-offset-4 hover:decoration-4";
export const REDUP = "text-[#262626]";
export const PIL =
  "inline-flex min-h-12 items-center gap-2 rounded-md border-2 px-5 text-[18px] font-bold no-underline transition-colors";
export const PIL_AKTIF = "border-[#0a0a0a] bg-[#0a0a0a] text-white [--public-accent:#ffd400]";
export const PIL_PASIF =
  "border-[#0a0a0a] bg-(--public-surface,#ffffff) text-(--public-text,#0a0a0a) hover:bg-[#ffd400]";
export const TOMBOL_UTAMA =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-md border-2 border-[#0a0a0a] bg-[#ffd400] px-6 text-[18px] font-bold text-[#0a0a0a] no-underline transition-colors hover:bg-[#ffe14d]";
export const INPUT =
  "min-h-14 w-full rounded-md border-2 border-[#0a0a0a] bg-(--public-surface,#ffffff) px-5 text-[18px] text-(--public-text,#0a0a0a) placeholder:text-[#404040]";

export const FOTO_DESA = "/themes/terang/pemandangan-desa.webp";

export function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}

export function Ikon({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const IKON = {
  cari: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",
  lokasi:
    "M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 8v.01M12 12a2 2 0 100-4 2 2 0 000 4z",
  jam: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",
  mata: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
  foto: "M4 6h16v13H4zM4 15l4-4 4 4 3-3 5 5M15.5 9.5v.01",
  album: "M5 7h14v12H5zM8 4h8M7 10l3 3 2-2 5 5",
  video: "M4 6h12v12H4zM16 10l4-2v8l-4-2",
  peta: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
  panah: "M5 12h14M13 6l6 6-6 6",
};

/**
 * Kepala halaman Terang: panel hitam polos dengan teks putih dan kuning.
 * Tidak ada teks di atas foto agar kontras selalu terjamin; `gambarUrl`
 * sengaja diabaikan.
 */
export function SpandukHalaman({
  jejak,
  eyebrow,
  judul,
  aksen,
  deskripsi,
  aksi,
}: {
  gambarUrl: string | null;
  jejak: { href?: string; label: string }[];
  eyebrow: string;
  judul: string;
  aksen?: string | null;
  deskripsi?: ReactNode;
  aksi?: ReactNode;
}) {
  return (
    <section className="rounded-[8px] bg-[#0a0a0a] p-8 text-[#ffffff] max-[700px]:rounded-[6px] max-[700px]:p-6 print:rounded-none print:bg-white print:text-black [--public-accent:#ffd400]">
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[17px] text-[#ffffff]">
          {jejak.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">›</span> : null}
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-inherit underline decoration-2 underline-offset-4"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-bold text-[#ffd400]">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="mt-6 mb-0 text-[17px] font-bold text-[#ffd400]">{eyebrow}</p>
      <h1
        className={`mt-2 mb-0 ${SERIF} text-[clamp(34px,4.6vw,54px)] font-bold leading-[1.1] text-[#ffffff]`}
      >
        {judul}
        {aksen ? (
          <>
            {" "}
            <span className="text-[#ffd400]">{aksen}</span>
          </>
        ) : null}
      </h1>
      {deskripsi ? (
        <p className="mt-3 mb-0 max-w-[680px] text-[19px] leading-relaxed text-[#ffffff]">
          {deskripsi}
        </p>
      ) : null}
      {aksi ? <div className="mt-5 flex flex-wrap gap-3">{aksi}</div> : null}
    </section>
  );
}

export function KepalaSeksi({
  id,
  eyebrow,
  judul,
  aksi,
}: {
  id?: string;
  eyebrow: string;
  judul: string;
  aksi?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className={EYEBROW}>{eyebrow}</p>
        <h2 id={id} className={JUDUL_SEKSI}>
          {judul}
        </h2>
        <span aria-hidden="true" className="mt-3 block h-1.5 w-16 bg-[#0a0a0a]" />
      </div>
      {aksi}
    </div>
  );
}

export function Kosong({ judul, children }: { judul: string; children?: ReactNode }) {
  return (
    <div className={`${KARTU} flex flex-col items-center gap-2 px-6 py-10 text-center shadow-none`}>
      <span
        aria-hidden="true"
        className="grid size-12 place-items-center rounded-md border-2 border-[#0a0a0a] bg-[#ffd400] text-[#0a0a0a]"
      >
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="m-0 font-bold text-(--public-text,#0a0a0a)">{judul}</p>
      {children ? <div className={`m-0 max-w-md text-[17px] ${REDUP}`}>{children}</div> : null}
    </div>
  );
}
