import {
  Building2,
  CheckCircle2,
  Cpu,
  Database,
  DatabaseBackup,
  Download,
  FileArchive,
  Globe,
  HardDrive,
  Lock,
  MemoryStick,
  Network,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Timer,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Alert } from "@/components/ui/alert";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { EmptyState } from "@/components/ui/empty-state";
import { FormField } from "@/components/ui/form-field";
import { daftarBackupTerjadwal } from "@/features/multi-desa/application/backup-jadwal-use-cases";
import { ambilInfoServer } from "@/features/multi-desa/application/info-server-use-cases";
import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { daftarPemeriksaanDomain } from "@/features/multi-desa/application/pemantauan-domain-use-cases";
import {
  SaDaftarTemuan,
  SaIkon,
  SaPanel,
  SaStatStrip,
  saTombolSekunder,
  saTombolUtama,
  waktuRelatif,
  type NadaSa,
} from "@/features/multi-desa/presentation/platform-blocks";
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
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

/** Nada pemakaian: hijau di bawah 75%, kuning sampai 90%, merah di atasnya. */
function tonePemakaian(persenTerpakai: number): NadaSa {
  if (persenTerpakai >= 90) return "merah";
  if (persenTerpakai >= 75) return "kuning";
  return "hijau";
}

const NADA_KE_SA: Record<"hijau" | "oranye" | "merah", NadaSa> = {
  hijau: "hijau",
  oranye: "kuning",
  merah: "merah",
};

const GAYA_TEMUAN: Record<string, { ikon: LucideIcon; nada: NadaSa }> = {
  "basis-data": { ikon: Database, nada: "merah" },
  ssl: { ikon: Lock, nada: "merah" },
  "ssl-expired": { ikon: Timer, nada: "kuning" },
  dns: { ikon: Network, nada: "merah" },
};

const BAR: Record<NadaSa, string> = {
  hijau: "bg-emerald-500",
  kuning: "bg-amber-500",
  merah: "bg-red-500",
  biru: "bg-blue-500",
  ungu: "bg-violet-500",
  langit: "bg-sky-500",
  abu: "bg-slate-400",
};

