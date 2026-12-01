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

/**
 * Pagination bersama.
 *
 * Dua mode: tautan (`hrefBase` + `hrefQuery`, untuk form GET server-side)
 * atau klik (`onPageChange`, untuk konsol client-side). Halaman tidak boleh
 * menulis kontrol pagination sendiri.
 *
 * Mode tautan memakai string, bukan fungsi: komponen ini `"use client"`,
 * jadi fungsi dari Server Component tidak bisa dikirim sebagai prop —
 * halaman Audit sempat 500 karena prop fungsi pembuat tautan yang lama.
 */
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
  /** Path tanpa query, mis. "/super-admin/audit". */
  hrefBase?: string;
  /** Query filter tanpa `page` dan tanpa "?" di depan, mis. "q=cari&desa=3". */
  hrefQuery?: string;
  onPageChange?: (page: number) => void;
  summary?: ReactNode;
  pageSize?: ReactNode;
  label?: string;
}) {
  if (pageCount <= 1 && !pageSize) return null;
  const halamanAktif = Math.min(Math.max(page, 1), Math.max(pageCount, 1));

  /** Tautan halaman, meniru aturan lama: halaman 1 tanpa `page`, filter dipertahankan. */
  const tautanHalaman = (target: number): string => {
    if (!hrefBase) return "";
    if (target <= 1) return hrefQuery ? `${hrefBase}?${hrefQuery}` : hrefBase;
    return hrefQuery ? `${hrefBase}?${hrefQuery}&page=${target}` : `${hrefBase}?page=${target}`;
  };

  const kontrol = (target: number, isi: ReactNode, ariaLabel: string, nonaktif: boolean) => {
    const className = `ui-page-button${target === halamanAktif ? " is-active" : ""}`;
    if (hrefBase) {
      if (nonaktif) {
        return (
          <span aria-disabled="true" className={className} key={ariaLabel}>
            {isi}
          </span>
        );
      }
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
    <div className="ui-pagination">
      <div className="ui-pagination-summary">{summary}</div>
      <nav aria-label={label} className="ui-pagination-pages">
        {kontrol(halamanAktif - 1, "‹", "Halaman sebelumnya", halamanAktif <= 1)}
        {nomorHalaman(halamanAktif, pageCount).map((item, index) =>
          item === "elipsis" ? (
            <span aria-hidden="true" className="ui-pagination-ellipsis" key={`elipsis-${index}`}>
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
