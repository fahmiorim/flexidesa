import type { ReactNode } from "react";

type AlertVariant = "error" | "info";

export function Alert({ variant = "info", children }: { variant?: AlertVariant; children: ReactNode }) {
  const tone = variant === "error"
    ? "border-red-200 bg-red-50 text-red-800"
    : "border-blue-200 bg-blue-50 text-blue-800";
  return <div className={`rounded-lg border px-4 py-3 text-sm ${tone}`} role={variant === "error" ? "alert" : "status"}>{children}</div>;
}
