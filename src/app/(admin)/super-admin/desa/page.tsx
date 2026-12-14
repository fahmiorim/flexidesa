import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SearchToolbar } from "@/components/ui/search-toolbar";
import { StatusBadge } from "@/components/ui/status-badge";
import { daftarPenetapanPaketPlatform } from "@/features/multi-desa/application/paket-langganan-use-cases";
import { ambilDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { daftarTemaPlatform } from "@/features/multi-desa/application/tema-use-cases";
import {
  hariMenujuPurge,
  statusRetensi,
  type StatusRetensi,
} from "@/features/multi-desa/domain/lifecycle-tenant";
import { DialogFormTenant } from "@/features/multi-desa/presentation/dialog-form-tenant";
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
import { createIdleActionState } from "@/lib/action-state";
import { formatNumber } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import {
  eksporDataAction,
  masukSebagaiAdminFormAction,
  purgeAction,
  resetAdminAction,
  simpanKelolaDesaAction,
} from "./actions";
import { PanelKelolaDesa } from "./panel-kelola-desa";

export const metadata: Metadata = {
  title: "Desa",
  robots: { index: false, follow: false },
};

/**
 * Alasan tombol Hapus tidak bisa dipakai, atau `null` bila desa boleh di-purge
 * dari daftar. Syarat ekspor berlaku tidak bisa diperiksa dari daftar (butuh
 * status lifecycle per desa) — pemeriksaan itu tetap jalan di server saat
 * purge dikirim, dan galatnya tampil di dialog.
 */
function alasanHapusDesa(retensi: StatusRetensi, hari: number | null): string | null {
  if (retensi === "siap-purge") return null;
  if (retensi === "sudah-purge") return "Data desa ini sudah di-purge.";
  if (retensi === "aktif") {
    return "Nonaktifkan desa dan tunggu masa tenggang 90 hari sebelum purge.";
  }
  if (hari === null) {
    return "Desa ini tidak memiliki penanda waktu nonaktif. Aktifkan lalu nonaktifkan kembali agar masa tenggang tercatat.";
  }
  return `Masa tenggang belum selesai: ${formatNumber(hari)} hari lagi sebelum data boleh di-purge.`;
}

export default async function SuperAdminDesaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  await pastikanSuperAdmin();

  const params = await searchParams;
  const kataKunci = params.q?.trim() ?? "";

  const [data, penetapanPaket, tema] = await Promise.all([
    ambilDesaSuperAdmin({ page: params.page, search: kataKunci }),
    daftarPenetapanPaketPlatform(),
    daftarTemaPlatform().catch(() => []),
  ]);
  const desa = data.rows;
  const adaCari = kataKunci.length > 0;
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
        <div className="border-b border-slate-200 p-5">
          <SearchToolbar
            action="/super-admin/desa"
            resetHref={adaCari ? "/super-admin/desa" : undefined}
            search={{
              name: "q",
              label: "Cari desa",
              placeholder: "Nama, slug, kode, domain, kecamatan, atau kabupaten...",
              defaultValue: kataKunci,
              maxLength: 120,
            }}
          />
          <p className="text-xs text-slate-500">
            {formatNumber(data.total)} desa · halaman {formatNumber(data.page)}/
            {formatNumber(data.pageCount)}
          </p>
        </div>
        {desa.length === 0 ? (
          adaCari ? (
            <EmptyState
              action={
                <ButtonLink href="/super-admin/desa" variant="secondary">
                  Bersihkan pencarian
                </ButtonLink>
              }
              description={`Tidak ada desa yang cocok dengan "${kataKunci}".`}
              title="Tidak ada hasil"
            />
          ) : (
            <EmptyState
              action={
                <ButtonLink href="/super-admin/desa/tambah" variant="primary">
                  Tambah desa pertama
                </ButtonLink>
              }
              description="Belum ada desa yang terdaftar di platform ini."
              title="Belum ada desa"
            />
          )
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
                  <HeaderCell>Aksi</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {desa.map((item) => {
                  const retensi = statusRetensi(item);
                  const hari = hariMenujuPurge(item);
                  const alasanHapus = alasanHapusDesa(retensi, hari);
                  return (
                    <Row key={item.id}>
                      <Cell strong>
                        {item.name ?? "—"}
                        <br />
                        <span className="text-xs text-slate-500">
                          {item.code ?? "tanpa kode"}
                          {item.slug ? ` · ${item.slug}` : ""}
                        </span>
                      </Cell>
                      <Cell>
                        {item.domain ? (
                          <a
                            className="font-medium text-blue-700 hover:text-blue-800 hover:underline"
                            href={`https://${item.domain}`}
                            rel="noreferrer"
                            target="_blank"
                          >
                            {item.domain}
                          </a>
                        ) : retensi === "sudah-purge" ? (
                          "—"
                        ) : (
                          <Link
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-dashed border-blue-300 bg-blue-50/60 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:border-blue-500 hover:bg-blue-100"
                            href={`/super-admin/domain?desa=${item.id}`}
                          >
                            + Hubungkan domain
                          </Link>
                        )}
                      </Cell>
                      <Cell>
                        <StatusBadge tone={item.active ? "success" : "warning"}>
                          {item.active ? "Aktif" : "Nonaktif"}
                        </StatusBadge>
                        {retensi === "masa-tenggang" && hari !== null ? (
                          <span className="text-xs text-slate-500">
                            <br />
                            Purge dalam {formatNumber(hari)} hari
                          </span>
                        ) : null}
                        {retensi === "siap-purge" ? (
                          <span className="text-xs text-slate-500">
                            <br />
                            Siap purge
                          </span>
                        ) : null}
                        {retensi === "sudah-purge" ? (
                          <span className="text-xs text-slate-500">
                            <br />
                            Sudah di-purge
                          </span>
                        ) : null}
                      </Cell>
                      <Cell numeric>{formatNumber(item.pengguna)}</Cell>
                      <Cell>
                        {item.temaNama ? (
                          item.temaNama
                        ) : retensi === "sudah-purge" ? (
                          "—"
                        ) : (
                          <Link
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-dashed border-blue-300 bg-blue-50/60 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:border-blue-500 hover:bg-blue-100"
                            href={`/super-admin/tema?desa=${item.id}`}
                          >
                            + Pilih tema
                          </Link>
                        )}
                      </Cell>
                      <Cell>{paketPerDesa.get(item.id) ?? "—"}</Cell>
                      <Cell>
                        <div className="flex flex-wrap items-center gap-2">
                          <PanelKelolaDesa
                            aksi={{
                              ekspor: eksporDataAction,
                              reset: resetAdminAction,
                              simpan: simpanKelolaDesaAction,
                            }}
                            desa={item}
                            masukSebagaiAdmin={masukSebagaiAdminFormAction}
                            tema={tema}
                          />
                          {alasanHapus === null ? (
                            <DialogFormTenant
                              aksi={purgeAction}
                              deskripsi="Data desa, pengguna, penduduk, dan media akan dihapus permanen. Tindakan ini tidak dapat dibatalkan."
                              judul="Purge data desa"
                              kelasPemicu="inline-flex min-h-8 items-center justify-center rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                              kelasSubmit="inline-flex min-h-10 items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                              labelPemicu="Hapus"
                              labelPending="Mem-purge..."
                              labelSubmit="Purge permanen"
                              stateAwal={createIdleActionState<{
                                jumlahBarisDihapus: number;
                                tabelDiproses: number;
                                mediaDihapus: boolean;
                              }>()}
                              tutupSetelahSukses={false}
                            >
                              <input type="hidden" name="villageId" value={item.id} />
                              <label className="grid gap-1.5">
                                <span className="text-sm font-medium text-slate-700">
                                  Ketik slug desa: {item.slug ?? "—"}
                                </span>
                                <input
                                  autoComplete="off"
                                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                  name="konfirmasi"
                                  placeholder={item.slug ?? ""}
                                  required
                                />
                              </label>
                            </DialogFormTenant>
                          ) : (
                            <Button disabled size="sm" title={alasanHapus} variant="danger">
                              Hapus
                            </Button>
                          )}
                        </div>
                      </Cell>
                    </Row>
                  );
                })}
              </TBody>
            </Table>
          </TableScroll>
        )}
        {desa.length > 0 ? (
          <div className="border-t border-slate-200 p-5">
            <Pagination
              hrefBase="/super-admin/desa"
              hrefQuery={kataKunci ? `q=${encodeURIComponent(kataKunci)}` : undefined}
              page={data.page}
              pageCount={data.pageCount}
              summary={
                <span>
                  {formatNumber(data.total)} desa · halaman {formatNumber(data.page)}/
                  {formatNumber(data.pageCount)}
                </span>
              }
            />
          </div>
        ) : null}
      </PlatformCard>
    </>
  );
}