/** Meter pemakaian sumber daya server dengan label dan bilah. */
function Meter({
  ikon,
  label,
  nilai,
  catatan,
  persen,
}: {
  ikon: LucideIcon;
  label: string;
  nilai: string;
  catatan: string;
  persen: number;
}) {
  const nada = tonePemakaian(persen);
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
      <div className="flex items-center gap-3">
        <SaIkon ikon={ikon} nada={nada} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <p className="text-sm font-bold text-slate-900">{angka.format(persen)}%</p>
          </div>
          <p className="truncate text-sm font-semibold text-slate-800">{nilai}</p>
        </div>
      </div>
      <div
        aria-label={`${label} ${angka.format(persen)}%`}
        className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200/70"
        role="img"
      >
        <div
          className={`h-full rounded-full ${BAR[nada]}`}
          style={{ width: `${Math.max(2, Math.min(100, persen))}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-500">{catatan}</p>
    </div>
  );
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

  const jumlahTemuan = kesehatan.perhatian.length;
  const semuaNormal = kesehatan.basisData.terhubung && jumlahTemuan === 0;
  const backupTerbaru = backup[0];
  const totalUkuranBackup = backup.reduce((total, item) => total + item.ukuranByte, 0);

  return (
    <div className="space-y-6">
      <PlatformPageHeader path="/super-admin/sistem" />

      {restored === "1" ? (
        <Alert variant="info">
          Restore selesai dan verifikasi tabel inti lulus. Seluruh sesi pengguna mengikuti data
          hasil restore.
        </Alert>
      ) : null}

      <section
        aria-labelledby="kesehatan-judul"
        className={`flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
          semuaNormal
            ? "border-emerald-200 bg-gradient-to-r from-emerald-50 to-white"
            : "border-amber-200 bg-gradient-to-r from-amber-50 to-white"
        }`}
      >
        <div className="flex items-start gap-4">
          <SaIkon
            besar
            ikon={semuaNormal ? ShieldCheck : ShieldAlert}
            nada={semuaNormal ? "hijau" : "kuning"}
          />
          <div>
            <h2 className="text-lg font-semibold text-slate-900" id="kesehatan-judul">
              Kesehatan sistem
            </h2>
            <p className="text-sm text-slate-600">
              {semuaNormal
                ? "Semua pemeriksaan dalam kondisi baik."
                : `${angka.format(jumlahTemuan)} temuan perlu ditindaklanjuti.`}{" "}
              Angka SSL/DNS berasal dari cache pemeriksaan terakhir, bukan pemantauan waktu nyata.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Pemeriksaan SSL/DNS terakhir:{" "}
              {terakhir
                ? `${formatTanggal(terakhir)} (${waktuRelatif(terakhir)})`
                : "Belum pernah diperiksa"}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {jumlahTemuan > 0 ? (
            <Link className={saTombolUtama} href="#perlu-perhatian">
              Lihat temuan
            </Link>
          ) : null}
          <Link className={saTombolSekunder} href="/super-admin/domain">
            <Globe aria-hidden="true" className="h-4 w-4" />
            Kelola domain
          </Link>
        </div>
      </section>

      <SaStatStrip
        items={[
          {
            label: "Basis data",
            nilai: kesehatan.basisData.terhubung ? "Terhubung" : "Terputus",
            catatan: kesehatan.basisData.terhubung
              ? `Latensi ${angka.format(kesehatan.basisData.latensiMs ?? 0)} ms`
              : (kesehatan.basisData.error ?? "Tidak dapat terhubung"),
            ikon: Database,
            nada: kesehatan.basisData.terhubung ? "hijau" : "merah",
          },
          {
            label: "Sertifikat SSL",
            nilai: `${angka.format(kesehatan.domain.sslAktif)}/${angka.format(totalDomain)}`,
            catatan: catatanSsl,
            ikon: Lock,
            nada: NADA_KE_SA[toneSsl],
            href: "/super-admin/domain",
          },
          {
            label: "Status DNS",
            nilai: `${angka.format(kesehatan.domain.dnsNormal)}/${angka.format(totalDomain)}`,
            catatan: catatanDns,
            ikon: Network,
            nada: NADA_KE_SA[toneDns],
            href: "/super-admin/domain",
          },
          {
            label: "Kesiapan tenant",
            nilai: `${angka.format(kesehatan.tenant.aktif)}/${angka.format(kesehatan.tenant.total)}`,
            catatan: catatanTenant,
            ikon: Building2,
            nada: NADA_KE_SA[toneTenant],
            href: "/super-admin/desa",
          },
        ]}
        label="Ringkasan kesehatan"
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <SaPanel
          aksi={
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${jumlahTemuan ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}
            >
              {angka.format(jumlahTemuan)} temuan
            </span>
          }
          id="perlu-perhatian"
          ikon={TriangleAlert}
          judul="Perlu perhatian"
          keterangan="Masalah teknis beserta tempat memperbaikinya."
          nada="kuning"
          rapat
        >
          {jumlahTemuan > 0 ? (
            <SaDaftarTemuan
              items={kesehatan.perhatian.map((item) => ({
                ...item,
                ...(GAYA_TEMUAN[item.kunci] ?? { ikon: TriangleAlert, nada: "kuning" as const }),
              }))}
            />
          ) : (
            <div className="flex items-center gap-3 p-5 text-sm text-slate-600">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="font-semibold text-slate-800">Tidak ada temuan</p>
                <p>Semua pemeriksaan yang tersedia dalam kondisi baik.</p>
              </div>
            </div>
          )}
        </SaPanel>

        <SaPanel
          ikon={Server}
          judul="Server"
          keterangan="Runtime proses yang melayani platform, dibaca langsung dari proses."
          nada="ungu"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Meter
              catatan={`${angka.format(server.memori.persenTerpakai)}% terpakai · ${formatMemori(server.memori.bebasByte)} bebas`}
              ikon={MemoryStick}
              label="Memori server"
              nilai={`${formatMemori(server.memori.terpakaiByte)} dari ${formatMemori(server.memori.totalByte)}`}
              persen={server.memori.persenTerpakai}
            />
            <Meter
              catatan={`${angka.format(server.heap.persenTerpakai)}% dari heap yang dialokasikan`}
              ikon={HardDrive}
              label="Heap Node.js"
              nilai={`${formatMemori(server.heap.terpakaiByte)} dari ${formatMemori(server.heap.totalByte)}`}
              persen={server.heap.persenTerpakai}
            />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
            {[
              { ikon: Timer, label: "Uptime proses", nilai: formatDurasi(server.uptimeDetik) },
              { ikon: Cpu, label: "CPU", nilai: `${angka.format(server.cpu)} inti` },
              { ikon: Server, label: "Node.js", nilai: server.node },
              {
                ikon: HardDrive,
                label: "Sistem operasi",
                nilai: `${server.sistemOperasi} ${server.rilisSistemOperasi}`,
              },
              { ikon: Cpu, label: "Arsitektur", nilai: server.arsitektur },
            ].map((item) => (
              <div className="min-w-0" key={item.label}>
                <dt className="flex items-center gap-1.5 text-xs text-slate-500">
                  <item.ikon aria-hidden="true" className="h-3.5 w-3.5" />
                  {item.label}
                </dt>
                <dd className="mt-0.5 truncate font-semibold text-slate-800" title={item.nilai}>
                  {item.nilai}
                </dd>
              </div>
            ))}
          </dl>
        </SaPanel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SaPanel
          ikon={Download}
          judul="Unduh backup"
          keterangan="Seluruh basis data platform, termasuk data semua desa."
        >
          <p className="text-sm text-slate-600">
            Unduhan dibuat saat tautan dibuka dan tercatat pada audit trail platform. Simpan di
            tempat aman dan jangan dibagikan.
          </p>
          <a className={`${saTombolUtama} mt-4`} href="/api/database/backup">
            <Download aria-hidden="true" className="h-4 w-4" />
            Unduh SQL.GZ
          </a>
          <p className="mt-3 text-xs text-slate-500">
            Format SQL.GZ paling kecil dan paling cepat diunggah ke halaman restore di bawah.
          </p>
          <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Backup otomatis terakhir
            </p>
            {backupTerbaru ? (
              <p className="mt-1 font-semibold text-slate-800">
                {formatTanggal(backupTerbaru.dibuatPada)}{" "}
                <span className="font-normal text-slate-500">
                  · {waktuRelatif(backupTerbaru.dibuatPada)}
                </span>
              </p>
            ) : (
              <p className="mt-1 text-slate-600">Belum ada</p>
            )}
          </div>
        </SaPanel>

        <SaPanel
          aksi={
            backup.length > 0 ? (
              <span className="whitespace-nowrap text-xs text-slate-500">
                {angka.format(backup.length)} berkas · {formatUkuran(totalUkuranBackup)}
              </span>
            ) : undefined
          }
          ikon={DatabaseBackup}
          judul="Backup terjadwal"
          keterangan="Harian ke storage/backups/ lewat systemd timer; berkas lebih dari 7 hari dihapus otomatis."
          nada="hijau"
          rapat
        >
          {backup.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {backup.map((item, indeks) => (
                <li className="flex items-center gap-3 px-5 py-3" key={item.nama}>
                  <FileArchive aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <code className="block truncate text-sm font-medium text-slate-800">
                      {item.nama}
                    </code>
                    <p className="text-xs text-slate-500">{formatTanggal(item.dibuatPada)}</p>
                  </div>
                  {indeks === 0 ? (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      Terbaru
                    </span>
                  ) : null}
                  <span className="w-16 text-right text-sm tabular-nums text-slate-600">
                    {formatUkuran(item.ukuranByte)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-5">
              <EmptyState
                description="Belum ada berkas backup terjadwal. Pastikan timer flexidesa-backup.timer aktif di server (lihat deploy/systemd/)."
                title="Belum ada backup terjadwal"
              />
            </div>
          )}
        </SaPanel>
      </div>

      <SaPanel
        bahaya
        ikon={RotateCcw}
        judul="Restore basis data"
        keterangan="Zona berbahaya — menimpa data berjalan untuk semua desa."
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <Alert variant="error">
              Perhatian: restore menimpa data berjalan untuk <strong>semua desa</strong>, bukan
              hanya satu tenant.
            </Alert>
            <ol className="mt-4 space-y-2 text-sm text-slate-600">
              {[
                "Unduh backup terbaru lebih dulu sebagai cadangan.",
                "Pastikan berkas berasal dari platform ini.",
                "Centang konfirmasi, pilih berkas, lalu jalankan.",
              ].map((langkah, indeks) => (
                <li className="flex gap-2" key={langkah}>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700">
                    {indeks + 1}
                  </span>
                  {langkah}
                </li>
              ))}
            </ol>
          </div>

          <form
            action="/api/database/restore"
            className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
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
            <p className="text-xs text-slate-500">
              Berkas tanpa konfirmasi, berformat lain, atau melebihi batas ditolak server sebelum
              data diubah. Setelah restore, server memverifikasi tabel inti dan menulis audit trail.
            </p>
          </form>
        </div>
      </SaPanel>
    </div>
  );
}
