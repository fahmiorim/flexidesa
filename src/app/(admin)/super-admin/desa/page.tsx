import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/components/ui/table";
import { daftarPenetapanPaketPlatform } from "@/features/multi-desa/application/paket-langganan-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { hariMenujuPurge, statusRetensi } from "@/features/multi-desa/domain/lifecycle-tenant";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { formatNumber } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Desa",
  robots: { index: false, follow: false },
};

export default async function SuperAdminDesaPage() {
  await pastikanSuperAdmin();

  const [desa, penetapanPaket] = await Promise.all([
    daftarDesaSuperAdmin(),
    daftarPenetapanPaketPlatform(),
  ]);
  const paketPerDesa = new Map(
    penetapanPaket.map((item) => [item.villageId, item.planName ?? item.planSlug]),
  );

  return (
    <>
      <PlatformPageHeader
        actions={
          <ButtonLink href="/super-admin/desa/tambah" variant="primary">
            Tambah desa
          </ButtonLink>
        }
        path="/super-admin/desa"
      />
      <PlatformCard flush>
        {desa.length === 0 ? (
          <EmptyState
            action={
              <ButtonLink href="/super-admin/desa/tambah" variant="primary">
                Tambah desa pertama
              </ButtonLink>
            }
            description="Belum ada desa yang terdaftar di platform ini."
            title="Belum ada desa"
          />
        ) : (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell>Desa</HeaderCell>
                  <HeaderCell>Domain utama</HeaderCell>
                  <HeaderCell>Status</HeaderCell>
                  <HeaderCell numeric>Pengguna</HeaderCell>
                  <HeaderCell>Tema</HeaderCell>
                  <HeaderCell>Paket</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {desa.map((item) => {
                  const retensi = statusRetensi(item);
                  const hari = hariMenujuPurge(item);
                  return (
                    <Row key={item.id}>
                      <Cell strong>
                        <Link href={`/super-admin/desa/${item.id}`}>{item.name ?? "—"}</Link>
                        <br />
                        <span className="form-help">
                          {item.code ?? "tanpa kode"}
                          {item.slug ? ` · ${item.slug}` : ""}
                        </span>
                      </Cell>
                      <Cell>{item.domain ?? "—"}</Cell>
                      <Cell>
                        <StatusBadge tone={item.active ? "success" : "warning"}>
                          {item.active ? "Aktif" : "Nonaktif"}
                        </StatusBadge>
                        {retensi === "masa-tenggang" && hari !== null ? (
                          <span className="form-help">
                            <br />
                            Purge dalam {formatNumber(hari)} hari
                          </span>
                        ) : null}
                        {retensi === "siap-purge" ? (
                          <span className="form-help">
                            <br />
                            Siap purge
                          </span>
                        ) : null}
                        {retensi === "sudah-purge" ? (
                          <span className="form-help">
                            <br />
                            Sudah di-purge
                          </span>
                        ) : null}
                      </Cell>
                      <Cell numeric>{formatNumber(item.pengguna)}</Cell>
                      <Cell>{item.temaNama ?? "—"}</Cell>
                      <Cell>{paketPerDesa.get(item.id) ?? "—"}</Cell>
                    </Row>
                  );
                })}
              </TBody>
            </Table>
          </TableScroll>
        )}
      </PlatformCard>
    </>
  );
}
