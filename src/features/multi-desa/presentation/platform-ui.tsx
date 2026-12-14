import {
  Activity,
  ArrowLeft,
  Building2,
  Globe,
  LayoutDashboard,
  Palette,
  ScrollText,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { BarList, DonutChart, TrendChart } from "@/components/ui/chart";

import type { DistribusiPlatformItem } from "../domain/ringkasan-platform";
import type { TitikTrenTenant } from "../domain/tren-tenant";

const IKON_HALAMAN: Record<string, { ikon: LucideIcon; grup: string }> = {
  "/super-admin": { ikon: LayoutDashboard, grup: "Dashboard" },
  "/super-admin/desa": { ikon: Building2, grup: "Manajemen platform" },
  "/super-admin/domain": { ikon: Globe, grup: "Manajemen platform" },
  "/super-admin/pengguna": { ikon: Users, grup: "Manajemen platform" },
  "/super-admin/tema": { ikon: Palette, grup: "Manajemen platform" },
  "/super-admin/audit": { ikon: ScrollText, grup: "Operasional" },
  "/super-admin/sistem": { ikon: Activity, grup: "Operasional" },
};

export function PlatformPageHeader({
  path,
  actions,
  judul,
  deskripsi,
  backHref,
  backLabel,
}: {
  path: string;
  actions?: ReactNode;
  judul?: string;
  deskripsi?: string;
  backHref?: string;
  backLabel?: string;
}) {
  const judulBawaan: Record<string, [string, string]> = {
    "/super-admin": ["Ringkasan platform", "Pantau operasional dan konfigurasi FlexiDesa."],
    "/super-admin/desa": ["Manajemen desa", "Kelola tenant desa yang terdaftar di platform."],
    "/super-admin/domain": ["Manajemen domain", "Kelola domain dan pantau status DNS serta SSL."],
    "/super-admin/pengguna": [
      "Manajemen pengguna",
      "Kelola akun platform dan akun administrator desa.",
    ],
    "/super-admin/tema": ["Template & tema", "Kelola katalog template website desa."],
    "/super-admin/audit": ["Audit log", "Telusuri aktivitas pengguna dan perubahan pada platform."],
    "/super-admin/sistem": [
      "Sistem & backup",
      "Pantau kesehatan layanan dan kelola pemulihan data.",
    ],
  };
  const [titleDefault, descriptionDefault] = judulBawaan[path] ?? [
    "Super Admin",
    "Kelola platform FlexiDesa.",
  ];
  const dasar = Object.keys(IKON_HALAMAN)
    .filter((kunci) => path === kunci || path.startsWith(`${kunci}/`))
    .sort((x, y) => y.length - x.length)[0];
  const info = dasar ? IKON_HALAMAN[dasar] : undefined;
  const Ikon = info?.ikon;

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        {Ikon ? (
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-600/25 sm:flex">
            <Ikon aria-hidden="true" className="h-6 w-6" />
          </span>
        ) : null}
        <div className="min-w-0">
          {backHref ? (
            <Link
              className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
              href={backHref}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> {backLabel ?? "Kembali"}
            </Link>
          ) : info ? (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              {info.grup}
            </p>
          ) : null}
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {judul ?? titleDefault}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{deskripsi ?? descriptionDefault}</p>
        </div>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function PlatformCard({
  title,
  description,
  actions,
  flush = false,
  children,
}: {
  title?: string;
  description?: ReactNode;
  actions?: ReactNode;
  flush?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="mb-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/60">
      {title ? (
        <header className="flex flex-col gap-3 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 to-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="font-semibold text-slate-900">{title}</h2>
            {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
          </div>
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </header>
      ) : null}
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  );
}

export function PlatformStatGrid({
  children,
  columns = 5,
}: {
  children: ReactNode;
  columns?: 2 | 3 | 4 | 5 | 6;
}) {
  const cols: Record<number, string> = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 xl:grid-cols-3",
    4: "sm:grid-cols-2 xl:grid-cols-4",
    5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
  };
  return <div className={`mb-5 grid grid-cols-1 gap-4 ${cols[columns]}`}>{children}</div>;
}

export function PlatformStat({
  label,
  value,
  note,
  icon,
  tone = "ungu",
}: {
  label: string;
  value: ReactNode;
  note: ReactNode;
  icon: ReactNode;
  tone?: "ungu" | "biru" | "hijau" | "oranye" | "merah";
}) {
  const iconTone: Record<string, string> = {
    ungu: "bg-violet-50 text-violet-700",
    biru: "bg-blue-50 text-blue-700",
    hijau: "bg-green-50 text-green-700",
    oranye: "bg-amber-50 text-amber-700",
    merah: "bg-red-50 text-red-700",
  };
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/60 transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</div>
          <p className="mt-1 text-xs text-slate-500">{note}</p>
        </div>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconTone[tone]}`}
        >
          {icon}
        </span>
      </div>
    </div>
  );
}

export function PlatformTrend({ points }: { points: readonly TitikTrenTenant[] }) {
  return <TrendChart points={points} />;
}

export function PlatformDonut({
  items,
  total,
  centerLabel,
  centerValue,
}: {
  items: readonly DistribusiPlatformItem[];
  total: number;
  centerLabel: string;
  centerValue: ReactNode;
}) {
  return (
    <DonutChart
      centerLabel={centerLabel}
      centerValue={centerValue}
      items={items}
      kosong={
        <PlatformEmpty
          description="Tema aktif akan muncul setelah desa memilih tema publik."
          title="Belum ada tema aktif"
        />
      }
      total={total}
    />
  );
}

export function PlatformBarList({
  items,
  labelKosong,
}: {
  items: readonly DistribusiPlatformItem[];
  labelKosong: string;
}) {
  return <BarList items={items} labelKosong={labelKosong} satuan="desa" />;
}

export function PlatformEmpty({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-10 text-center">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-500">
        —
      </div>
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-lg text-sm text-slate-500">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function PlatformStatus({ aktif, label }: { aktif: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${aktif ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}
    >
      {label}
    </span>
  );
}
