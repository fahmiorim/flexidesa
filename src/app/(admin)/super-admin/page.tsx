import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Building2,
  CircleAlert,
  Database,
  DatabaseBackup,
  Globe,
  Lock,
  Network,
  Palette,
  Plus,
  ScrollText,
  ShieldCheck,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ambilAuditPlatform } from "@/features/multi-desa/application/audit-platform-use-cases";
import { daftarSemuaDomain } from "@/features/multi-desa/application/kelola-desa-use-cases";
import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { statusRetensi } from "@/features/multi-desa/domain/lifecycle-tenant";
import { AUDIT_EVENT_LABELS, type AuditEvent } from "@/features/pengaturan/audit/domain/audit";
import { formatNumber, formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "./guard";

export const metadata: Metadata = {
  title: "Ringkasan",
  robots: { index: false, follow: false },
};

type BarisPerhatian = {
  kunci: string;
  judul: string;
  keterangan: string;
  href: string;
  aksi: string;
};

function daftarNama(items: readonly { name: string | null; id: number }[]): string {
  const nama = items.slice(0, 3).map((item) => item.name ?? `Desa #${item.id}`);
  if (items.length > 3) nama.push(`dan ${formatNumber(items.length - 3)} lainnya`);
  return nama.join(", ");
}

const panel = "rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/60";
const linkButton =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800";

/** Gaya visual tiap temuan agar yang paling mendesak langsung terlihat. */
const GAYA_PERHATIAN: Record<string, { ikon: LucideIcon; warna: string }> = {
  "basis-data": { ikon: Database, warna: "bg-red-50 text-red-600 ring-red-100" },
  "siap-purge": { ikon: AlertTriangle, warna: "bg-red-50 text-red-600 ring-red-100" },
  nonaktif: { ikon: CircleAlert, warna: "bg-amber-50 text-amber-600 ring-amber-100" },
  "tanpa-domain": { ikon: Globe, warna: "bg-sky-50 text-sky-600 ring-sky-100" },
  "tanpa-tema": { ikon: Palette, warna: "bg-violet-50 text-violet-600 ring-violet-100" },
};
const GAYA_PERHATIAN_LAIN = {
  ikon: ShieldCheck,
  warna: "bg-orange-50 text-orange-600 ring-orange-100",
};

function sapaan(sekarang = new Date()): string {
  const jam = Number(
    new Intl.DateTimeFormat("id-ID", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: "Asia/Jakarta",
    }).format(sekarang),
  );
  if (jam < 11) return "Selamat pagi";
  if (jam < 15) return "Selamat siang";
  if (jam < 18) return "Selamat sore";
  return "Selamat malam";
}

const AKSI_DASBOR: { href: string; label: string; ikon: LucideIcon }[] = [
  { href: "/super-admin/desa/tambah", label: "Tambah desa", ikon: Plus },
  { href: "/super-admin/domain", label: "Tambah domain", ikon: Globe },
  { href: "/super-admin/pengguna", label: "Akun platform", ikon: UserPlus },
  { href: "/super-admin/tema", label: "Terapkan tema", ikon: Palette },
  { href: "/super-admin/sistem", label: "Backup data", ikon: DatabaseBackup },
  { href: "/super-admin/audit", label: "Audit log", ikon: ScrollText },
];

