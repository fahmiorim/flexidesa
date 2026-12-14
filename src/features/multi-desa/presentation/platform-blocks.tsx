import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Blok tampilan bersama halaman super admin (Pengguna, Sistem, Audit).
 *
 * Semuanya komponen server tanpa state agar bisa dipakai di halaman server
 * maupun di dalam komponen klien. Gaya mengikuti dasbor Ringkasan: panel putih
 * membulat, ikon berwarna lembut, dan angka besar yang bisa dipindai cepat.
 */

export type NadaSa = "biru" | "hijau" | "kuning" | "merah" | "ungu" | "langit" | "abu";

const NADA_IKON: Record<NadaSa, string> = {
  biru: "bg-blue-50 text-blue-600 ring-blue-100",
  hijau: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  kuning: "bg-amber-50 text-amber-600 ring-amber-100",
  merah: "bg-red-50 text-red-600 ring-red-100",
  ungu: "bg-violet-50 text-violet-600 ring-violet-100",
  langit: "bg-sky-50 text-sky-600 ring-sky-100",
  abu: "bg-slate-100 text-slate-600 ring-slate-200",
};

const NADA_BAR: Record<NadaSa, string> = {
  biru: "bg-blue-500",
  hijau: "bg-emerald-500",
  kuning: "bg-amber-500",
  merah: "bg-red-500",
  ungu: "bg-violet-500",
  langit: "bg-sky-500",
  abu: "bg-slate-400",
};

export const saPanel =
  "rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/60";

export const saTombolSekunder =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export const saTombolUtama =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function SaIkon({
  ikon: Ikon,
  nada,
  besar,
}: {
  ikon: LucideIcon;
  nada: NadaSa;
  besar?: boolean;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl ring-1 ${besar ? "h-11 w-11" : "h-9 w-9"} ${NADA_IKON[nada]}`}
    >
      <Ikon aria-hidden="true" className={besar ? "h-5 w-5" : "h-4 w-4"} />
    </span>
  );
}

export type ItemStatSa = {
  label: string;
  nilai: ReactNode;
  catatan?: ReactNode;
  ikon: LucideIcon;
  nada: NadaSa;
  href?: string;
  /** 0–100; menampilkan bilah pemakaian di bawah angka. */
  progres?: number;
};

/** Deret kartu angka ringkas di atas halaman. */
export function SaStatStrip({ label, items }: { label: string; items: readonly ItemStatSa[] }) {
  return (
    <section
      aria-label={label}
      className={`grid gap-3 sm:gap-4 ${items.length >= 4 ? "grid-cols-2 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"}`}
    >
      {items.map((item) => {
        const isi = (
          <>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-500">{item.label}</p>
                <div className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem]">
                  {item.nilai}
                </div>
              </div>
              <SaIkon ikon={item.ikon} nada={item.nada} />
            </div>
            {typeof item.progres === "number" ? (
              <div
                aria-label={`${Math.round(item.progres)}%`}
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"
                role="img"
              >
                <div
                  className={`h-full rounded-full ${NADA_BAR[item.nada]}`}
                  style={{ width: `${Math.max(2, Math.min(100, item.progres))}%` }}
                />
              </div>
            ) : null}
            {item.catatan ? <p className="mt-2 text-xs text-slate-500">{item.catatan}</p> : null}
          </>
        );
        const kelas = `${saPanel} block p-4 sm:p-5`;
        return item.href ? (
          <Link
            className={`${kelas} transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md`}
            href={item.href}
            key={item.label}
          >
            {isi}
          </Link>
        ) : (
          <div className={kelas} key={item.label}>
            {isi}
          </div>
        );
      })}
    </section>
  );
}

/** Panel bagian dengan kepala (judul, keterangan, aksi) yang seragam. */
export function SaPanel({
  judul,
  keterangan,
  aksi,
  ikon,
  nada = "biru",
  children,
  id,
  rapat,
  bahaya,
}: {
  judul: string;
  keterangan?: ReactNode;
  aksi?: ReactNode;
  ikon?: LucideIcon;
  nada?: NadaSa;
  children: ReactNode;
  id?: string;
  /** Tanpa padding isi — untuk daftar yang membentang penuh. */
  rapat?: boolean;
  /** Bingkai merah untuk tindakan berisiko tinggi. */
  bahaya?: boolean;
}) {
  return (
    <section
      aria-labelledby={id ? `${id}-judul` : undefined}
      className={`${saPanel} scroll-mt-24 ${bahaya ? "border-red-200 ring-1 ring-red-100" : ""}`}
      id={id}
    >
      <div
        className={`flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${bahaya ? "border-red-100 bg-red-50/50" : "border-slate-100"}`}
      >
        <div className="flex min-w-0 items-start gap-3">
          {ikon ? <SaIkon ikon={ikon} nada={bahaya ? "merah" : nada} /> : null}
          <div className="min-w-0">
            <h2 className="font-semibold text-slate-900" id={id ? `${id}-judul` : undefined}>
              {judul}
            </h2>
            {keterangan ? <p className="mt-0.5 text-sm text-slate-500">{keterangan}</p> : null}
          </div>
        </div>
        {aksi ? <div className="flex flex-wrap items-center gap-2">{aksi}</div> : null}
      </div>
      <div className={rapat ? "" : "p-5"}>{children}</div>
    </section>
  );
}

export type ChipSa = { href: string; label: string; jumlah?: number; aktif: boolean };

/** Filter cepat berupa tautan pil; pilihan tersimpan di URL. */
export function SaChips({ label, items }: { label: string; items: readonly ChipSa[] }) {
  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      {items.map((item) => (
        <Link
          aria-current={item.aktif ? "true" : undefined}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
            item.aktif
              ? "border-blue-600 bg-blue-600 text-white shadow-sm"
              : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
          }`}
          href={item.href}
          key={item.href}
        >
          {item.label}
          {typeof item.jumlah === "number" ? (
            <span
              className={`rounded-full px-1.5 text-xs ${item.aktif ? "bg-white/20" : "bg-slate-100 text-slate-500"}`}
            >
              {item.jumlah}
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}

const WARNA_INISIAL = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-fuchsia-500 to-purple-600",
  "from-sky-500 to-cyan-600",
  "from-rose-500 to-red-600",
];

/** Avatar inisial dengan warna stabil per nama. */
export function SaInisial({ nama, redup }: { nama: string; redup?: boolean }) {
  const bagian = nama.trim().split(/\s+/).filter(Boolean);
  const inisial = ((bagian[0]?.[0] ?? "?") + (bagian[1]?.[0] ?? "")).toUpperCase();
  let hash = 0;
  for (const huruf of nama) hash = (hash * 31 + huruf.charCodeAt(0)) >>> 0;
  return (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-sm ${WARNA_INISIAL[hash % WARNA_INISIAL.length]} ${redup ? "opacity-45 grayscale" : ""}`}
    >
      {inisial}
    </span>
  );
}

/** Titik status + teks: hijau aktif, abu nonaktif. */
export function SaStatusTitik({ aktif, label }: { aktif: boolean; label?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${aktif ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${aktif ? "bg-emerald-500" : "bg-slate-400"}`}
      />
      {label ?? (aktif ? "Aktif" : "Nonaktif")}
    </span>
  );
}

