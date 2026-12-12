import type { Metadata } from "next";
import Link from "next/link";

import { ambilAuditPlatform } from "@/features/multi-desa/application/audit-platform-use-cases";
import { daftarSemuaDomain } from "@/features/multi-desa/application/kelola-desa-use-cases";
import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { statusRetensi } from "@/features/multi-desa/domain/lifecycle-tenant";
import {
  Cell,
  HeaderCell,
  Row,
  Table,
  TableScroll,
  TBody,
  THead,
} from "@/features/multi-desa/presentation/platform-table";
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

const panel = "rounded-xl border border-slate-200 bg-white shadow-sm";
const linkButton =
  "inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50";

export default async function SuperAdminPage() {
  await pastikanSuperAdmin();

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

  const stats = [
    {
      label: "Total desa",
      value: desa.length,
      note: `${formatNumber(totalAktif)} aktif`,
      href: "/super-admin/desa",
      icon: "▦",
    },
    {
      label: "Total domain",
      value: domain.length,
      note: `${formatNumber(domainUtama)} domain utama`,
      href: "/super-admin/domain",
      icon: "◎",
    },
    {
      label: "Pengguna platform",
      value: penggunaPlatform.length,
      note: `${formatNumber(penggunaAktif)} aktif`,
      href: "/super-admin/pengguna",
      icon: "♙",
    },
    {
      label: "Pengguna desa",
      value: totalPenggunaDesa,
      note: `tersebar di ${formatNumber(desa.length)} desa`,
      href: "/super-admin/pengguna?tab=desa",
      icon: "♧",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-700">Dashboard</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Ringkasan platform
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Pantau tenant, domain, pengguna, dan kondisi layanan FlexiDesa.
          </p>
        </div>
        <Link
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          href="/super-admin/desa/tambah"
        >
          + Tambah desa
        </Link>
      </div>

      <section
        aria-label="Statistik platform"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((item) => (
          <Link
            className={`${panel} group p-5 transition hover:border-blue-300 hover:shadow-md`}
            href={item.href}
            key={item.label}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">{item.label}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {formatNumber(item.value)}
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.note}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-700">
                {item.icon}
              </span>
            </div>
          </Link>
        ))}
      </section>

      <section className={panel}>
        <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Perlu perhatian</h2>
            <p className="text-sm text-slate-500">
              Temuan yang mungkin membutuhkan tindakan operator.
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
            {perhatian.map((item) => (
              <li
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                key={item.kunci}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800">{item.judul}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.keterangan}</p>
                </div>
                <Link className={linkButton} href={item.href}>
                  {item.aksi}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-slate-500">
            Tidak ada temuan yang memerlukan perhatian saat ini.
          </p>
        )}
      </section>

      <section className={panel}>
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Kesehatan platform</h2>
          <p className="text-sm text-slate-500">
            Ringkasan koneksi database, sertifikat SSL, dan DNS.
          </p>
        </div>
        <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="text-sm text-slate-500">Basis data</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {basisData.terhubung ? "Terhubung" : "Gagal terhubung"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {basisData.latensiMs !== null
                ? `${formatNumber(basisData.latensiMs)} ms`
                : (basisData.error ?? "Tidak ada informasi")}
            </p>
          </div>
          <div className="p-5">
            <p className="text-sm text-slate-500">SSL aktif</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {formatNumber(domainSehat.sslAktif)} / {formatNumber(domainSehat.total)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {domainSehat.sslBermasalah > 0
                ? `${formatNumber(domainSehat.sslBermasalah)} bermasalah`
                : domainSehat.sslSegeraExpired > 0
                  ? `${formatNumber(domainSehat.sslSegeraExpired)} segera kedaluwarsa`
                  : "Semua sertifikat aktif"}
            </p>
          </div>
          <div className="p-5">
            <p className="text-sm text-slate-500">DNS normal</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {formatNumber(domainSehat.dnsNormal)} / {formatNumber(domainSehat.total)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {domainSehat.dnsBermasalah > 0
                ? `${formatNumber(domainSehat.dnsBermasalah)} bermasalah`
                : "Semua domain mengarah benar"}
            </p>
          </div>
        </div>
      </section>

      <section className={panel}>
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">Aktivitas terbaru</h2>
            <p className="text-sm text-slate-500">Peristiwa terakhir lintas desa dan platform.</p>
          </div>
          <Link
            className="text-sm font-semibold text-blue-700 hover:text-blue-800"
            href="/super-admin/audit"
          >
            Lihat semua →
          </Link>
        </div>
        {aktivitas.length ? (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell>Waktu</HeaderCell>
                  <HeaderCell>Aktor</HeaderCell>
                  <HeaderCell>Aktivitas</HeaderCell>
                  <HeaderCell>Desa</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {aktivitas.map((baris) => (
                  <Row key={baris.id}>
                    <Cell>{formatTanggal(baris.createdAt)}</Cell>
                    <Cell strong>{baris.actorName ?? "Sistem"}</Cell>
                    <Cell>{AUDIT_EVENT_LABELS[baris.event as AuditEvent] ?? baris.event}</Cell>
                    <Cell>{baris.villageName ?? "Platform"}</Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-slate-500">
            Belum ada aktivitas tercatat.
          </p>
        )}
      </section>
    </div>
  );
}
