import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-10 text-center">
      <span aria-hidden="true" className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-500">—</span>
      <strong className="text-sm font-semibold text-slate-800">{title}</strong>
      <p className="mt-1 max-w-lg text-sm text-slate-500">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
