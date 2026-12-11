import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Bahan bersama halaman native `balai@1.0.0` (Profil, Berita, Statistik,
 * Galeri). Bahasa visualnya sama dengan beranda: kanvas abu kebiruan, kartu
 * bersudut tegas, judul sans tebal bergaris emas, dan spanduk navy.
 */

export const SERIF = "font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif]";
export const KARTU =
  "rounded-[8px] border border-[#d5dbe7] bg-(--public-surface,#ffffff) shadow-[0_10px_30px_-22px_rgb(15_30_60/0.45)]";
export const EYEBROW = "m-0 text-[12px] font-bold uppercase tracking-[0.16em] text-[#b42318]";
export const JUDUL_SEKSI = `m-0 mt-1 ${SERIF} text-[clamp(24px,2.6vw,32px)] font-bold leading-[1.15] text-(--public-text,#14213d)`;
export const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-bold text-(--public-primary,#163f7a) no-underline hover:underline";
export const REDUP = "text-[#475467]";
export const PIL =
  "inline-flex min-h-10 items-center gap-2 rounded-md border px-4 text-sm font-bold no-underline transition-colors";
export const PIL_AKTIF = "border-[#163f7a] bg-[#163f7a] text-white";
export const PIL_PASIF =
  "border-[#d5dbe7] bg-(--public-surface,#ffffff) text-(--public-text,#14213d) hover:border-[#163f7a] hover:text-[#163f7a]";
export const TOMBOL_UTAMA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#d4a72c] px-5 text-sm font-bold text-[#14213d] no-underline transition-colors hover:bg-[#e2bb4d]";
export const INPUT =
  "min-h-11 w-full rounded-md border border-[#7b8798] bg-(--public-surface,#ffffff) px-5 text-sm text-(--public-text,#14213d) placeholder:text-[#5d6878]";

export const FOTO_DESA = "/themes/balai/pemandangan-desa.webp";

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

/** Spanduk kepala halaman: foto desa berlapis navy dengan judul tegas. */
export function SpandukHalaman({
  gambarUrl,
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
    <section className="relative isolate overflow-hidden rounded-[10px] bg-[#0b2447] text-[#ffffff] max-[700px]:rounded-[8px] print:rounded-none">
      <Image
        src={gambarUrl ?? FOTO_DESA}
        alt=""
        fill
        unoptimized
        priority
        sizes="100vw"
        className="-z-20 object-cover print:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(11_36_71/0.94)_0%,rgb(11_36_71/0.78)_48%,rgb(11_36_71/0.35)_100%)]"
      />
      <div className="flex min-h-[230px] flex-col justify-end gap-3 p-8 max-[700px]:min-h-[200px] max-[700px]:p-6">
        <nav aria-label="Breadcrumb" className="mb-auto">
          <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[13px] text-[#dce4f2]">
            {jejak.map((item, i) => (
              <li key={`${item.label}-${i}`} className="flex items-center gap-2">
                {i > 0 ? <span aria-hidden="true">/</span> : null}
                {item.href ? (
                  <Link href={item.href} className="text-inherit no-underline hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-bold text-white">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="m-0 text-[12px] font-bold uppercase tracking-[0.16em] text-[#d4a72c]">
          {eyebrow}
        </p>
        <h1
          className={`m-0 ${SERIF} text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] text-[#ffffff]`}
        >
          {judul}
          {aksen ? (
            <>
              {" "}
              <em className="font-semibold text-[#d4a72c]">{aksen}</em>
            </>
          ) : null}
        </h1>
        {deskripsi ? (
          <p className="m-0 max-w-[620px] text-[15px] leading-relaxed text-[#dce4f2]">
            {deskripsi}
          </p>
        ) : null}
        {aksi ? <div className="mt-1 flex flex-wrap gap-3">{aksi}</div> : null}
      </div>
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
        <span aria-hidden="true" className="mt-3 block h-1 w-14 bg-[#d4a72c]" />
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
        className="grid size-12 place-items-center rounded-md bg-[#e7edf8] text-[#163f7a]"
      >
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="m-0 font-bold text-(--public-text,#14213d)">{judul}</p>
      {children ? <div className={`m-0 max-w-md text-sm ${REDUP}`}>{children}</div> : null}
    </div>
  );
}
