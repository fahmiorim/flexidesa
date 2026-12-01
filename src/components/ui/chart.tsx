import type { ReactNode } from "react";

/**
 * Grafik ringkas bersama untuk konsol.
 *
 * Semua tata letak memakai utilitas Tailwind; SVG dan warna grafik ditentukan
 * oleh komponen bersama. Data selalu berasal dari pemanggil (tanpa deret contoh).
 */

interface TitikGaris {
  kunci: string;
  label: string;
  total: number;
  judul: string;
}

/** Grafik garis kumulatif dengan ringkasan teks untuk pembaca layar. */
export function TrendChart({ points }: { points: readonly TitikGaris[] }) {
  const lebar = 320;
  const tinggi = 128;
  const pad = 10;
  const maksimum = Math.max(...points.map((titik) => titik.total), 1);
  const langkah = points.length > 1 ? (lebar - pad * 2) / (points.length - 1) : 0;
  const posisiX = (index: number) => pad + index * langkah;
  const posisiY = (nilai: number) => tinggi - pad - (nilai / maksimum) * (tinggi - pad * 2);
  const garis = points.map((titik, index) => `${posisiX(index)},${posisiY(titik.total)}`).join(" ");
  const area =
    points.length > 0
      ? `M ${posisiX(0)} ${tinggi - pad} L ${garis.replaceAll(" ", " L ")} L ${posisiX(
          points.length - 1,
        )} ${tinggi - pad} Z`
      : "";
  const terakhir = points[points.length - 1];

  return (
    <figure className="w-full min-w-0">
      <svg
        aria-hidden="true"
        className="h-36 w-full"
        preserveAspectRatio="none"
        viewBox={`0 0 ${lebar} ${tinggi}`}
      >
        <defs>
          <linearGradient id="ui-chart-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((rasio) => (
          <line
            key={rasio}
            stroke="#e9e4f7"
            strokeDasharray="3 5"
            x1={pad}
            x2={lebar - pad}
            y1={pad + (tinggi - pad * 2) * rasio}
            y2={pad + (tinggi - pad * 2) * rasio}
          />
        ))}
        <path d={area} fill="url(#ui-chart-fill)" stroke="none" />
        <polyline
          fill="none"
          points={garis}
          stroke="#7c3aed"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.4}
          vectorEffect="non-scaling-stroke"
        />
        {points.map((titik, index) => (
          <circle
            cx={posisiX(index)}
            cy={posisiY(titik.total)}
            fill="#fff"
            key={titik.kunci}
            r={3}
            stroke="#7c3aed"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div aria-hidden="true" className="mt-2 flex justify-between gap-2 text-xs text-slate-500">
        {points.map((titik) => (
          <span key={titik.kunci}>{titik.label}</span>
        ))}
      </div>
      <figcaption className="sr-only">
        Pertumbuhan kumulatif enam bulan terakhir, berakhir{" "}
        {terakhir ? `${terakhir.total} pada ${terakhir.judul}` : "tanpa data"}.
      </figcaption>
    </figure>
  );
}

interface ItemDistribusi {
  label: string;
  value: number;
  persentase: number;
}

const WARNA_DISTRIBUSI = [
  "#7c3aed",
  "#22c55e",
  "#f59e0b",
  "#3b82f6",
  "#ec4899",
  "#14b8a6",
] as const;

function warnaDistribusi(label: string, index: number): string {
  return label === "Belum bertema"
    ? "#cbd5e1"
    : (WARNA_DISTRIBUSI[index % WARNA_DISTRIBUSI.length] ?? "#7c3aed");
}

function segmenDonat(items: readonly ItemDistribusi[], total: number): string[] {
  let kumulatif = 0;
  return items.map((item, index) => {
    const mulai = (kumulatif / total) * 100;
    kumulatif += item.value;
    const selesai = (kumulatif / total) * 100;
    return `${warnaDistribusi(item.label, index)} ${mulai}% ${selesai}%`;
  });
}

/** Donat distribusi dengan legenda persentase. */
export function DonutChart({
  items,
  total,
  centerLabel,
  centerValue,
  kosong,
}: {
  items: readonly ItemDistribusi[];
  total: number;
  centerLabel: string;
  centerValue: ReactNode;
  /** Ditampilkan bila tidak ada data; pemanggil menyediakan `EmptyState`. */
  kosong: ReactNode;
}) {
  if (items.length === 0 || total <= 0) return <>{kosong}</>;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div
        aria-label={`Sebaran dari ${total} data dalam ${items.length} kelompok`}
        className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
        role="img"
        style={{ background: `conic-gradient(${segmenDonat(items, total).join(", ")})` }}
      >
        <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center">
          <strong className="text-xl font-bold text-slate-900">{centerValue}</strong>
          <span className="text-xs text-slate-500">{centerLabel}</span>
        </div>
      </div>
      <ul className="w-full space-y-3">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            <span
              aria-hidden="true"
              className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: warnaDistribusi(item.label, index) }}
            />
            <span className="text-sm text-slate-600">{item.label}</span>
            <span className="ml-auto text-sm font-semibold tabular-nums text-slate-800">
              {item.persentase}% · {item.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Daftar bilah horizontal untuk distribusi per kategori. */
export function BarList({
  items,
  labelKosong,
  satuan = "desa",
}: {
  items: readonly ItemDistribusi[];
  labelKosong: string;
  satuan?: string;
}) {
  if (items.length === 0) return <p className="text-sm text-slate-500">{labelKosong}</p>;

  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`}>
          <div className="mb-1 flex items-center justify-between gap-3 text-sm">
            <span className="text-sm text-slate-600">{item.label}</span>
            <strong>
              {item.value} {satuan} <small className="text-xs font-normal text-slate-500">({item.persentase}%)</small>
            </strong>
          </div>
          <span aria-hidden="true" className="block h-2 overflow-hidden rounded-full bg-slate-100">
            <span
              className="block h-full rounded-full"
              style={{
                width: `${item.persentase}%`,
                background: WARNA_DISTRIBUSI[index % WARNA_DISTRIBUSI.length],
              }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}
