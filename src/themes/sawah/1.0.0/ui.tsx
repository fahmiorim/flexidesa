import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Bahan bersama halaman native `sawah@1.0.0` (Profil, Berita, Statistik,
 * Galeri). Bahasa visualnya sama dengan beranda: kanvas krem tanah, hijau padi sebagai warna utama, kuning gabah sebagai aksen, judul sans membulat, dan garis pematang.
 */

export const HURUF_JUDUL = "font-['Manrope',system-ui,sans-serif]";
export const KARTU = "rounded-[16px] border border-[#dfe3cf] bg-(--public-surface,#ffffff)";
export const EYEBROW = "m-0 text-[13px] font-semibold text-[#2f6b2a]";
export const JUDUL_SEKSI = `m-0 mt-1 ${HURUF_JUDUL} text-[clamp(24px,2.6vw,30px)] font-semibold leading-[1.2] tracking-[-0.02em] text-(--public-text,#1f2a17)`;
export const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-semibold text-(--public-primary,#2f6b2a) no-underline hover:underline";
export const REDUP = "text-[#4b5641]";
export const PIL =
  "inline-flex min-h-10 items-center gap-2 rounded-[10px] border px-4 text-sm font-semibold no-underline transition-colors";
export const PIL_AKTIF = "border-[#2f6b2a] bg-[#2f6b2a] text-white [--public-accent:#ffffff]";
export const PIL_PASIF =
  "border-[#dfe3cf] bg-(--public-surface,#ffffff) text-(--public-text,#1f2a17) hover:border-[#2f6b2a] hover:text-[#2f6b2a]";
export const TOMBOL_UTAMA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#2f6b2a] px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#24561f] [--public-accent:#ffffff]";
export const INPUT =
  "min-h-11 w-full rounded-[10px] border border-[#66705a] bg-(--public-surface,#ffffff) px-5 text-sm text-(--public-text,#1f2a17) placeholder:text-[#66705a]";

export const FOTO_DESA = "/themes/sawah/sampul.svg";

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
 * Kepala halaman Sawah: tanpa foto latar agar cepat dibuka; jejak, label,
 * judul besar, dan deskripsi dengan ornamen khas paket. `gambarUrl` sengaja
 * diabaikan.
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
    <section className="relative isolate border-b-4 border-double border-[#c8961e] pt-4 pb-8 text-(--public-text,#1f2a17) max-[700px]:pb-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 bg-[radial-gradient(circle_at_0_0,rgb(200_150_30/0.16)_0_9px,transparent_10px),radial-gradient(circle_at_100%_100%,rgb(200_150_30/0.16)_0_9px,transparent_10px),radial-gradient(circle,rgb(47_107_42/0.12)_0_2px,transparent_3px)] [background-size:28px_28px] [mask-image:linear-gradient(270deg,#000_0%,transparent_100%)]"
      />
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[13px] text-[#4b5641]">
          {jejak.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href ? (
                <Link href={item.href} className="text-inherit no-underline hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-(--public-text,#1f2a17)">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="mt-8 mb-0 inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.16em] text-[#2f6b2a] uppercase before:size-2 before:rotate-45 before:bg-[#c8961e] before:content-[''] max-[700px]:mt-6">
        {eyebrow}
      </p>
      <h1
        className={`mt-3 mb-0 ${HURUF_JUDUL} text-[clamp(30px,4.2vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em] text-(--public-text,#1f2a17)`}
      >
        {judul}
        {aksen ? (
          <>
            {" "}
            <span className="text-[#2f6b2a]">{aksen}</span>
          </>
        ) : null}
      </h1>
      {deskripsi ? (
        <p className="mt-3 mb-0 max-w-[640px] text-[16px] leading-relaxed text-[#4b5641]">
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
        className="grid size-12 place-items-center rounded-full bg-[#f1f5e4] text-[#2f6b2a]"
      >
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="m-0 font-bold text-(--public-text,#1f2a17)">{judul}</p>
      {children ? <div className={`m-0 max-w-md text-sm ${REDUP}`}>{children}</div> : null}
    </div>
  );
}
