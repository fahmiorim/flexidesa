import type { Metadata } from "next";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { FormField } from "@/components/ui/form-field";
import { daftarBackupTerjadwal } from "@/features/multi-desa/application/backup-jadwal-use-cases";
import {
  PlatformCard,
  PlatformEmpty,
  PlatformPageHeader,
} from "@/features/multi-desa/presentation/platform-ui";
import { MAX_RESTORE_BYTES } from "@/features/pengaturan/database/domain/database";

import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Backup & Restore",
  robots: { index: false, follow: false },
};

const batasMb = Math.round(MAX_RESTORE_BYTES / (1024 * 1024));

/**
 * Operasi manual backup/restore basis data platform.
 *
 * Halaman ini tidak menjalankan dump sendiri: unduhan memakai
 * `/api/database/backup` dan pemulihan memakai `/api/database/restore`, yang
 * sama-sama memeriksa Super Admin di server. Karena restore mengganti seluruh
 * basis data (semua desa), konfirmasi wajib dicentang sebelum berkas dikirim
 * dan diperiksa ulang di server.
 *
 * Penjadwalan, retensi berkas, dan riwayat job sengaja belum ada sampai
 * kebijakan operasional disetujui.
 */
export default async function SuperAdminBackupPage({
  searchParams,
}: {
  searchParams: Promise<{ restored?: string }>;
}) {
  await pastikanSuperAdmin();
  const { restored } = await searchParams;
  const backupTerjadwal = await daftarBackupTerjadwal();

  return (
    <>
      <PlatformPageHeader path="/super-admin/backup" />

      {restored === "1" ? (
        <Alert variant="info">
          Restore selesai dan verifikasi tabel inti lulus. Seluruh sesi pengguna mengikuti data
          hasil restore.
        </Alert>
      ) : null}

      <PlatformCard
        description="Berkas berisi seluruh basis data platform, termasuk data semua desa. Simpan di tempat aman dan jangan dibagikan."
        title="Unduh backup"
      >
        <p>
          Unduhan dibuat saat tautan dibuka. Proses selesai ditandai dengan berkas terunduh dan
          tercatat pada audit trail platform.
        </p>
        <div className="ui-page-actions">
          <ButtonLink variant="secondary" href="/api/database/backup">
            Unduh SQL.GZ
          </ButtonLink>
        </div>
        <p className="form-help">
          Format SQL.GZ paling kecil dan paling cepat diunggah ke halaman restore di bawah.
        </p>
      </PlatformCard>

      <PlatformCard
        description="Restore mengganti seluruh basis data yang sedang dipakai aplikasi."
        title="Pulihkan dari berkas"
      >
        <Alert variant="error">
          Perhatian: restore menimpa data berjalan untuk <strong>semua desa</strong>, bukan hanya
          satu tenant. Buat backup terbaru dan pastikan berkas berasal dari platform ini sebelum
          melanjutkan.
        </Alert>

        <form
          action="/api/database/restore"
          className="ui-form-grid"
          encType="multipart/form-data"
          method="post"
        >
          <FormField
            accept=".sql,.sql.gz"
            containerClassName="form-field-full"
            helpText={`Hanya .sql atau .sql.gz, maksimum ${batasMb} MB.`}
            id="berkas"
            kind="file"
            label="Berkas backup"
            name="berkas"
            required
          />
          <FormField
            containerClassName="form-field-full"
            id="konfirmasi"
            kind="checkbox"
            label="Saya memahami restore mengganti seluruh basis data dan memengaruhi semua desa."
            name="konfirmasi"
            required
            value="1"
          />

          <div className="ui-page-actions">
            <Button type="submit" variant="secondary">
              Jalankan restore
            </Button>
          </div>
        </form>

        <p className="form-help">
          Berkas tanpa konfirmasi, berformat lain, atau melebihi batas ditolak server sebelum data
          diubah. Setelah restore, server memverifikasi tabel inti dan menulis audit trail.
        </p>
      </PlatformCard>

      <PlatformCard
        description="Backup otomatis harian ke storage/backups/ melalui systemd timer flexidesa-backup.timer; berkas lebih tua dari 7 hari dihapus otomatis."
        title="Backup terjadwal"
      >
        {backupTerjadwal.length > 0 ? (
          <ul className="ui-catatan">
            {backupTerjadwal.map((item) => (
              <li key={item.nama}>
                <code>{item.nama}</code> — {(item.ukuranByte / (1024 * 1024)).toFixed(1)} MB ·{" "}
                {new Intl.DateTimeFormat("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(item.dibuatPada))}
              </li>
            ))}
          </ul>
        ) : (
          <PlatformEmpty
            description="Belum ada berkas backup terjadwal. Pastikan timer flexidesa-backup.timer aktif di server (lihat deploy/systemd/)."
            title="Belum ada backup terjadwal"
          />
        )}
      </PlatformCard>
    </>
  );
}
