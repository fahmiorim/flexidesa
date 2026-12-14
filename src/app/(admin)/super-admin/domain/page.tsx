import type { Metadata } from "next";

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
  Cell,
  HeaderCell,
  Row,
  Table,
  TableScroll,
  TBody,
  THead,
} from "@/features/multi-desa/presentation/platform-table";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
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

/** Pemeriksaan terakhir dari DNS atau SSL, mana pun yang lebih baru. */
function terakhirDiperiksa(dns: DataDns, ssl: DataSsl): string {
  const waktu = Math.max(dns.checkedAt?.getTime() ?? 0, ssl.checkedAt?.getTime() ?? 0);
  return waktu > 0 ? formatTanggal(new Date(waktu)) : "—";
}

export default async function SuperAdminDomainPage({
  searchParams,
}: {
  searchParams?: Promise<{ desa?: string | string[] }>;
} = {}) {
  await pastikanSuperAdmin();
  const parameter = (await searchParams) ?? {};
  const desaDiminta = Number(Array.isArray(parameter.desa) ? parameter.desa[0] : parameter.desa);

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

  const bermasalah = rows.filter(
    (row) => row.dns.status === "bermasalah" || row.ssl.status === "bermasalah",
  ).length;

  return (
    <>
      <PlatformPageHeader path="/super-admin/domain" />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <p className="text-sm text-slate-600">
          {rows.length === 0
            ? "Belum ada domain terdaftar."
            : `${formatNumber(rows.length)} domain terdaftar${
                bermasalah > 0 ? ` · ${formatNumber(bermasalah)} bermasalah` : ""
              }`}
        </p>
        <div className="flex flex-wrap items-center gap-2">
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
        </div>
      </div>

      <PlatformCard flush title="Daftar domain">
        {rows.length === 0 ? (
          <EmptyState
            description="Belum ada domain desa yang terdaftar. Tambah domain pertama lewat tombol di atas."
            title="Belum ada domain"
          />
        ) : (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell>Desa</HeaderCell>
                  <HeaderCell>Domain</HeaderCell>
                  <HeaderCell>Utama</HeaderCell>
                  <HeaderCell>Status DNS</HeaderCell>
                  <HeaderCell>Status SSL</HeaderCell>
                  <HeaderCell>Terakhir diperiksa</HeaderCell>
                  <HeaderCell>Aksi</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {rows.map((row) => (
                  <Row key={row.id}>
                    <Cell>{row.villageName}</Cell>
                    <Cell strong className="whitespace-nowrap">
                      {row.domain}
                    </Cell>
                    <Cell>
                      {row.isPrimary ? (
                        <StatusBadge tone="success">Utama</StatusBadge>
                      ) : (
                        <StatusBadge tone="neutral">Alias</StatusBadge>
                      )}
                    </Cell>
                    <Cell>
                      <StatusBadge tone={toneDns(row.dns.status)}>
                        {LABEL_STATUS_DNS[row.dns.status]}
                      </StatusBadge>
                      {row.dns.error ? (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                          {row.dns.error}
                        </p>
                      ) : null}
                    </Cell>
                    <Cell>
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
                    </Cell>
                    <Cell className="whitespace-nowrap">{terakhirDiperiksa(row.dns, row.ssl)}</Cell>
                    <Cell>
                      <div className="flex items-center gap-2 whitespace-nowrap">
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
                    </Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        )}
      </PlatformCard>
    </>
  );
}