export type TemuanSa = {
  kunci: string;
  judul: string;
  keterangan: string;
  href: string;
  aksi: string;
  ikon: LucideIcon;
  nada: NadaSa;
};

/** Daftar temuan dengan tombol tindak lanjut, seperti di dasbor. */
export function SaDaftarTemuan({ items }: { items: readonly TemuanSa[] }) {
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((item) => (
        <li
          className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          key={item.kunci}
        >
          <div className="flex min-w-0 items-start gap-3">
            <SaIkon ikon={item.ikon} nada={item.nada} />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">{item.judul}</p>
              <p className="mt-1 text-sm text-slate-500">{item.keterangan}</p>
            </div>
          </div>
          <Link className={saTombolSekunder} href={item.href}>
            {item.aksi}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const relatif = new Intl.RelativeTimeFormat("id-ID", { numeric: "auto" });

/** "5 menit yang lalu", "kemarin", "3 hari yang lalu"; null → null. */
export function waktuRelatif(nilai: Date | string | null, sekarang = new Date()): string | null {
  if (!nilai) return null;
  const detik = Math.round((new Date(nilai).getTime() - sekarang.getTime()) / 1000);
  const mutlak = Math.abs(detik);
  if (mutlak < 60) return "baru saja";
  if (mutlak < 3600) return relatif.format(Math.round(detik / 60), "minute");
  if (mutlak < 86400) return relatif.format(Math.round(detik / 3600), "hour");
  if (mutlak < 86400 * 30) return relatif.format(Math.round(detik / 86400), "day");
  if (mutlak < 86400 * 365) return relatif.format(Math.round(detik / (86400 * 30)), "month");
  return relatif.format(Math.round(detik / (86400 * 365)), "year");
}
