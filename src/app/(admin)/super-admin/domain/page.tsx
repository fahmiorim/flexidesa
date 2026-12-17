import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Lock,
  Network,
  Plus,
  ShieldAlert,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { DialogHapus } from "@/components/ui/dialog-hapus";
import { EmptyState } from "@/components/ui/empty-state";
import { FormDialog } from "@/components/ui/form-dialog";
import { FormField } from "@/components/ui/form-field";
import { StatusBadge } from "@/components/ui/status-badge";
import { daftarSemuaDomain } from "@/features/multi-desa/application/kelola-desa-use-cases";
import { daftarPemeriksaanDomain } from "@/features/multi-desa/application/pemantauan-domain-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  DNS_BELUM_DIPERIKSA,
  LABEL_STATUS_DNS,
  type DataDns,
} from "@/features/multi-desa/domain/status-dns";
import {
  LABEL_STATUS_SSL,
  SSL_BELUM_DIPERIKSA,
  type DataSsl,
} from "@/features/multi-desa/domain/status-ssl";
import {
  SaChips,
  SaInisial,
  SaPanel,
  SaStatStrip,
} from "@/features/multi-desa/presentation/platform-blocks";
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { TombolPeriksaDomain } from "@/features/multi-desa/presentation/tombol-periksa-domain";
import { formatNumber, formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import {
  hapusDomainAction,
  jadikanUtamaFormAction,
  periksaSemuaDomainStateAction,
  periksaUlangDomainStateAction,
  tambahDomainAction,
} from "./actions";

export const metadata: Metadata = {
  title: "Domain",
  robots: { index: false, follow: false },
};

type BarisDomain = {
  id: number;
  villageId: number;
  villageName: string;
  domain: string;
  isPrimary: boolean;
  dns: DataDns;
  ssl: DataSsl;
};

function toneDns(status: DataDns["status"]): "success" | "danger" | "neutral" {
  if (status === "normal") return "success";
  if (status === "bermasalah") return "danger";
  return "neutral";
}

function toneSsl(status: DataSsl["status"]): "success" | "warning" | "danger" | "neutral" {
  if (status === "aktif") return "success";
  if (status === "segera-expired") return "warning";
  if (status === "bermasalah") return "danger";
  return "neutral";
}

const FILTER_DOMAIN = ["semua", "bermasalah", "segera-expired", "belum-diperiksa"] as const;
type FilterDomain = (typeof FILTER_DOMAIN)[number];

const LABEL_FILTER: Record<FilterDomain, string> = {
  semua: "Semua",
  bermasalah: "Bermasalah",
  "segera-expired": "SSL segera expired",
  "belum-diperiksa": "Belum diperiksa",
};

function cocokFilter(row: BarisDomain, filter: FilterDomain): boolean {
  if (filter === "semua") return true;
  if (filter === "bermasalah")
    return row.dns.status === "bermasalah" || row.ssl.status === "bermasalah";
  if (filter === "segera-expired") return row.ssl.status === "segera-expired";
  return row.dns.status === "belum-diperiksa" || row.ssl.status === "belum-diperiksa";
}

/** Warna strip kiri tiap domain: merah bermasalah, kuning waspada, hijau sehat. */
function nadaBaris(row: BarisDomain): string {
  if (row.dns.status === "bermasalah" || row.ssl.status === "bermasalah") return "border-l-red-500";
  if (row.ssl.status === "segera-expired") return "border-l-amber-400";
  if (row.dns.status === "normal" && row.ssl.status === "aktif") return "border-l-emerald-500";
  return "border-l-slate-300";
}

/** Pemeriksaan terakhir dari DNS atau SSL, mana pun yang lebih baru. */
function terakhirDiperiksa(dns: DataDns, ssl: DataSsl): string {
  const waktu = Math.max(dns.checkedAt?.getTime() ?? 0, ssl.checkedAt?.getTime() ?? 0);
  return waktu > 0 ? formatTanggal(new Date(waktu)) : "—";
}

export default async function SuperAdminDomainPage({
  searchParams,
}: {
  searchParams?: Promise<{ desa?: string | string[]; status?: string | string[] }>;
} = {}) {
  await pastikanSuperAdmin();
  const parameter = (await searchParams) ?? {};
  const desaDiminta = Number(Array.isArray(parameter.desa) ? parameter.desa[0] : parameter.desa);
  const statusDiminta = Array.isArray(parameter.status) ? parameter.status[0] : parameter.status;
  const filter: FilterDomain = (FILTER_DOMAIN as readonly string[]).includes(statusDiminta ?? "")
    ? (statusDiminta as FilterDomain)
    : "semua";

  const [domain, desa, pemeriksaan] = await Promise.all([
    daftarSemuaDomain(),
    daftarDesaSuperAdmin(),
    daftarPemeriksaanDomain(),
  ]);

  const desaById = new Map(desa.map((item) => [item.id, item]));
  // Tautan "Hubungkan domain" dari daftar desa / form tambah desa membawa `?desa=ID`
  // agar dialog langsung terbuka dengan desa yang benar terpilih.
  const desaAwal = Number.isInteger(desaDiminta) ? desaById.get(desaDiminta) : undefined;
  const dnsById = new Map(pemeriksaan.dns.map((item) => [item.domainId, item]));
  const sslById = new Map(pemeriksaan.ssl.map((item) => [item.domainId, item]));

  const rows: BarisDomain[] = [...domain]
    .map((item) => {
      const pemilik = desaById.get(item.villageId);
      return {
        id: item.id,
        villageId: item.villageId,
        villageName: pemilik?.name ?? `Desa #${item.villageId}`,
        domain: item.domain,
        isPrimary: item.isPrimary,
        dns: dnsById.get(item.id) ?? DNS_BELUM_DIPERIKSA,
        ssl: sslById.get(item.id) ?? SSL_BELUM_DIPERIKSA,
      };
    })
    .sort(
      (a, b) =>
        a.villageName.localeCompare(b.villageName, "id") ||
        Number(b.isPrimary) - Number(a.isPrimary) ||
        a.domain.localeCompare(b.domain, "id"),
    );

  const opsiDesa = [...desa]
    .sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "", "id"))
    .map((item) => ({ value: String(item.id), label: item.name ?? `Desa #${item.id}` }));

  const bermasalah = rows.filter((row) => cocokFilter(row, "bermasalah")).length;
  const jumlah = Object.fromEntries(
    FILTER_DOMAIN.map((kunci) => [kunci, rows.filter((row) => cocokFilter(row, kunci)).length]),
  ) as Record<FilterDomain, number>;
  const dnsNormal = rows.filter((row) => row.dns.status === "normal").length;
  const sslAktif = rows.filter((row) => row.ssl.status === "aktif").length;

  const punyaDomain = new Set(rows.map((row) => row.villageId));
  const tanpaDomain = desa
    .filter((item) => !punyaDomain.has(item.id) && !item.purgedAt)
    .sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "", "id"));

  // Kelompokkan per desa agar domain utama dan alias terbaca sebagai satu unit.
  const tersaring = rows.filter((row) => cocokFilter(row, filter));
  const kelompok = new Map<number, BarisDomain[]>();
  for (const row of tersaring) {
    kelompok.set(row.villageId, [...(kelompok.get(row.villageId) ?? []), row]);
  }

  const hrefFilter = (kunci: FilterDomain) =>
    kunci === "semua" ? "/super-admin/domain" : `/super-admin/domain?status=${kunci}`;

  return (
    <div className="space-y-6">
      <PlatformPageHeader path="/super-admin/domain" />

      <SaStatStrip
        items={[
          {
            label: "Domain terdaftar",
            nilai: formatNumber(rows.length),
            catatan: `${formatNumber(punyaDomain.size)} desa terhubung`,
            ikon: Globe,
            nada: "biru",
            href: "/super-admin/domain",
          },
          {
            label: "DNS normal",
            nilai: `${formatNumber(dnsNormal)}/${formatNumber(rows.length)}`,
            ikon: Network,
            nada: "langit",
            progres: rows.length > 0 ? (dnsNormal / rows.length) * 100 : 0,
          },
          {
            label: "SSL aktif",
            nilai: `${formatNumber(sslAktif)}/${formatNumber(rows.length)}`,
            catatan:
              jumlah["segera-expired"] > 0
                ? `${formatNumber(jumlah["segera-expired"])} segera expired`
                : undefined,
            ikon: Lock,
            nada: "hijau",
            progres: rows.length > 0 ? (sslAktif / rows.length) * 100 : 0,
          },
          {
            label: "Perlu tindakan",
            nilai: formatNumber(bermasalah + tanpaDomain.length),
            catatan: `${formatNumber(bermasalah)} bermasalah · ${formatNumber(tanpaDomain.length)} desa tanpa domain`,
            ikon: ShieldAlert,
            nada: bermasalah > 0 ? "merah" : tanpaDomain.length > 0 ? "kuning" : "abu",
            href: bermasalah > 0 ? hrefFilter("bermasalah") : undefined,
          },
        ]}
        label="Ringkasan domain"
      />

      {tanpaDomain.length > 0 ? (
        <section
          aria-label="Desa tanpa domain"
          className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-amber-900">
                {formatNumber(tanpaDomain.length)} desa belum punya domain
              </p>
              <p className="mt-0.5 text-sm text-amber-800">
                Situs publiknya belum bisa diakses. Klik nama desa untuk langsung menghubungkan
                domain.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {tanpaDomain.slice(0, 6).map((item) => (
              <Link
                className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:border-amber-500 hover:bg-amber-100"
                href={`/super-admin/domain?desa=${item.id}`}
                key={item.id}
              >
                <Plus aria-hidden="true" className="h-3 w-3" />
                {item.name ?? `Desa #${item.id}`}
              </Link>
            ))}
            {tanpaDomain.length > 6 ? (
              <span className="self-center text-xs text-amber-800">
                +{formatNumber(tanpaDomain.length - 6)} lainnya
              </span>
            ) : null}
          </div>
        </section>
      ) : null}

      <SaPanel
        aksi={
          <>
            <TombolPeriksaDomain
              aksi={periksaSemuaDomainStateAction}
              konfirmasi="Periksa DNS dan SSL seluruh domain terdaftar? Proses ini dapat memerlukan waktu."
              label="Periksa semua"
            />
            <FormDialog
              aksi={tambahDomainAction}
              deskripsi="Domain pertama sebuah desa otomatis menjadi domain utama."
              bukaAwal={Boolean(desaAwal)}
              judul={
                desaAwal
                  ? `Tambah domain untuk ${desaAwal.name ?? `Desa #${desaAwal.id}`}`
                  : "Tambah domain"
              }
              label="Tambah domain"
              labelSimpan="Tambah domain"
              tutupHref={desaAwal ? "/super-admin/domain" : undefined}
            >
              <FormField
                defaultValue={desaAwal ? String(desaAwal.id) : ""}
                kind="select"
                label="Desa"
                name="villageId"
                options={[{ value: "", label: "Pilih desa", disabled: true }, ...opsiDesa]}
                required
              />
              <FormField
                autoComplete="off"
                helpText="Masukkan hostname saja, tanpa http:// atau https://."
                label="Domain"
                maxLength={253}
                name="domain"
                placeholder="contoh: sukamaju.go.id"
                required
              />
            </FormDialog>
          </>
        }
        ikon={Globe}
        judul="Daftar domain"
        keterangan={
          rows.length === 0
            ? "Belum ada domain terdaftar."
            : `${formatNumber(rows.length)} domain terdaftar${
                bermasalah > 0 ? ` · ${formatNumber(bermasalah)} bermasalah` : ""
              }`
        }
        rapat
      >
        {rows.length === 0 ? (
          <div className="p-5">
            <EmptyState
              description="Belum ada domain desa yang terdaftar. Tambah domain pertama lewat tombol di atas."
              title="Belum ada domain"
            />
          </div>
        ) : (
          <>
            <div className="border-b border-slate-100 px-5 py-4">
              <SaChips
                items={FILTER_DOMAIN.filter(
                  (kunci) => kunci === "semua" || kunci === filter || jumlah[kunci] > 0,
                ).map((kunci) => ({
                  href: hrefFilter(kunci),
                  label: LABEL_FILTER[kunci],
                  jumlah: jumlah[kunci],
                  aktif: filter === kunci,
                }))}
                label="Saring"
              />
            </div>
            {tersaring.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  action={
                    <Link
                      className="text-sm font-semibold text-blue-700 hover:underline"
                      href="/super-admin/domain"
                    >
                      Tampilkan semua domain
                    </Link>
                  }
                  description={`Tidak ada domain dengan status "${LABEL_FILTER[filter]}".`}
                  title="Semua beres"
                />
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {[...kelompok.entries()].map(([villageId, daftar]) => {
                  const namaDesa = daftar[0]?.villageName ?? `Desa #${villageId}`;
                  return (
                    <li className="px-5 py-4" key={villageId}>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <SaInisial nama={namaDesa} />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900">{namaDesa}</p>
                            <p className="text-xs text-slate-500">
                              {formatNumber(daftar.length)} domain
                            </p>
                          </div>
                        </div>
                        <Link
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                          href={`/super-admin/domain?desa=${villageId}`}
                        >
                          <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                          Alias
                        </Link>
                      </div>
                      <ul className="grid gap-2">
                        {daftar.map((row) => {
                          const waktu = terakhirDiperiksa(row.dns, row.ssl);
                          return (
                            <li
                              className={`grid gap-3 rounded-xl border border-l-4 border-slate-200 bg-white p-3.5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center ${nadaBaris(row)}`}
                              key={row.id}
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <a
                                    className="inline-flex min-w-0 items-center gap-1 truncate font-semibold text-slate-900 hover:text-blue-700"
                                    href={`https://${row.domain}`}
                                    rel="noreferrer"
                                    target="_blank"
                                  >
                                    {row.domain}
                                    <ExternalLink
                                      aria-hidden="true"
                                      className="h-3 w-3 shrink-0 text-slate-400"
                                    />
                                  </a>
                                  {row.isPrimary ? (
                                    <StatusBadge tone="success">Utama</StatusBadge>
                                  ) : (
                                    <StatusBadge tone="neutral">Alias</StatusBadge>
                                  )}
                                </div>
                                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                  <Clock aria-hidden="true" className="h-3 w-3" />
                                  {waktu === "—" ? "Belum pernah diperiksa" : `Diperiksa ${waktu}`}
                                </p>
                              </div>
                              <div className="min-w-0">
                                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                  DNS
                                </p>
                                <StatusBadge tone={toneDns(row.dns.status)}>
                                  {LABEL_STATUS_DNS[row.dns.status]}
                                </StatusBadge>
                                {row.dns.error ? (
                                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                                    {row.dns.error}
                                  </p>
                                ) : null}
                              </div>
                              <div className="min-w-0">
                                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                  SSL
                                </p>
                                <StatusBadge tone={toneSsl(row.ssl.status)}>
                                  {LABEL_STATUS_SSL[row.ssl.status]}
                                </StatusBadge>
                                {row.ssl.validTo || row.ssl.error ? (
                                  <div className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-500">
                                    {row.ssl.validTo ? (
                                      <p>Berlaku s.d. {formatTanggal(row.ssl.validTo)}</p>
                                    ) : null}
                                    {row.ssl.error ? <p>{row.ssl.error}</p> : null}
                                  </div>
                                ) : null}
                              </div>
                              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                                <TombolPeriksaDomain
                                  aksi={periksaUlangDomainStateAction.bind(null, row.id)}
                                  konfirmasi={`Periksa ulang DNS dan SSL untuk ${row.domain}?`}
                                />
                                {row.isPrimary ? null : (
                                  <>
                                    <form action={jadikanUtamaFormAction.bind(null, row.villageId)}>
                                      <input name="domainId" type="hidden" value={row.id} />
                                      <ConfirmSubmit
                                        message={`Jadikan ${row.domain} sebagai domain utama ${row.villageName}? Domain utama saat ini akan menjadi alias.`}
                                        size="sm"
                                        variant="ghost"
                                      >
                                        Jadikan utama
                                      </ConfirmSubmit>
                                    </form>
                                    <DialogHapus
                                      aksi={hapusDomainAction.bind(null, row.villageId)}
                                      id={String(row.id)}
                                      judul="Hapus domain?"
                                      keterangan={`Domain ${row.domain} milik ${row.villageName} akan dihapus permanen.`}
                                    />
                                  </>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </SaPanel>

      <p className="flex items-center gap-2 text-xs text-slate-500">
        <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-emerald-500" />
        Strip hijau berarti DNS dan SSL sehat; kuning berarti SSL segera expired; merah perlu
        diperbaiki.
      </p>
    </div>
  );
}
