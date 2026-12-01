import type { ReactNode } from "react";

export type StatTone = "ungu" | "biru" | "hijau" | "merah" | "oranye";

const TONE: Record<StatTone, string> = {
  ungu: "bg-violet-50 text-violet-700",
  biru: "bg-blue-50 text-blue-700",
  hijau: "bg-green-50 text-green-700",
  merah: "bg-red-50 text-red-700",
  oranye: "bg-amber-50 text-amber-700",
};

export function StatGrid({
  children,
  columns = 3,
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  columns?: 2 | 3 | 4 | 5 | 6;
  className?: string;
  ariaLabel?: string;
}) {
  const cols: Record<number, string> = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 xl:grid-cols-3",
    4: "sm:grid-cols-2 xl:grid-cols-4",
    5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
  };
  return <section aria-label={ariaLabel} className={`grid grid-cols-1 gap-4 ${cols[columns]} ${className}`}>{children}</section>;
}

export function StatCard({
  label,
  value,
  note,
  icon,
  tone = "ungu",
  utama = false,
  progress,
  className = "",
}: {
  label: ReactNode;
  value: ReactNode;
  note?: ReactNode;
  icon?: ReactNode;
  tone?: StatTone;
  utama?: boolean;
  progress?: number;
  className?: string;
}) {
  return (
    <article className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${utama ? "ring-1 ring-blue-100" : ""} ${className}`}>
      <div className="flex items-center gap-3">
        {icon ? <span aria-hidden="true" className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${TONE[tone]}`}>{icon}</span> : null}
        <span className="text-sm font-medium text-slate-500">{label}</span>
      </div>
      <strong className="mt-3 block text-2xl font-bold tracking-tight text-slate-900">{value}</strong>
      {note ? <small className="mt-1 block text-xs text-slate-500">{note}</small> : null}
      {typeof progress === "number" ? (
        <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <span className="block h-full rounded-full bg-blue-600" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </div>
      ) : null}
    </article>
  );
}
