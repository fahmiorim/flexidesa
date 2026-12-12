/* eslint-disable no-restricted-syntax -- komponen bersama pembungkus tabel platform */
import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from "react";

export function TableScroll({
  children,
  className = "",
  frame = false,
}: {
  children: ReactNode;
  className?: string;
  frame?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-x-auto ${frame ? "rounded-lg border border-slate-200" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function Table({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <table className={`min-w-full divide-y divide-slate-200 text-left text-sm ${className}`}>
      {children}
    </table>
  );
}

export function THead({ children }: { children: ReactNode }) {
  return <thead className="bg-slate-50">{children}</thead>;
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-slate-100 bg-white">{children}</tbody>;
}

export function TFoot({ children }: { children: ReactNode }) {
  return <tfoot className="bg-slate-50">{children}</tfoot>;
}

export function Row({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLTableRowElement> & { children: ReactNode }) {
  return (
    <tr className={`transition-colors hover:bg-slate-50 ${className}`} {...props}>
      {children}
    </tr>
  );
}

export function HeaderCell({
  children,
  numeric = false,
  className = "",
  ...props
}: ThHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean }) {
  return (
    <th
      className={`whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${numeric ? "text-right" : "text-left"} ${className}`}
      scope={props.scope ?? "col"}
      {...props}
    >
      {children}
    </th>
  );
}

export function Cell({
  children,
  numeric = false,
  strong = false,
  className = "",
  ...props
}: TdHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean; strong?: boolean }) {
  return (
    <td
      className={`px-4 py-3 align-middle text-slate-700 ${numeric ? "text-right tabular-nums" : ""} ${className}`}
      {...props}
    >
      {strong ? <strong className="font-semibold text-slate-900">{children}</strong> : children}
    </td>
  );
}

export function EmptyRow({ colSpan, children }: { colSpan: number; children: ReactNode }) {
  return (
    <tr>
      <td className="px-4 py-10 text-center text-sm text-slate-500" colSpan={colSpan}>
        {children}
      </td>
    </tr>
  );
}
