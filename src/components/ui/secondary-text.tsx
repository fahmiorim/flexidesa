import type { ReactNode } from "react";

export function SecondaryText({ children }: { children: ReactNode }) {
  return <span className="mt-1 block text-xs text-slate-500">{children}</span>;
}
