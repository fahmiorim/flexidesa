import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Bahan bersama halaman native `pesisir@1.0.0` (Profil, Berita, Statistik,
 * Galeri). Bahasa visualnya sama dengan beranda: kanvas pasir hangat, kartu putih membulat lembut, biru laut sebagai warna utama, dan koral sebagai aksen.
 */

export const SERIF = "font-['Nunito_Sans','Segoe_UI',Arial,sans-serif]";
export const KARTU = "rounded-[20px] border border-[#d9e4ea] bg-(--public-surface,#ffffff)";
export const EYEBROW = "m-0 text-[13px] font-semibold text-[#0b5a7a]";
export const JUDUL_SEKSI = `m-0 mt-1 ${SERIF} text-[clamp(24px,2.6vw,30px)] font-semibold leading-[1.2] tracking-[-0.02em] text-(--public-text,#0f2533)`;
export const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-semibold text-(--public-primary,#0b5a7a) no-underline hover:underline";
export const REDUP = "text-[#475966]";
export const PIL =
  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold no-underline transition-colors";
export const PIL_AKTIF = "border-[#0b5a7a] bg-[#0b5a7a] text-white [--public-accent:#ffffff]";
export const PIL_PASIF =
  "border-[#d9e4ea] bg-(--public-surface,#ffffff) text-(--public-text,#0f2533) hover:border-[#0b5a7a] hover:text-[#0b5a7a]";
export const TOMBOL_UTAMA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b5a7a] px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#084760] [--public-accent:#ffffff]";
export const INPUT =
  "min-h-11 w-full rounded-full border border-[#5f7381] bg-(--public-surface,#ffffff) px-5 text-sm text-(--public-text,#0f2533) placeholder:text-[#5f7381]";

export const FOTO_DESA = "/themes/pesisir/sampul.svg";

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
 * Kepala halaman Pesisir: tanpa foto latar agar cepat dibuka; jejak, label,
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
    <section className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#e9f5f9_0%,#fbf8f1_100%)] px-8 pt-6 pb-10 text-(--public-text,#0f2533) max-[700px]:rounded-[18px] max-[700px]:px-5 max-[700px]:pb-8">
      <svg
        aria-hidden="true"
        viewBox="0 0 600 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full text-[#c9e4ee]"
      >
        <path
          d="M0 30c75-20 150-20 225 0s150 20 225 0 112-15 150-5v35H0z"
          fill="currentColor"
          opacity="0.6"
        />
      </svg>
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[13px] text-[#475966]">
          {jejak.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href ? (
                <Link href={item.href} className="text-inherit no-underline hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-(--public-text,#0f2533)">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="mt-8 mb-0 inline-flex items-center gap-2 rounded-full bg-[#e9f5f9] px-3 py-1 text-[13px] font-semibold text-[#0b5a7a] max-[700px]:mt-6">
        {eyebrow}
      </p>
      <h1
        className={`mt-3 mb-0 ${SERIF} text-[clamp(30px,4.2vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em] text-(--public-text,#0f2533)`}
      >
        {judul}
        {aksen ? (
          <>
            {" "}
            <span className="text-[#0b5a7a]">{aksen}</span>
          </>
        ) : null}
      </h1>
      {deskripsi ? (
        <p className="mt-3 mb-0 max-w-[640px] text-[16px] leading-relaxed text-[#475966]">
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
        className="grid size-12 place-items-center rounded-full bg-[#e9f5f9] text-[#0b5a7a]"
      >
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="m-0 font-bold text-(--public-text,#0f2533)">{judul}</p>
      {children ? <div className={`m-0 max-w-md text-sm ${REDUP}`}>{children}</div> : null}
    </div>
  );
}
