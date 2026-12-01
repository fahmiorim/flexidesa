"use client";

import Link from "next/link";
import type { ReactNode } from "react";

function nomorHalaman(aktif: number, total: number): (number | "elipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const nomor = [...new Set([1, total, aktif - 1, aktif, aktif + 1])]
    .filter((item) => item >= 1 && item <= total)
    .sort((a, b) => a - b);
  const hasil: (number | "elipsis")[] = [];
  for (const item of nomor) {
    const sebelumnya = hasil[hasil.length - 1];
    if (typeof sebelumnya === "number" && item - sebelumnya > 1) hasil.push("elipsis");
    hasil.push(item);
  }
  return hasil;
}

export function Pagination({
  page,
  pageCount,
  hrefBase,
  hrefQuery,
  onPageChange,
  summary,
  pageSize,
  label = "Navigasi halaman",
}: {
  page: number;
  pageCount: number;
  hrefBase?: string;
  hrefQuery?: string;
  onPageChange?: (page: number) => void;
  summary?: ReactNode;
  pageSize?: ReactNode;
  label?: string;
}) {
  if (pageCount <= 1 && !pageSize) return null;
  const halamanAktif = Math.min(Math.max(page, 1), Math.max(pageCount, 1));
  const tautanHalaman = (target: number): string => {
    if (!hrefBase) return "";
    if (target <= 1) return hrefQuery ? `${hrefBase}?${hrefQuery}` : hrefBase;
    return hrefQuery ? `${hrefBase}?${hrefQuery}&page=${target}` : `${hrefBase}?page=${target}`;
  };
  const kontrol = (target: number, isi: ReactNode, ariaLabel: string, nonaktif: boolean) => {
    const className = `inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium ${target === halamanAktif ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"} disabled:cursor-not-allowed disabled:opacity-40`;
    if (hrefBase) {
      if (nonaktif)
        return (
          <span aria-disabled="true" className={`${className} opacity-40`} key={ariaLabel}>
            {isi}
          </span>
        );
      return (
        <Link
          aria-current={target === halamanAktif ? "page" : undefined}
          aria-label={ariaLabel}
          className={className}
          href={tautanHalaman(target)}
          key={ariaLabel}
        >
          {isi}
        </Link>
      );
    }
    return (
      <button
        aria-current={target === halamanAktif ? "page" : undefined}
        aria-label={ariaLabel}
        className={className}
        disabled={nonaktif}
        key={ariaLabel}
        onClick={() => onPageChange?.(target)}
        type="button"
      >
        {isi}
      </button>
    );
  };
  return (
    <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-slate-500">{summary}</div>
      <nav aria-label={label} className="flex flex-wrap items-center gap-1">
        {kontrol(halamanAktif - 1, "‹", "Halaman sebelumnya", halamanAktif <= 1)}
        {nomorHalaman(halamanAktif, pageCount).map((item, index) =>
          item === "elipsis" ? (
            <span aria-hidden="true" className="px-2 text-slate-400" key={`elipsis-${index}`}>
              …
            </span>
          ) : (
            kontrol(item, item, `Halaman ${item}`, false)
          ),
        )}
        {kontrol(halamanAktif + 1, "›", "Halaman berikutnya", halamanAktif >= pageCount)}
      </nav>
      {pageSize}
    </div>
  );
}
