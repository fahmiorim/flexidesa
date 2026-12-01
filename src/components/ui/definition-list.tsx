import type { ReactNode } from "react";

export function DefinitionList({ children }: { children: ReactNode }) {
  return <dl className="divide-y divide-slate-100 rounded-lg border border-slate-200">{children}</dl>;
}

export function DefinitionItem({
  label,
  children,
  extra,
}: {
  label: ReactNode;
  children: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(10rem,1fr)_2fr_auto] sm:items-center sm:gap-4">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="min-w-0 text-sm font-medium text-slate-800">{children}</dd>
      {extra ? <div className="sm:text-right">{extra}</div> : null}
    </div>
  );
}