export default async function SuperAdminPage() {
  const pengguna = (await pastikanSuperAdmin()) as { name?: string | null } | undefined;
  const namaDepan = pengguna?.name?.trim().split(/\s+/)[0] || "Admin";

  const [desa, domain, penggunaPlatform, kesehatan, audit] = await Promise.all([
    daftarDesaSuperAdmin(),
    daftarSemuaDomain(),
    daftarPenggunaPlatform(),
    ambilKesehatanPlatform(),
    ambilAuditPlatform({ page: 1 }),
  ]);

  const totalAktif = desa.filter((item) => item.active).length;
  const totalPenggunaDesa = desa.reduce((total, item) => total + item.pengguna, 0);
  const domainUtama = domain.filter((item) => item.isPrimary).length;
  const penggunaAktif = penggunaPlatform.filter((item) => item.active).length;
  const aktivitas = audit.rows.slice(0, 5);
  const domainSehat = kesehatan.domain;
  const basisData = kesehatan.basisData;

  const domainMilikDesa = new Set(domain.map((item) => item.villageId));
  const desaHidup = desa.filter((item) => statusRetensi(item) !== "sudah-purge");
  const siapPurge = desaHidup.filter((item) => statusRetensi(item) === "siap-purge");
  const nonaktif = desaHidup.filter((item) => !item.active);
  const tanpaDomain = desaHidup.filter((item) => !domainMilikDesa.has(item.id));
  const tanpaTema = desaHidup.filter((item) => !item.tema);

  const perhatian: BarisPerhatian[] = [
    ...kesehatan.perhatian.filter((item) => item.kunci === "basis-data"),
    ...(siapPurge.length > 0
      ? [
          {
            kunci: "siap-purge",
            judul: `${formatNumber(siapPurge.length)} desa siap di-purge`,
            keterangan: `Masa tenggang 90 hari sudah habis: ${daftarNama(siapPurge)}.`,
            href: "/super-admin/desa",
            aksi: "Lihat desa",
          },
        ]
      : []),
    ...kesehatan.perhatian.filter((item) => item.kunci !== "basis-data"),
    ...(nonaktif.length > 0
      ? [
          {
            kunci: "nonaktif",
            judul: `${formatNumber(nonaktif.length)} desa nonaktif`,
            keterangan: daftarNama(nonaktif),
            href: "/super-admin/desa",
            aksi: "Lihat desa",
          },
        ]
      : []),
    ...(tanpaDomain.length > 0
      ? [
          {
            kunci: "tanpa-domain",
            judul: `${formatNumber(tanpaDomain.length)} desa tanpa domain`,
            keterangan: `${daftarNama(tanpaDomain)} — website desa belum bisa diakses lewat domain sendiri.`,
            href: "/super-admin/domain",
            aksi: "Kelola domain",
          },
        ]
      : []),
    ...(tanpaTema.length > 0
      ? [
          {
            kunci: "tanpa-tema",
            judul: `${formatNumber(tanpaTema.length)} desa tanpa tema`,
            keterangan: `${daftarNama(tanpaTema)} — website memakai tampilan bawaan.`,
            href: "/super-admin/tema",
            aksi: "Lihat tema",
          },
        ]
      : []),
  ];

  const stats: {
    label: string;
    value: number;
    note: string;
    href: string;
    ikon: LucideIcon;
    warna: string;
  }[] = [
    {
      label: "Total desa",
      value: desa.length,
      note: `${formatNumber(totalAktif)} aktif`,
      href: "/super-admin/desa",
      ikon: Building2,
      warna: "from-blue-500 to-indigo-600",
    },
    {
      label: "Total domain",
      value: domain.length,
      note: `${formatNumber(domainUtama)} domain utama`,
      href: "/super-admin/domain",
      ikon: Globe,
      warna: "from-sky-500 to-cyan-600",
    },
    {
      label: "Pengguna platform",
      value: penggunaPlatform.length,
      note: `${formatNumber(penggunaAktif)} aktif`,
      href: "/super-admin/pengguna",
      ikon: ShieldCheck,
      warna: "from-emerald-500 to-teal-600",
    },
    {
      label: "Pengguna desa",
      value: totalPenggunaDesa,
      note: `tersebar di ${formatNumber(desa.length)} desa`,
      href: "/super-admin/pengguna?tab=desa",
      ikon: Users,
      warna: "from-amber-500 to-orange-600",
    },
  ];

  const totalHidup = desaHidup.length;
  const kelengkapan = [
    {
      label: "Desa terdaftar & aktif",
      nilai: desaHidup.filter((item) => item.active).length,
      href: "/super-admin/desa",
      aksi: "Kelola desa",
    },
    {
      label: "Punya domain sendiri",
      nilai: totalHidup - tanpaDomain.length,
      href: "/super-admin/domain",
      aksi: "Hubungkan domain",
    },
    {
      label: "Sudah memilih tema",
      nilai: totalHidup - tanpaTema.length,
      href: "/super-admin/tema",
      aksi: "Terapkan tema",
    },
  ];

  const layananNormal =
    basisData.terhubung && domainSehat.sslBermasalah === 0 && domainSehat.dnsBermasalah === 0;

  const kesehatanBaris = [
    {
      label: "Basis data",
      ikon: Database,
      nilai: basisData.terhubung ? "Terhubung" : "Gagal terhubung",
      catatan:
        basisData.latensiMs !== null
          ? `${formatNumber(basisData.latensiMs)} ms`
          : (basisData.error ?? "Tidak ada informasi"),
      baik: basisData.terhubung,
    },
    {
      label: "SSL aktif",
      ikon: Lock,
      nilai: `${formatNumber(domainSehat.sslAktif)} / ${formatNumber(domainSehat.total)}`,
      catatan:
        domainSehat.sslBermasalah > 0
          ? `${formatNumber(domainSehat.sslBermasalah)} bermasalah`
          : domainSehat.sslSegeraExpired > 0
            ? `${formatNumber(domainSehat.sslSegeraExpired)} segera kedaluwarsa`
            : "Semua sertifikat aktif",
      baik: domainSehat.sslBermasalah === 0 && domainSehat.sslSegeraExpired === 0,
    },
    {
      label: "DNS normal",
      ikon: Network,
      nilai: `${formatNumber(domainSehat.dnsNormal)} / ${formatNumber(domainSehat.total)}`,
      catatan:
        domainSehat.dnsBermasalah > 0
          ? `${formatNumber(domainSehat.dnsBermasalah)} bermasalah`
          : "Semua domain mengarah benar",
      baik: domainSehat.dnsBermasalah === 0,
    },
  ];

  return (
    <div className="space-y-6">
      <section className="sa-hero relative overflow-hidden rounded-3xl p-6 text-white shadow-xl shadow-blue-900/20 sm:p-8">
        <div aria-hidden="true" className="sa-hero-grid absolute inset-0" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-200">Dashboard · Ringkasan</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {sapaan()}, {namaDepan}
            </h1>
            <p className="mt-2 text-base text-blue-100/90">
              {formatNumber(totalAktif)} dari {formatNumber(desa.length)} desa sedang aktif.{" "}
              {perhatian.length > 0
                ? `Ada ${formatNumber(perhatian.length)} hal yang menunggu tindakan Anda.`
                : "Tidak ada yang perlu ditindak — platform berjalan normal."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-blue-50"
                href="/super-admin/desa/tambah"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
                Tambah desa
              </Link>
              {perhatian.length > 0 ? (
                <Link
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                  href="#perlu-perhatian"
                >
                  Tinjau {formatNumber(perhatian.length)} temuan
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              ) : null}
            </div>
          </div>
          <Link
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur ${
              layananNormal
                ? "border-emerald-300/30 bg-emerald-400/15 text-emerald-100"
                : "border-amber-300/40 bg-amber-400/20 text-amber-100"
            }`}
            href="/super-admin/sistem"
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full ${layananNormal ? "bg-emerald-400" : "bg-amber-400"}`}
            />
            {layananNormal ? "Semua layanan normal" : "Ada layanan bermasalah"}
          </Link>
        </div>
      </section>

      <section
        aria-label="Statistik platform"
        className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
      >
        {stats.map((item) => {
          const Ikon = item.ikon;
          return (
            <Link
              className={`${panel} group relative overflow-hidden p-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-5`}
              href={item.href}
              key={item.label}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-500">{item.label}</p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {formatNumber(item.value)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                </div>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md sm:h-11 sm:w-11 ${item.warna}`}
                >
                  <Ikon aria-hidden="true" className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-slate-400 transition group-hover:text-blue-700">
                Buka <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </p>
            </Link>
          );
        })}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-6">
          <section className={`${panel} scroll-mt-24`} id="perlu-perhatian">
            <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">Perlu perhatian</h2>
                <p className="text-sm text-slate-500">
                  Diurutkan dari yang paling mendesak. Klik tombol untuk langsung menindaklanjuti.
                </p>
              </div>
              <span
                className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${perhatian.length ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}
              >
                {formatNumber(perhatian.length)} temuan
              </span>
            </div>
            {perhatian.length ? (
              <ul className="divide-y divide-slate-100">
                {perhatian.map((item) => {
                  const gaya = GAYA_PERHATIAN[item.kunci] ?? GAYA_PERHATIAN_LAIN;
                  const Ikon = gaya.ikon;
                  return (
                    <li
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                      key={item.kunci}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${gaya.warna}`}
                        >
                          <Ikon aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800">{item.judul}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.keterangan}</p>
                        </div>
                      </div>
                      <Link className={linkButton} href={item.href}>
                        {item.aksi}
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <ShieldCheck aria-hidden="true" className="h-6 w-6" />
                </span>
                <p className="text-sm text-slate-500">
                  Tidak ada temuan yang memerlukan perhatian saat ini.
                </p>
              </div>
            )}
          </section>

          <section className={panel}>
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-semibold text-slate-900">Aktivitas terbaru</h2>
                <p className="text-sm text-slate-500">
                  Peristiwa terakhir lintas desa dan platform.
                </p>
              </div>
              <Link
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800"
                href="/super-admin/audit"
              >
                Lihat semua <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            {aktivitas.length ? (
              <ol className="px-5 py-4">
                {aktivitas.map((baris, i) => (
                  <li className="relative flex gap-3 pb-4 last:pb-0" key={baris.id}>
                    {i < aktivitas.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-9 bottom-0 w-px bg-slate-200"
                      />
                    ) : null}
                    <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-4 ring-white">
                      <Activity aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-sm text-slate-700">
                        <strong className="font-semibold text-slate-900">
                          {baris.actorName ?? "Sistem"}
                        </strong>
                        {" · "}
                        {AUDIT_EVENT_LABELS[baris.event as AuditEvent] ?? baris.event}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {baris.villageName ?? "Platform"} · {formatTanggal(baris.createdAt)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="px-5 py-8 text-center text-sm text-slate-500">
                Belum ada aktivitas tercatat.
              </p>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <section className={`${panel} p-5`}>
            <h2 className="font-semibold text-slate-900">Aksi cepat</h2>
            <p className="mt-1 text-sm text-slate-500">
              Tekan Ctrl K di mana saja untuk mencari aksi.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {AKSI_DASBOR.map((item) => {
                const Ikon = item.ikon;
                return (
                  <Link
                    className="group flex flex-col items-center gap-2 rounded-xl border border-slate-200 p-3 text-center text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                    href={item.href}
                    key={item.label}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 group-hover:bg-blue-600 group-hover:text-white">
                      <Ikon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </section>

          <section className={`${panel} p-5`}>
            <h2 className="font-semibold text-slate-900">Kelengkapan desa</h2>
            <p className="mt-1 text-sm text-slate-500">Alur siap tayang: aktif → domain → tema.</p>
            <ol className="mt-4 space-y-4">
              {kelengkapan.map((item, i) => {
                const persen = totalHidup ? Math.round((item.nilai / totalHidup) * 100) : 0;
                return (
                  <li className="flex gap-3" key={item.label}>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-slate-800">{item.label}</span>
                        <span className="text-xs text-slate-500">
                          {formatNumber(item.nilai)}/{formatNumber(totalHidup)}
                        </span>
                      </div>
                      <div
                        aria-label={`${item.label}: ${persen}%`}
                        className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"
                        role="img"
                      >
                        <div
                          className={`h-full rounded-full ${persen === 100 ? "bg-emerald-500" : "bg-blue-500"}`}
                          style={{ width: `${persen}%` }}
                        />
                      </div>
                      {persen < 100 ? (
                        <Link
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                          href={item.href}
                        >
                          {item.aksi} <ArrowRight aria-hidden="true" className="h-3 w-3" />
                        </Link>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className={panel}>
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-semibold text-slate-900">Kesehatan platform</h2>
                <p className="text-sm text-slate-500">Database, SSL, dan DNS.</p>
              </div>
              <Link
                className="text-sm font-semibold text-blue-700 hover:text-blue-800"
                href="/super-admin/sistem"
              >
                Detail
              </Link>
            </div>
            <ul className="divide-y divide-slate-100">
              {kesehatanBaris.map((item) => {
                const Ikon = item.ikon;
                return (
                  <li className="flex items-center gap-3 px-5 py-4" key={item.label}>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.baik ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}
                    >
                      <Ikon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-500">{item.label}</p>
                      <p className="truncate text-xs text-slate-500">{item.catatan}</p>
                    </div>
                    <p className="text-right text-base font-semibold text-slate-900">
                      {item.nilai}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
