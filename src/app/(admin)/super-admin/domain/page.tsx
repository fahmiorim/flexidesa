import type { Metadata } from "next";

import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { DialogHapus } from "@/components/ui/dialog-hapus";
import { EmptyState } from "@/components/ui/empty-state";
import { FormDialog } from "@/components/ui/form-dialog";
import { FormField } from "@/components/ui/form-field";
import { StatusBadge } from "@/components/ui/status-badge";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/features/multi-desa/presentation/platform-table";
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
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import {
  hapusDomainAction,
  jadikanUtamaFormAction,
  periksaSemuaDomainFormAction,
  periksaUlangDomainFormAction,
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

export default async function SuperAdminDomainPage() {
  await pastikanSuperAdmin();

  const [domain, desa, pemeriksaan] = await Promise.all([
    daftarSemuaDomain(),
    daftarDesaSuperAdmin(),
    daftarPemeriksaanDomain(),
  ]);

  const desaById = new Map(desa.map((item) => [item.id, item]));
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

  return (
    <>
      <PlatformPageHeader path="/super-admin/domain" />

      <div className="flex flex-wrap items-center gap-2">
        <form action={periksaSemuaDomainFormAction}>
          <ConfirmSubmit
            message="Periksa DNS dan SSL seluruh domain terdaftar? Proses ini dapat memerlukan waktu."
            variant="secondary"
          >
            Periksa semua
          </ConfirmSubmit>
        </form>
        <FormDialog
          aksi={tambahDomainAction}
          deskripsi="Domain pertama sebuah desa otomatis menjadi domain utama."
          judul="Tambah domain"
          label="Tambah domain"
          labelSimpan="Tambah domain"
        >
          <FormField
            defaultValue=""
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

      <PlatformCard flush>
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
                    <Cell strong>{row.domain}</Cell>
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
                        <>
                          <br />
                          <small>{row.dns.error}</small>
                        </>
                      ) : null}
                    </Cell>
                    <Cell>
                      <StatusBadge tone={toneSsl(row.ssl.status)}>
                        {LABEL_STATUS_SSL[row.ssl.status]}
                      </StatusBadge>
                      {row.ssl.validTo ? (
                        <>
                          <br />
                          <small>Berlaku s.d. {formatTanggal(row.ssl.validTo)}</small>
                        </>
                      ) : null}
                      {row.ssl.error ? (
                        <>
                          <br />
                          <small>{row.ssl.error}</small>
                        </>
                      ) : null}
                    </Cell>
                    <Cell>{terakhirDiperiksa(row.dns, row.ssl)}</Cell>
                    <Cell>
                      <div className="flex flex-wrap items-center gap-2">
                        <form action={periksaUlangDomainFormAction.bind(null, row.id)}>
                          <ConfirmSubmit
                            message={`Periksa ulang DNS dan SSL untuk ${row.domain}?`}
                            size="sm"
                            variant="secondary"
                          >
                            Periksa ulang
                          </ConfirmSubmit>
                        </form>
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
