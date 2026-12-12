import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Bahan bersama halaman native `gotong@1.0.0` (Profil, Berita, Statistik,
 * Galeri). Bahasa visualnya sama dengan beranda:
 * kanvas krem kekuningan, garis hitam tebal dengan bayangan tegas, biru
 * kobalt sebagai warna utama, kuning dan merah muda sebagai aksen.
 */

export const SERIF = "font-['Manrope','Segoe_UI',Arial,sans-serif]";
export const KARTU =
  "rounded-[8px] border-2 border-[#111111] bg-(--public-surface,#ffffff) shadow-[4px_4px_0_#111111]";
export const EYEBROW = "m-0 text-[13px] font-semibold text-[#2b4acb]";
export const JUDUL_SEKSI = `m-0 mt-1 ${SERIF} text-[clamp(24px,2.6vw,30px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-(--public-text,#111111)`;
export const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-semibold text-(--public-primary,#2b4acb) no-underline hover:underline";
export const REDUP = "text-[#333333]";
export const PIL =
  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold no-underline transition-colors";
export const PIL_AKTIF = "border-[#2b4acb] bg-[#2b4acb] text-white [--public-accent:#ffffff]";
export const PIL_PASIF =
  "border-[#111111] bg-(--public-surface,#ffffff) text-(--public-text,#111111) hover:border-[#2b4acb] hover:text-[#2b4acb]";
export const TOMBOL_UTAMA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-[#2b4acb] px-5 shadow-[3px_3px_0_#111111] text-sm font-semibold text-white no-underline transition-colors hover:bg-[#1f37a3] [--public-accent:#ffffff]";
export const INPUT =
  "min-h-11 w-full rounded-full border border-[#4a4a4a] bg-(--public-surface,#ffffff) px-5 text-sm text-(--public-text,#111111) placeholder:text-[#4a4a4a]";

export const FOTO_DESA = "/themes/gotong/sampul.svg";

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
 * Kepala halaman Gotong: tanpa foto latar (ringan), hanya jejak, label, judul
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
    <section className="border-b border-[#111111] pt-4 pb-8 text-(--public-text,#111111) max-[700px]:pb-6">
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[13px] text-[#333333]">
          {jejak.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href ? (
                <Link href={item.href} className="text-inherit no-underline hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-(--public-text,#111111)">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="mt-8 mb-0 inline-flex items-center gap-2 rounded-full bg-[#fff3c4] px-3 py-1 text-[13px] font-semibold text-[#2b4acb] max-[700px]:mt-6">
        {eyebrow}
      </p>
      <h1
        className={`mt-3 mb-0 ${SERIF} text-[clamp(30px,4.2vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em] text-(--public-text,#111111)`}
      >
        {judul}
        {aksen ? (
          <>
            {" "}
            <span className="text-[#2b4acb]">{aksen}</span>
          </>
        ) : null}
      </h1>
      {deskripsi ? (
        <p className="mt-3 mb-0 max-w-[640px] text-[16px] leading-relaxed text-[#333333]">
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
        className="grid size-12 place-items-center rounded-full bg-[#fff3c4] text-[#2b4acb]"
      >
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="m-0 font-bold text-(--public-text,#111111)">{judul}</p>
      {children ? <div className={`m-0 max-w-md text-sm ${REDUP}`}>{children}</div> : null}
    </div>
  );
}
