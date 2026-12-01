import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";
import { CardGrid } from "@/components/ui/card";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { DefinitionItem, DefinitionList } from "@/components/ui/definition-list";
import { StatCard, StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { statusLifecycleDesa } from "@/features/multi-desa/application/lifecycle-desa-use-cases";
import { daftarTemplateWebsite } from "@/features/multi-desa/application/template-website-use-cases";
import { ambilDetailTenantBerdasarkanSlug } from "@/features/multi-desa/application/tenant-detail-use-cases";
import {
  alasanTidakBolehPurge,
  type StatusRetensi,
} from "@/features/multi-desa/domain/lifecycle-tenant";
import type { HasilEkspor } from "@/features/multi-desa/infrastructure/lifecycle-tenant-repository";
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
import { ResetAksesAdmin } from "@/features/multi-desa/presentation/reset-akses-admin-tenant";
import { createIdleActionState } from "@/lib/action-state";
import { isAppError } from "@/lib/errors";
import { formatNumber, formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../../guard";
import {
  eksporDataAction,
  gantiTemaDesaAction,
  masukSebagaiAdminFormAction,
  purgeAction,
  resetAdminAction,
  ubahKuotaAction,
  ubahProfilDesaAction,
  ubahStatusAction,
} from "../actions";

export const metadata: Metadata = {
  title: "Detail desa",
  robots: { index: false, follow: false },
};

const LABEL_RETENSI: Record<StatusRetensi, string> = {
  aktif: "Aktif",
  "masa-tenggang": "Masa tenggang",
  "siap-purge": "Siap purge",
  "sudah-purge": "Sudah di-purge",
};

/** Slug desa: huruf kecil, angka, dan tanda hubung — sama seperti validasi use case. */
const FORMAT_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Props = { params: Promise<{ slug: string }> };

export default async function SuperAdminDetailDesaPage({ params }: Props) {
  await pastikanSuperAdmin();

  const { slug } = await params;
  if (!FORMAT_SLUG.test(slug)) notFound();

  const data = await ambilDetailTenantBerdasarkanSlug(slug).catch((error) => {
    if (isAppError(error) && error.code === "NOT_FOUND") return null;
    throw error;
  });
  if (!data) notFound();

  const { desa, domain, paket, pengguna, audit } = data;
  const villageId = desa.id;
  const [lifecycle, template] = await Promise.all([
    statusLifecycleDesa(villageId).catch((error) => {
      if (isAppError(error) && error.code === "NOT_FOUND") return null;
      throw error;
    }),
    // Daftar tema untuk dialog ganti tema; halaman tetap tampil bila gagal dimuat.
    daftarTemplateWebsite().catch(() => null),
  ]);

  if (!lifecycle) notFound();

  const temaTerbit = (template ?? []).filter((item) => item.status === "published");
  const temaAktif = temaTerbit.find((item) => item.slug === desa.tema) ?? null;
  const alasanPurge = alasanTidakBolehPurge(desa, {
    adaEksporBerlaku: lifecycle.adaEksporBerlaku,
  });

  return (
    <>
      <PlatformPageHeader
        actions={
          desa.domain ? (
            <ButtonLink
              href={`https://${desa.domain}`}
              rel="noreferrer"
              target="_blank"
              variant="secondary"
            >
              Lihat situs publik
            </ButtonLink>
          ) : null
        }
        backHref="/super-admin/desa"
        backLabel="Desa"
        judul={desa.name ?? `Desa ${desa.slug ?? ""}`}
        path={`/super-admin/desa/${desa.slug ?? slug}`}
      />

      <StatGrid ariaLabel="Ringkasan data desa" className="mb-5" columns={3}>
        <StatCard
          icon="♙"
          label="Pengguna"
          note="akun terdaftar"
          tone="biru"
          value={formatNumber(desa.pengguna)}
        />
        <StatCard
          icon="▦"
          label="Penduduk"
          note="jiwa terdata"
          tone="hijau"
          value={formatNumber(desa.penduduk)}
        />
        <StatCard
          icon="✉"
          label="Jenis surat"
          note="jenis layanan surat"
          tone="ungu"
          value={formatNumber(desa.jenisSurat)}
        />
      </StatGrid>

      <CardGrid columns={2}>
        <PlatformCard title="Profil desa">
          <DefinitionList>
            <DefinitionItem label="Nama desa">{desa.name ?? "—"}</DefinitionItem>
            <DefinitionItem label="Slug">{desa.slug ?? "—"}</DefinitionItem>
            <DefinitionItem label="Kode desa">{desa.code ?? "—"}</DefinitionItem>
            <DefinitionItem label="Kecamatan">{desa.district ?? "—"}</DefinitionItem>
            <DefinitionItem label="Kabupaten">{desa.regency ?? "—"}</DefinitionItem>
            <DefinitionItem label="Terdaftar">{formatTanggal(desa.createdAt)}</DefinitionItem>
          </DefinitionList>
          <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4">
            <DialogFormTenant
              aksi={ubahProfilDesaAction}
              deskripsi="Nama, kecamatan, dan kabupaten desa. Slug, kode desa, dan domain tidak diubah di sini."
              judul="Ubah profil desa"
              labelPemicu="Ubah profil"
              labelSubmit="Simpan profil"
              stateAwal={createIdleActionState<{ name: string }>()}
            >
              <input type="hidden" name="villageId" value={villageId} />
              <label className="grid gap-1.5">
                <span className="text-sm font-medium text-slate-700">Nama desa</span>
                <input
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  defaultValue={desa.name ?? ""}
                  name="name"
                  required
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-medium text-slate-700">Kecamatan</span>
                <input
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  defaultValue={desa.district ?? ""}
                  name="district"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-medium text-slate-700">Kabupaten</span>
                <input
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  defaultValue={desa.regency ?? ""}
                  name="regency"
                />
              </label>
            </DialogFormTenant>
          </div>
        </PlatformCard>

        <PlatformCard title="Layanan">
          <DefinitionList>
            <DefinitionItem label="Domain utama">
              {desa.domain ? (
                <a
                  className="font-medium text-blue-700 hover:text-blue-800 hover:underline"
                  href={`https://${desa.domain}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  {desa.domain}
                </a>
              ) : (
                "—"
              )}
            </DefinitionItem>
            <DefinitionItem label="Tema aktif">
              {desa.temaNama ? `${desa.temaNama} (v${desa.temaVersi ?? "?"})` : "—"}
            </DefinitionItem>
            <DefinitionItem label="Paket">
              {paket ? `${paket.nama ?? paket.slug} (v${paket.versi ?? "?"})` : "—"}
            </DefinitionItem>
            <DefinitionItem label="Status">
              <StatusBadge tone={desa.active ? "success" : "warning"}>
                {desa.active ? "Aktif" : "Nonaktif"}
              </StatusBadge>{" "}
              {LABEL_RETENSI[data.statusRetensi]}
            </DefinitionItem>
          </DefinitionList>
          <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4">
            {temaTerbit.length > 0 ? (
              <DialogFormTenant
                aksi={gantiTemaDesaAction}
                deskripsi={
                  temaAktif
                    ? `Tema aktif saat ini: ${temaAktif.name} (v${temaAktif.version}). Situs publik desa langsung memakai token tema yang dipilih.`
                    : "Desa ini belum memakai tema. Situs publik desa langsung memakai token tema yang dipilih."
                }
                judul="Ganti tema desa"
                labelPemicu="Ganti tema"
                labelSubmit="Terapkan tema"
                stateAwal={createIdleActionState<{ villageId: number; templateId: number }>()}
              >
                <input type="hidden" name="villageId" value={villageId} />
                <label className="grid gap-1.5">
                  <span className="text-sm font-medium text-slate-700">Tema</span>
                  <select
                    className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    defaultValue={temaAktif ? String(temaAktif.id) : ""}
                    name="templateId"
                    required
                  >
                    <option value="" disabled>
                      — Pilih tema —
                    </option>
                    {temaTerbit.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} (v{item.version})
                      </option>
                    ))}
                  </select>
                </label>
              </DialogFormTenant>
            ) : (
              <p className="text-xs text-slate-500">Belum ada tema terbit yang dapat diterapkan.</p>
            )}
          </div>
        </PlatformCard>
      </CardGrid>

      <CardGrid columns={2}>
        <PlatformCard title="Status & kuota">
          <DefinitionList>
            <DefinitionItem label="Status operasional">
              {desa.active ? "Aktif" : "Nonaktif"}
            </DefinitionItem>
            <DefinitionItem label="Kuota media">
              {desa.kuotaMediaMb === null ? "Tanpa batas" : `${formatNumber(desa.kuotaMediaMb)} MB`}
            </DefinitionItem>
          </DefinitionList>
          <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4">
            <DialogFormTenant
              aksi={ubahStatusAction}
              konfirmasi={
                desa.active
                  ? "Nonaktifkan desa ini? Masa tenggang retensi 90 hari akan dimulai dan layanan publik desa dapat terdampak."
                  : undefined
              }
              deskripsi="Menonaktifkan desa memulai masa tenggang retensi 90 hari; mengaktifkan kembali meresetnya."
              judul="Ubah status desa"
              labelPemicu="Ubah status"
              labelSubmit="Simpan status"
              stateAwal={createIdleActionState<{ active: boolean }>()}
            >
              <input type="hidden" name="villageId" value={villageId} />
              <label className="grid gap-1.5">
                <span className="text-sm font-medium text-slate-700">Status desa</span>
                <select
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  defaultValue={String(desa.active)}
                  name="active"
                >
                  <option value="true">Aktif</option>
                  <option value="false">Nonaktif</option>
                </select>
              </label>
            </DialogFormTenant>
            <DialogFormTenant
              aksi={ubahKuotaAction}
              deskripsi="Kuota membatasi total berkas media yang dapat diunggah desa."
              judul="Ubah kuota media"
              labelPemicu="Ubah kuota"
              labelSubmit="Simpan kuota"
              stateAwal={createIdleActionState<{ kuotaMediaMb: number | null }>()}
            >
              <input type="hidden" name="villageId" value={villageId} />
              <label className="grid gap-1.5">
                <span className="text-sm font-medium text-slate-700">Kuota media (MB)</span>
                <input
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  defaultValue={desa.kuotaMediaMb ?? ""}
                  min={1}
                  name="kuotaMediaMb"
                  placeholder="Kosongkan untuk tanpa batas"
                  type="number"
                />
              </label>
            </DialogFormTenant>
          </div>
        </PlatformCard>

        <PlatformCard title="Akses administrator">
          <ResetAksesAdmin aksi={resetAdminAction} villageId={villageId} />
          <form action={masukSebagaiAdminFormAction} className="mt-4">
            <input type="hidden" name="villageId" value={villageId} />
            <ConfirmSubmit
              message="Masuk sebagai administrator desa ini? Sesi super admin akan beralih ke admin desa sampai keluar dari impersonasi."
              variant="secondary"
            >
              Masuk sebagai admin desa
            </ConfirmSubmit>
            <span className="mt-2 block text-xs text-slate-500">
              Dipakai untuk membantu desa dari dalam akun administratornya.
            </span>
          </form>
        </PlatformCard>
      </CardGrid>

      <PlatformCard
        actions={
          <ButtonLink href="/super-admin/domain" variant="secondary">
            Kelola domain
          </ButtonLink>
        }
        title="Domain"
      >
        {domain.length === 0 ? (
          <p className="text-xs text-slate-500">Desa ini belum punya domain alias.</p>
        ) : (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell>Domain</HeaderCell>
                  <HeaderCell>Peran</HeaderCell>
                  <HeaderCell>Dibuat</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {domain.map((item) => (
                  <Row key={item.id}>
                    <Cell strong>
                      <a
                        className="font-medium text-blue-700 hover:text-blue-800 hover:underline"
                        href={`https://${item.domain}`}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {item.domain}
                      </a>
                    </Cell>
                    <Cell>
                      {item.isPrimary ? (
                        <StatusBadge tone="success">Utama</StatusBadge>
                      ) : (
                        <StatusBadge tone="neutral">Alias</StatusBadge>
                      )}
                    </Cell>
                    <Cell>{formatTanggal(item.createdAt)}</Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        )}
      </PlatformCard>

      <PlatformCard
        actions={
          <ButtonLink href="/super-admin/pengguna" variant="secondary">
            Kelola pengguna
          </ButtonLink>
        }
        title="Pengguna desa"
      >
        {pengguna.length === 0 ? (
          <p className="text-xs text-slate-500">Desa ini belum punya pengguna.</p>
        ) : (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell>Nama</HeaderCell>
                  <HeaderCell>Username</HeaderCell>
                  <HeaderCell>Peran</HeaderCell>
                  <HeaderCell>Status</HeaderCell>
                  <HeaderCell numeric>Sesi aktif</HeaderCell>
                  <HeaderCell>Login terakhir</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {pengguna.map((item) => (
                  <Row key={item.id}>
                    <Cell strong>{item.name}</Cell>
                    <Cell>{item.username ?? item.email}</Cell>
                    <Cell>{item.roleName ?? "—"}</Cell>
                    <Cell>
                      <StatusBadge tone={item.active ? "success" : "warning"}>
                        {item.active ? "Aktif" : "Nonaktif"}
                      </StatusBadge>
                    </Cell>
                    <Cell numeric>{formatNumber(item.sesiAktif)}</Cell>
                    <Cell>{formatTanggal(item.lastLoginAt)}</Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        )}
      </PlatformCard>

      <CardGrid columns={2}>
        <PlatformCard title="Retensi & data">
          <DefinitionList>
            <DefinitionItem label="Status retensi">
              {LABEL_RETENSI[lifecycle.status]}
            </DefinitionItem>
            <DefinitionItem label="Nonaktif sejak">
              {formatTanggal(lifecycle.nonaktifSejak)}
            </DefinitionItem>
            <DefinitionItem label="Purge dalam">
              {lifecycle.hariMenujuPurge === null
                ? "—"
                : `${formatNumber(lifecycle.hariMenujuPurge)} hari`}
            </DefinitionItem>
            <DefinitionItem label="Ekspor berlaku">
              {lifecycle.adaEksporBerlaku ? "Ya" : "Belum ada"}
            </DefinitionItem>
          </DefinitionList>

          <div className="mt-5 border-t border-slate-200 pt-5">
            <h3 className="font-semibold text-slate-900">Ekspor data</h3>
            <p className="mt-1 text-xs text-slate-500">
              Ekspor wajib dibuat sebelum purge dan berlaku 30 hari. Berkas tidak memuat sandi atau
              token.
            </p>
            <div className="mt-3">
              <DialogFormTenant
                aksi={eksporDataAction}
                deskripsi="Seluruh data desa diekspor ke berkas JSON."
                judul="Ekspor data desa"
                labelPemicu="Buat ekspor data"
                labelSubmit="Buat ekspor"
                nonaktif={lifecycle.status === "sudah-purge"}
                stateAwal={createIdleActionState<HasilEkspor>()}
                tutupSetelahSukses={false}
              >
                <input type="hidden" name="villageId" value={villageId} />
              </DialogFormTenant>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
            <h3 className="font-semibold text-red-700">Purge permanen</h3>
            <p className="mt-1 text-xs text-slate-500">
              Menghapus seluruh data desa dan media. Yang tersisa hanya tombstone desa/domain,
              statistik agregat, catatan ekspor, dan audit log. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="mt-3">
              {lifecycle.status === "sudah-purge" ? (
                <p
                  className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
                  role="status"
                >
                  Data desa ini sudah di-purge
                  {lifecycle.purgedAt ? ` pada ${formatTanggal(lifecycle.purgedAt)}` : ""}.
                </p>
              ) : alasanPurge ? (
                <p className="text-xs text-slate-500">{alasanPurge}</p>
              ) : (
                <DialogFormTenant
                  aksi={purgeAction}
                  deskripsi="Data desa, pengguna, penduduk, dan media akan dihapus permanen. Tindakan ini tidak dapat dibatalkan."
                  judul="Purge data desa"
                  kelasPemicu="inline-flex min-h-9 items-center justify-center rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  kelasSubmit="inline-flex min-h-10 items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  labelPemicu="Purge data desa"
                  labelPending="Mem-purge..."
                  labelSubmit="Purge permanen"
                  stateAwal={createIdleActionState<{
                    jumlahBarisDihapus: number;
                    tabelDiproses: number;
                    mediaDihapus: boolean;
                  }>()}
                  tutupSetelahSukses={false}
                >
                  <input type="hidden" name="villageId" value={villageId} />
                  <label className="grid gap-1.5">
                    <span className="text-sm font-medium text-slate-700">
                      Ketik slug desa: {desa.slug ?? "—"}
                    </span>
                    <input
                      autoComplete="off"
                      className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                      name="konfirmasi"
                      placeholder={desa.slug ?? ""}
                      required
                    />
                  </label>
                </DialogFormTenant>
              )}
            </div>
          </div>
        </PlatformCard>

        <PlatformCard
          actions={
            <ButtonLink href="/super-admin/audit" variant="secondary">
              Lihat semua
            </ButtonLink>
          }
          title="Aktivitas terakhir"
        >
          {audit.rows.length === 0 ? (
            <p className="text-xs text-slate-500">Belum ada aktivitas tercatat untuk desa ini.</p>
          ) : (
            <TableScroll>
              <Table>
                <THead>
                  <Row>
                    <HeaderCell>Waktu</HeaderCell>
                    <HeaderCell>Peristiwa</HeaderCell>
                    <HeaderCell>Aktor</HeaderCell>
                  </Row>
                </THead>
                <TBody>
                  {audit.rows.slice(0, 5).map((item) => (
                    <Row key={item.id}>
                      <Cell>{formatTanggal(item.createdAt)}</Cell>
                      <Cell>{item.event}</Cell>
                      <Cell>{item.actorName ?? "—"}</Cell>
                    </Row>
                  ))}
                </TBody>
              </Table>
            </TableScroll>
          )}
        </PlatformCard>
      </CardGrid>
    </>
  );
}
