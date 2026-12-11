import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  daftarPaketSiapKatalog,
  daftarTemplateWebsite,
} from "@/features/multi-desa/application/template-website-use-cases";
import {
  LABEL_KATEGORI_TEMPLATE,
  LABEL_STATUS_TEMPLATE,
  type KategoriTemplate,
  type StatusTemplate,
} from "@/features/multi-desa/domain/template-website";
import { KartuPaketSiap } from "@/features/multi-desa/presentation/aksi-template";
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
import { formatNumber } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import { tambahPaketKatalogAction } from "./actions";

export const metadata: Metadata = {
  title: "Tema",
  robots: { index: false, follow: false },
};

const TONE_STATUS: Record<StatusTemplate, "success" | "warning" | "neutral"> = {
  published: "success",
  draft: "warning",
  archived: "neutral",
};

export default async function SuperAdminTemaPage() {
  await pastikanSuperAdmin();

  const [templates, paketSiap] = await Promise.all([
    daftarTemplateWebsite(),
    daftarPaketSiapKatalog(),
  ]);

  return (
    <>
      <PlatformPageHeader
        actions={
          <ButtonLink href="/super-admin/tema/baru" variant="primary">
            + Tambah tema
          </ButtonLink>
        }
        path="/super-admin/tema"
      />

      {paketSiap.length > 0 ? (
        <PlatformCard
          description="Paket tema sudah ter-deploy di aplikasi tetapi belum masuk katalog. Nama, deskripsi, dan warna diambil dari paketnya."
          title="Paket siap ditambahkan"
        >
          <ul className="grid gap-3">
            {paketSiap.map((paket) => (
              <KartuPaketSiap aksi={tambahPaketKatalogAction} key={paket.paket} paket={paket} />
            ))}
          </ul>
        </PlatformCard>
      ) : null}

      <PlatformCard description="Katalog tema website desa." title="Katalog tema">
        {templates.length > 0 ? (
          <>
            <TableScroll frame>
              <Table>
                <THead>
                  <Row>
                    <HeaderCell scope="col">Nama</HeaderCell>
                    <HeaderCell scope="col">Slug</HeaderCell>
                    <HeaderCell scope="col">Kategori</HeaderCell>
                    <HeaderCell scope="col">Status</HeaderCell>
                    <HeaderCell scope="col">Versi</HeaderCell>
                    <HeaderCell scope="col" numeric>
                      Desa memakai
                    </HeaderCell>
                    <HeaderCell scope="col" numeric>
                      Tertinggal
                    </HeaderCell>
                  </Row>
                </THead>
                <TBody>
                  {templates.map((item) => (
                    <Row key={item.id}>
                      <Cell strong>
                        <Link href={`/super-admin/tema/${item.id}`}>{item.name}</Link>
                      </Cell>
                      <Cell>
                        <code>{item.slug}</code>
                      </Cell>
                      <Cell>
                        {LABEL_KATEGORI_TEMPLATE[item.category as KategoriTemplate] ??
                          item.category}
                      </Cell>
                      <Cell>
                        <StatusBadge tone={TONE_STATUS[item.status]}>
                          {LABEL_STATUS_TEMPLATE[item.status]}
                        </StatusBadge>
                      </Cell>
                      <Cell>v{item.version}</Cell>
                      <Cell numeric>{formatNumber(item.jumlahTenant)}</Cell>
                      <Cell numeric>
                        {item.jumlahTertinggal > 0 ? formatNumber(item.jumlahTertinggal) : "—"}
                      </Cell>
                    </Row>
                  ))}
                </TBody>
              </Table>
            </TableScroll>
            <p className="text-xs text-slate-500">
              Menampilkan {formatNumber(templates.length)} tema.
            </p>
          </>
        ) : (
          <EmptyState
            action={
              <ButtonLink href="/super-admin/tema/baru" variant="primary">
                Tambah tema
              </ButtonLink>
            }
            description="Paket tema yang sudah dikodekan dan di-deploy muncul di bagian Paket siap ditambahkan. Tambahkan dari sana, lalu terbitkan agar desa dapat memilihnya."
            title="Belum ada tema"
          />
        )}
      </PlatformCard>
    </>
  );
}
