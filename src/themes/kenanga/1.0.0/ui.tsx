import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Bahan bersama halaman native `kenanga@1.0.0` (Profil, Berita, Statistik,
 * Galeri). Bahasa visualnya sama dengan beranda: kanvas krem merah muda, kartu
 * putih membulat, plum sebagai warna utama, persik sebagai aksen, dan judul
 * serif.
 */

export const SERIF = "font-['Georgia','Times_New_Roman',serif]";
export const KARTU = "rounded-[18px] border border-[#efe2e4] bg-(--public-surface,#ffffff)";
export const EYEBROW = "m-0 text-[13px] font-semibold text-[#7e3a6d]";
export const JUDUL_SEKSI = `m-0 mt-1 ${SERIF} text-[clamp(24px,2.6vw,30px)] font-semibold leading-[1.2] tracking-[-0.02em] text-(--public-text,#2b1a24)`;
export const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-semibold text-(--public-primary,#7e3a6d) no-underline hover:underline";
export const REDUP = "text-[#5d4a51]";
export const PIL =
  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold no-underline transition-colors";
export const PIL_AKTIF = "border-[#7e3a6d] bg-[#7e3a6d] text-white [--public-accent:#ffffff]";
export const PIL_PASIF =
  "border-[#efe2e4] bg-(--public-surface,#ffffff) text-(--public-text,#2b1a24) hover:border-[#7e3a6d] hover:text-[#7e3a6d]";
export const TOMBOL_UTAMA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#7e3a6d] px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#652c57] [--public-accent:#ffffff]";
export const INPUT =
  "min-h-11 w-full rounded-full border border-[#7f6a71] bg-(--public-surface,#ffffff) px-5 text-sm text-(--public-text,#2b1a24) placeholder:text-[#7f6a71]";

export const FOTO_DESA = "/themes/kenanga/sampul.svg";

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
 * Kepala halaman Kenanga: tanpa foto latar (ringan), hanya jejak, label, judul
 * besar, dan deskripsi di atas garis tipis. `gambarUrl` sengaja diabaikan.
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
    <section className="border-b border-[#efe2e4] pt-4 pb-8 text-(--public-text,#2b1a24) max-[700px]:pb-6">
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[13px] text-[#5d4a51]">
          {jejak.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href ? (
                <Link href={item.href} className="text-inherit no-underline hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-(--public-text,#2b1a24)">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="mt-8 mb-0 inline-flex items-center gap-2 rounded-full bg-[#f9eef2] px-3 py-1 text-[13px] font-semibold text-[#7e3a6d] max-[700px]:mt-6">
        {eyebrow}
      </p>
      <h1
        className={`mt-3 mb-0 ${SERIF} text-[clamp(30px,4.2vw,48px)] font-normal leading-[1.1] tracking-[-0.03em] text-(--public-text,#2b1a24)`}
      >
        {judul}
        {aksen ? (
          <>
            {" "}
            <span className="text-[#7e3a6d]">{aksen}</span>
          </>
        ) : null}
      </h1>
      {deskripsi ? (
        <p className="mt-3 mb-0 max-w-[640px] text-[16px] leading-relaxed text-[#5d4a51]">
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
        className="grid size-12 place-items-center rounded-full bg-[#f9eef2] text-[#7e3a6d]"
      >
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="m-0 font-bold text-(--public-text,#2b1a24)">{judul}</p>
      {children ? <div className={`m-0 max-w-md text-sm ${REDUP}`}>{children}</div> : null}
    </div>
  );
}
