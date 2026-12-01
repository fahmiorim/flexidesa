import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/features/multi-desa/presentation/platform-table";
import { daftarPenetapanPaketPlatform } from "@/features/multi-desa/application/paket-langganan-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  hariMenujuPurge,
  statusRetensi,
  type StatusRetensi,
} from "@/features/multi-desa/domain/lifecycle-tenant";
import { DialogFormTenant } from "@/features/multi-desa/presentation/dialog-form-tenant";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { createIdleActionState } from "@/lib/action-state";
import { formatNumber } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import { purgeAction, ubahProfilDesaAction } from "./actions";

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
                      <Cell>
                        <div className="ui-toolbar-actions">
                          <DialogFormTenant
                            aksi={ubahProfilDesaAction}
                            deskripsi="Nama, kecamatan, dan kabupaten desa. Slug, kode desa, dan domain tidak diubah di sini."
                            judul="Ubah profil desa"
                            kelasPemicu="button button-secondary button-sm"
                            labelPemicu="Ubah"
                            labelSubmit="Simpan profil"
                            stateAwal={createIdleActionState<{ name: string }>()}
                          >
                            <input type="hidden" name="villageId" value={item.id} />
                            <label className="form-field">
                              <span className="form-label">Nama desa</span>
                              <input
                                className="form-input"
                                defaultValue={item.name ?? ""}
                                name="name"
                                required
                              />
                            </label>
                            <label className="form-field">
                              <span className="form-label">Kecamatan</span>
                              <input
                                className="form-input"
                                defaultValue={item.district ?? ""}
                                name="district"
                              />
                            </label>
                            <label className="form-field">
                              <span className="form-label">Kabupaten</span>
                              <input
                                className="form-input"
                                defaultValue={item.regency ?? ""}
                                name="regency"
                              />
                            </label>
                          </DialogFormTenant>
                          {alasanHapus === null ? (
                            <DialogFormTenant
                              aksi={purgeAction}
                              deskripsi="Data desa, pengguna, penduduk, dan media akan dihapus permanen. Tindakan ini tidak dapat dibatalkan."
                              judul="Purge data desa"
                              kelasPemicu="button button-danger button-sm"
                              kelasSubmit="button button-danger"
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
                              <label className="form-field">
                                <span className="form-label">
                                  Ketik slug desa: {item.slug ?? "—"}
                                </span>
                                <input
                                  autoComplete="off"
                                  className="form-input"
                                  name="konfirmasi"
                                  placeholder={item.slug ?? ""}
                                  required
                                />
                              </label>
                            </DialogFormTenant>
                          ) : (
                            <button
                              className="button button-danger button-sm"
                              disabled
                              title={alasanHapus}
                              type="button"
                            >
                              Hapus
                            </button>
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
      </PlatformCard>
    </>
  );
}
