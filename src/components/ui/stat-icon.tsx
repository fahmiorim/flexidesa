import type { ReactNode } from "react";

export function StatIcon({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24">
        {children}
      </svg>
    </div>
  );
}
