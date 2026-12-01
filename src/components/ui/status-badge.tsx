import type { ReactNode } from "react";

type StatusBadgeTone = "success" | "warning" | "danger" | "info" | "neutral";

const TONE: Record<StatusBadgeTone, string> = {
  success: "bg-green-100 text-green-800 ring-green-600/10",
  warning: "bg-amber-100 text-amber-800 ring-amber-600/10",
  danger: "bg-red-100 text-red-800 ring-red-600/10",
  info: "bg-blue-100 text-blue-800 ring-blue-600/10",
  neutral: "bg-slate-100 text-slate-700 ring-slate-500/10",
};

export function StatusBadge({ tone = "neutral", children }: { tone?: StatusBadgeTone; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${TONE[tone]}`}>{children}</span>;
}
