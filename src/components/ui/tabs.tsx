"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface TabItem<T extends string = string> {
  id: T;
  label: ReactNode;
  href?: string;
  count?: number;
}

export function Tabs<T extends string>({
  items,
  active,
  onSelect,
  label = "Tab",
}: {
  items: readonly TabItem<T>[];
  active: T;
  onSelect?: (id: T) => void;
  label?: string;
}) {
  return (
    <div aria-label={label} className="mb-5 flex flex-wrap gap-1 border-b border-slate-200" role="group">
      {items.map((item) => {
        const isActive = item.id === active;
        const className = `inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${isActive ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"}`;
        const isi = <><span>{item.label}</span>{typeof item.count === "number" && item.count > 0 ? <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{item.count}</span> : null}</>;
        if (item.href) {
          return <Link aria-current={isActive ? "page" : undefined} className={className} href={item.href} key={item.id}>{isi}</Link>;
        }
        return <button aria-pressed={isActive} className={className} key={item.id} onClick={() => onSelect?.(item.id)} type="button">{isi}</button>;
      })}
    </div>
  );
}
