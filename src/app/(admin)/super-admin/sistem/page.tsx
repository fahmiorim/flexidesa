import type { Metadata } from "next";

import { Alert } from "@/components/ui/alert";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { DefinitionItem, DefinitionList } from "@/components/ui/definition-list";
import { EmptyState } from "@/components/ui/empty-state";
import { FormField } from "@/components/ui/form-field";
import { SecondaryText } from "@/components/ui/secondary-text";
import { StatCard, StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { daftarBackupTerjadwal } from "@/features/multi-desa/application/backup-jadwal-use-cases";
import { ambilInfoServer } from "@/features/multi-desa/application/info-server-use-cases";
import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { daftarPemeriksaanDomain } from "@/features/multi-desa/application/pemantauan-domain-use-cases";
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
import { MAX_RESTORE_BYTES } from "@/features/pengaturan/database/domain/database";
import { formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Sistem",
  robots: { index: false, follow: false },
};

const angka = new Intl.NumberFormat("id-ID");
const batasMb = Math.round(MAX_RESTORE_BYTES / (1024 * 1024));

/** Ukuran berkas ringkas: MB bila cukup besar, KB bila masih kecil. */
function formatUkuran(ukuranByte: number): string {
  if (ukuranByte >= 1024 * 1024) return `${(ukuranByte / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(ukuranByte / 1024))} KB`;
}

/** Memori ringkas: GB bila cukup besar, MB bila masih kecil. */
function formatMemori(byte: number): string {
  if (byte >= 1024 ** 3) return `${angka.format(Math.round((byte / 1024 ** 3) * 10) / 10)} GB`;
  return `${angka.format(Math.round((byte / (1024 * 1024)) * 10) / 10)} MB`;
}

/** Durasi ringkas: "3 hari 2 jam", "5 jam 12 mnt", "45 dtk". */
function formatDurasi(detik: number): string {
  const hari = Math.floor(detik / 86400);
  const jam = Math.floor((detik % 86400) / 3600);
  const menit = Math.floor((detik % 3600) / 60);
  if (hari > 0) return `${angka.format(hari)} hari ${angka.format(jam)} jam`;
  if (jam > 0) return `${angka.format(jam)} jam ${angka.format(menit)} mnt`;
  if (menit > 0) return `${angka.format(menit)} mnt`;
  return `${angka.format(detik)} dtk`;
}

/** Nada pemakaian: hijau di bawah 75%, oranye sampai 90%, merah di atasnya. */
function tonePemakaian(persenTerpakai: number): "hijau" | "oranye" | "merah" {
  if (persenTerpakai >= 90) return "merah";
  if (persenTerpakai >= 75) return "oranye";
  return "hijau";
}

/** Pemeriksaan SSL/DNS terbaru dari cache; `null` bila belum pernah ada. */
function pemeriksaanTerakhir(
  ssl: readonly { checkedAt: Date }[],
  dns: readonly { checkedAt: Date }[],
): Date | null {
  let terakhir: Date | null = null;
  for (const item of [...ssl, ...dns]) {
    if (!terakhir || item.checkedAt.getTime() > terakhir.getTime()) {
      terakhir = item.checkedAt;
    }
  }
  return terakhir;
}

/**
 * Kesehatan teknis platform, info runtime server, dan backup/pemulihan basis
 * data.
 *
 * Halaman ini hanya membaca status dan memakai API yang sudah ada: unduhan
 * lewat `/api/database/backup`, pemulihan lewat `/api/database/restore`
 * (keduanya memeriksa Super Admin di server). Restore mengganti seluruh basis
 * data — semua desa — sehingga form wajib dicentang konfirmasinya dan
 * dikonfirmasi sekali lagi sebelum dikirim.
 */
export default async function SuperAdminSistemPage({
  searchParams,
}: {
  searchParams: Promise<{ restored?: string }>;
}) {
  await pastikanSuperAdmin();
  const { restored } = await searchParams;
  const [kesehatan, server, backup, pemeriksaan] = await Promise.all([
    ambilKesehatanPlatform(),
    ambilInfoServer(),
    daftarBackupTerjadwal(),
    daftarPemeriksaanDomain(),
  ]);

  const terakhir = pemeriksaanTerakhir(pemeriksaan.ssl, pemeriksaan.dns);
  const totalDomain = kesehatan.domain.total;

  const catatanSsl =
    kesehatan.domain.sslBermasalah > 0
      ? `${angka.format(kesehatan.domain.sslBermasalah)} bermasalah`
      : kesehatan.domain.sslSegeraExpired > 0
        ? `${angka.format(kesehatan.domain.sslSegeraExpired)} segera kedaluwarsa`
        : kesehatan.domain.sslBelumDiperiksa > 0
          ? `${angka.format(kesehatan.domain.sslBelumDiperiksa)} belum diperiksa`
          : "Semua aktif";
  const toneSsl =
    kesehatan.domain.sslBermasalah > 0
      ? "merah"
      : kesehatan.domain.sslSegeraExpired > 0
        ? "oranye"
        : "hijau";

  const catatanDns =
    kesehatan.domain.dnsBermasalah > 0
      ? `${angka.format(kesehatan.domain.dnsBermasalah)} bermasalah`
      : kesehatan.domain.dnsBelumDiperiksa > 0
        ? `${angka.format(kesehatan.domain.dnsBelumDiperiksa)} belum diperiksa`
        : "Semua normal";
  const toneDns = kesehatan.domain.dnsBermasalah > 0 ? "merah" : "hijau";

  const catatanTenant =
    kesehatan.tenant.siapPurge > 0
      ? `${angka.format(kesehatan.tenant.siapPurge)} siap dihapus`
      : kesehatan.tenant.tanpaDomain > 0
        ? `${angka.format(kesehatan.tenant.tanpaDomain)} tanpa domain`
        : kesehatan.tenant.tanpaTema > 0
          ? `${angka.format(kesehatan.tenant.tanpaTema)} tanpa tema`
          : "Semua siap";
  const toneTenant =
    kesehatan.tenant.siapPurge > 0 ||
    kesehatan.tenant.tanpaDomain > 0 ||
    kesehatan.tenant.tanpaTema > 0
      ? "oranye"
      : "hijau";

  return (
    <>
      <PlatformPageHeader path="/super-admin/sistem" />

      {restored === "1" ? (
        <Alert variant="info">
          Restore selesai dan verifikasi tabel inti lulus. Seluruh sesi pengguna mengikuti data
          hasil restore.
        </Alert>
      ) : null}

      <PlatformCard
        description="Kondisi basis data, sertifikat SSL, DNS, dan kesiapan tenant. Angka SSL/DNS berasal dari cache pemeriksaan terakhir, bukan pemantauan waktu nyata."
        title="Kesehatan sistem"
      >
        <StatGrid ariaLabel="Ringkasan kesehatan" className="mb-5" columns={4}>
          <StatCard
            label="Basis data"
            note={
              kesehatan.basisData.terhubung
                ? `Latensi ${angka.format(kesehatan.basisData.latensiMs ?? 0)} ms`
                : (kesehatan.basisData.error ?? "Tidak dapat terhubung")
            }
            tone={kesehatan.basisData.terhubung ? "hijau" : "merah"}
            value={
              <StatusBadge tone={kesehatan.basisData.terhubung ? "success" : "danger"}>
                {kesehatan.basisData.terhubung ? "Terhubung" : "Terputus"}
              </StatusBadge>
            }
          />
          <StatCard
            label="Sertifikat SSL"
            note={catatanSsl}
            tone={toneSsl}
            value={`${angka.format(kesehatan.domain.sslAktif)}/${angka.format(totalDomain)}`}
          />
          <StatCard
            label="Status DNS"
            note={catatanDns}
            tone={toneDns}
            value={`${angka.format(kesehatan.domain.dnsNormal)}/${angka.format(totalDomain)}`}
          />
          <StatCard
            label="Kesiapan tenant"
            note={catatanTenant}
            tone={toneTenant}
            value={`${angka.format(kesehatan.tenant.aktif)}/${angka.format(kesehatan.tenant.total)}`}
          />
        </StatGrid>

        <p className="text-xs text-slate-500">
          Pemeriksaan SSL/DNS terakhir:{" "}
          {terakhir ? formatTanggal(terakhir) : "Belum pernah diperiksa"}
        </p>

        <h3 className="mb-3 mt-6 font-semibold text-slate-900">Perlu perhatian</h3>
        {kesehatan.perhatian.length > 0 ? (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell scope="col">Temuan</HeaderCell>
                  <HeaderCell scope="col">Aksi</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {kesehatan.perhatian.map((item) => (
                  <Row key={item.kunci}>
                    <Cell>
                      <strong>{item.judul}</strong>
                      <SecondaryText>{item.keterangan}</SecondaryText>
                    </Cell>
                    <Cell>
                      <ButtonLink href={item.href} variant="secondary">
                        {item.aksi}
                      </ButtonLink>
                    </Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        ) : (
          <EmptyState
            description="Semua pemeriksaan yang tersedia dalam kondisi baik."
            title="Tidak ada temuan"
          />
        )}
      </PlatformCard>

      <PlatformCard
        description="Kondisi runtime proses server yang melayani platform saat ini. Angka dibaca langsung dari proses, bukan dari basis data."
        title="Server"
      >
        <StatGrid ariaLabel="Info server" className="mb-5" columns={4}>
          <StatCard
            label="Memori server"
            note={`${angka.format(server.memori.persenTerpakai)}% terpakai · ${formatMemori(server.memori.bebasByte)} bebas`}
            progress={server.memori.persenTerpakai}
            tone={tonePemakaian(server.memori.persenTerpakai)}
            value={`${formatMemori(server.memori.terpakaiByte)} dari ${formatMemori(server.memori.totalByte)}`}
          />
          <StatCard
            label="Heap Node.js"
            note={`${angka.format(server.heap.persenTerpakai)}% dari heap yang dialokasikan`}
            progress={server.heap.persenTerpakai}
            tone={tonePemakaian(server.heap.persenTerpakai)}
            value={`${formatMemori(server.heap.terpakaiByte)} dari ${formatMemori(server.heap.totalByte)}`}
          />
          <StatCard
            label="Uptime proses"
            note="Sejak proses server terakhir dimulai"
            tone="hijau"
            value={formatDurasi(server.uptimeDetik)}
          />
          <StatCard
            label="CPU"
            note="Inti logis tersedia untuk proses"
            tone="biru"
            value={`${angka.format(server.cpu)} inti`}
          />
        </StatGrid>
        <DefinitionList>
          <DefinitionItem label="Node.js">{server.node}</DefinitionItem>
          <DefinitionItem label="Sistem operasi">
            {`${server.sistemOperasi} ${server.rilisSistemOperasi}`}
          </DefinitionItem>
          <DefinitionItem label="Arsitektur">{server.arsitektur}</DefinitionItem>
        </DefinitionList>
      </PlatformCard>

      <PlatformCard
        description="Berkas berisi seluruh basis data platform, termasuk data semua desa. Simpan di tempat aman dan jangan dibagikan."
        title="Unduh backup"
      >
        <p className="text-sm text-slate-600">
          Unduhan dibuat saat tautan dibuka dan tercatat pada audit trail platform.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <ButtonLink href="/api/database/backup" variant="secondary">
            Unduh SQL.GZ
          </ButtonLink>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Format SQL.GZ paling kecil dan paling cepat diunggah ke halaman restore di bawah.
        </p>
      </PlatformCard>

      <PlatformCard title="Restore basis data">
        <Alert variant="error">
          Perhatian: restore menimpa data berjalan untuk <strong>semua desa</strong>, bukan hanya
          satu tenant. Buat backup terbaru dan pastikan berkas berasal dari platform ini sebelum
          melanjutkan.
        </Alert>

        <form
          action="/api/database/restore"
          className="mt-4 grid grid-cols-1 gap-4"
          encType="multipart/form-data"
          method="post"
        >
          {/*
            Urutan field disengaja: route restore membaca `konfirmasi` sebelum
            bagian berkas tiba (busboy memproses sesuai urutan kirim), sehingga
            checkbox wajib berada sebelum input berkas.
          */}
          <FormField
            id="konfirmasi"
            kind="checkbox"
            label="Saya memahami restore mengganti seluruh basis data dan memengaruhi semua desa."
            name="konfirmasi"
            required
            value="1"
          />
          <FormField
            accept=".sql,.sql.gz"
            helpText={`Hanya .sql atau .sql.gz, maksimum ${batasMb} MB.`}
            id="berkas"
            kind="file"
            label="Berkas backup"
            name="berkas"
            required
          />
          <div className="flex flex-wrap items-center gap-2">
            <ConfirmSubmit
              message="Restore mengganti seluruh basis data dan memengaruhi semua desa. Lanjutkan?"
              pendingLabel="Memulihkan basis data..."
              variant="danger"
            >
              Jalankan restore
            </ConfirmSubmit>
          </div>
        </form>

        <p className="mt-4 text-xs text-slate-500">
          Berkas tanpa konfirmasi, berformat lain, atau melebihi batas ditolak server sebelum data
          diubah. Setelah restore, server memverifikasi tabel inti dan menulis audit trail.
        </p>
      </PlatformCard>

      <PlatformCard
        description="Backup otomatis harian ke storage/backups/ melalui systemd timer; berkas lebih tua dari 7 hari dihapus otomatis."
        title="Backup terjadwal"
      >
        {backup.length > 0 ? (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell scope="col">Nama berkas</HeaderCell>
                  <HeaderCell scope="col">Ukuran</HeaderCell>
                  <HeaderCell scope="col">Dibuat pada</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {backup.map((item) => (
                  <Row key={item.nama}>
                    <Cell strong>
                      <code>{item.nama}</code>
                    </Cell>
                    <Cell>{formatUkuran(item.ukuranByte)}</Cell>
                    <Cell>{formatTanggal(item.dibuatPada)}</Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        ) : (
          <EmptyState
            description="Belum ada berkas backup terjadwal. Pastikan timer flexidesa-backup.timer aktif di server (lihat deploy/systemd/)."
            title="Belum ada backup terjadwal"
          />
        )}
      </PlatformCard>
    </>
  );
}
