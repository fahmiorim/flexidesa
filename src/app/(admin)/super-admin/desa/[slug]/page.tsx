import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { FormField } from "@/components/ui/form-field";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  statusLifecycleDesa,
  type HasilEkspor,
} from "@/features/multi-desa/application/lifecycle-desa-use-cases";
import { daftarTemaPlatform } from "@/features/multi-desa/application/tema-use-cases";
import { ambilDetailTenantBerdasarkanSlug } from "@/features/multi-desa/application/tenant-detail-use-cases";
import {
  alasanTidakBolehPurge,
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
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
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

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 py-2 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="min-w-0 text-right font-medium text-slate-800">{children}</dd>
    </div>
  );
}

function Bagian({
  judul,
  aksi,
  children,
}: {
  judul: string;
  aksi?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mt-8 border-t border-slate-200 pt-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-900">{judul}</h2>
        {aksi}
      </div>
      {children}
    </section>
  );
}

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
  const [lifecycle, daftarTema] = await Promise.all([
    statusLifecycleDesa(villageId).catch((error) => {
      if (isAppError(error) && error.code === "NOT_FOUND") return null;
      throw error;
    }),
    // Daftar tema untuk dialog ganti tema; halaman tetap tampil bila gagal dimuat.
    daftarTemaPlatform().catch(() => null),
  ]);

  if (!lifecycle) notFound();

  const temaTersedia = daftarTema ?? [];
  const temaAktif = temaTersedia.find((item) => item.slug === desa.tema) ?? null;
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

      <dl className="grid gap-x-10 sm:grid-cols-2">
        <Info label="Domain">
          {desa.domain ? (
            <a
              className="text-blue-700 hover:text-blue-800 hover:underline"
              href={`https://${desa.domain}`}
              rel="noreferrer"
              target="_blank"
            >
              {desa.domain}
            </a>
          ) : (
            "—"
          )}
        </Info>
        <Info label="Status">
          <StatusBadge tone={desa.active ? "success" : "warning"}>
            {desa.active ? "Aktif" : "Nonaktif"}
          </StatusBadge>
          {data.statusRetensi === "aktif" ? null : ` · ${LABEL_RETENSI[data.statusRetensi]}`}
        </Info>
        <Info label="Tema">{desa.temaNama ?? "—"}</Info>
        <Info label="Paket">
          {paket ? `${paket.nama ?? paket.slug} (v${paket.versi ?? "?"})` : "—"}
        </Info>
        <Info label="Kuota media">
          {desa.kuotaMediaMb === null ? "Tanpa batas" : `${formatNumber(desa.kuotaMediaMb)} MB`}
        </Info>
        <Info label="Kode desa">{desa.code ?? "—"}</Info>
        <Info label="Kecamatan">{desa.district ?? "—"}</Info>
        <Info label="Kabupaten">{desa.regency ?? "—"}</Info>
        <Info label="Pengguna / penduduk">
          {formatNumber(desa.pengguna)} akun · {formatNumber(desa.penduduk)} jiwa
        </Info>
        <Info label="Jenis surat / terdaftar">
          {formatNumber(desa.jenisSurat)} jenis · {formatTanggal(desa.createdAt)}
        </Info>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        <DialogFormTenant
          aksi={ubahProfilDesaAction}
          deskripsi="Nama, kecamatan, dan kabupaten desa. Slug, kode desa, dan domain tidak diubah di sini."
          judul="Ubah profil desa"
          labelPemicu="Ubah profil"
          labelSubmit="Simpan profil"
          stateAwal={createIdleActionState<{ name: string }>()}
        >
          <input type="hidden" name="villageId" value={villageId} />
          <FormField defaultValue={desa.name ?? ""} label="Nama desa" name="name" required />
          <FormField defaultValue={desa.district ?? ""} label="Kecamatan" name="district" />
          <FormField defaultValue={desa.regency ?? ""} label="Kabupaten" name="regency" />
        </DialogFormTenant>

        {temaTersedia.length > 0 ? (
          <DialogFormTenant
            aksi={gantiTemaDesaAction}
            deskripsi={
              temaAktif
                ? `Tema aktif saat ini: ${temaAktif.nama}. Situs publik desa langsung memakai tema ini.`
                : "Desa ini belum memakai tema. Pilih satu tema dari folder tema aplikasi."
            }
            judul="Ganti tema desa"
            labelPemicu="Ganti tema"
            labelSubmit="Terapkan tema"
            stateAwal={createIdleActionState<{ villageId: number; slug: string }>()}
          >
            <input type="hidden" name="villageId" value={villageId} />
            <FormField
              defaultValue={temaAktif?.slug ?? ""}
              kind="select"
              label="Tema"
              name="slug"
              options={[
                { value: "", label: "— Pilih tema —", disabled: true },
                ...temaTersedia.map((item) => ({ value: item.slug, label: item.nama })),
              ]}
              required
            />
          </DialogFormTenant>
        ) : (
          <p className="self-center text-xs text-slate-500">
            Belum ada tema di folder tema aplikasi.
          </p>
        )}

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
          <FormField
            defaultValue={String(desa.active)}
            kind="select"
            label="Status desa"
            name="active"
            options={[
              { value: "true", label: "Aktif" },
              { value: "false", label: "Nonaktif" },
            ]}
          />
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
          <FormField
            defaultValue={desa.kuotaMediaMb ?? ""}
            label="Kuota media (MB)"
            min={1}
            name="kuotaMediaMb"
            placeholder="Kosongkan untuk tanpa batas"
            type="number"
          />
        </DialogFormTenant>

        <a
          className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          href="#akses"
        >
          Akses administrator
        </a>
      </div>

      <Bagian
        aksi={
          <ButtonLink href="/super-admin/pengguna" variant="secondary">
            Kelola pengguna
          </ButtonLink>
        }
        judul={`Pengguna desa (${formatNumber(pengguna.length)})`}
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
      </Bagian>

      <Bagian
        aksi={
          <ButtonLink href="/super-admin/domain" variant="secondary">
            Kelola domain
          </ButtonLink>
        }
        judul={`Domain (${formatNumber(domain.length)})`}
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
      </Bagian>

      <section className="mt-8 border-t border-slate-200 pt-6" id="akses">
        <h2 className="mb-3 text-base font-semibold text-slate-900">Akses administrator</h2>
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
      </section>

      <Bagian judul="Retensi & data">
        <dl className="grid gap-x-10 sm:grid-cols-2">
          <Info label="Status retensi">{LABEL_RETENSI[lifecycle.status]}</Info>
          <Info label="Nonaktif sejak">{formatTanggal(lifecycle.nonaktifSejak)}</Info>
          <Info label="Purge dalam">
            {lifecycle.hariMenujuPurge === null
              ? "—"
              : `${formatNumber(lifecycle.hariMenujuPurge)} hari`}
          </Info>
          <Info label="Ekspor berlaku">{lifecycle.adaEksporBerlaku ? "Ya" : "Belum ada"}</Info>
        </dl>

        <div className="mt-4 flex flex-wrap gap-2">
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

          {lifecycle.status === "sudah-purge" ? null : alasanPurge ? (
            <p className="self-center text-xs text-slate-500">{alasanPurge}</p>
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
              <FormField
                autoComplete="off"
                label="Ketik slug desa"
                helpText={desa.slug ?? "—"}
                name="konfirmasi"
                placeholder={desa.slug ?? ""}
                required
              />
            </DialogFormTenant>
          )}
        </div>
      </Bagian>

      <Bagian
        aksi={
          <ButtonLink href="/super-admin/audit" variant="secondary">
            Lihat semua
          </ButtonLink>
        }
        judul="Aktivitas terakhir"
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
      </Bagian>
    </>
  );
}
