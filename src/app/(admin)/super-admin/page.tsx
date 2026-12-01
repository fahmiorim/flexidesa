import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { SecondaryText } from "@/components/ui/secondary-text";
import { StatIcon } from "@/components/ui/stat-icon";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/components/ui/table";
import { ambilAuditPlatform } from "@/features/multi-desa/application/audit-platform-use-cases";
import { daftarSemuaDomain } from "@/features/multi-desa/application/kelola-desa-use-cases";
import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { statusRetensi } from "@/features/multi-desa/domain/lifecycle-tenant";
import {
  PlatformCard,
  PlatformEmpty,
  PlatformPageHeader,
  PlatformStat,
  PlatformStatGrid,
} from "@/features/multi-desa/presentation/platform-ui";
import { AUDIT_EVENT_LABELS, type AuditEvent } from "@/features/pengaturan/audit/domain/audit";
import { formatNumber, formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "./guard";

export const metadata: Metadata = {
  title: "Ringkasan",
  robots: { index: false, follow: false },
};

type BarisPerhatian = {
  kunci: string;
  judul: string;
  keterangan: string;
  href: string;
  aksi: string;
};

/** Nama desa ringkas: maksimal 3 nama, lalu "dan N lainnya". */
function daftarNama(items: readonly { name: string | null; id: number }[]): string {
  const nama = items.slice(0, 3).map((item) => item.name ?? `Desa #${item.id}`);
  if (items.length > 3) nama.push(`dan ${formatNumber(items.length - 3)} lainnya`);
  return nama.join(", ");
}

export default async function SuperAdminPage() {
  await pastikanSuperAdmin();

  const [desa, domain, penggunaPlatform, kesehatan, audit] = await Promise.all([
    daftarDesaSuperAdmin(),
    daftarSemuaDomain(),
    daftarPenggunaPlatform(),
    ambilKesehatanPlatform(),
    ambilAuditPlatform({ page: 1 }),
  ]);

  const totalAktif = desa.filter((item) => item.active).length;
  const totalPenggunaDesa = desa.reduce((total, item) => total + item.pengguna, 0);
  const domainUtama = domain.filter((item) => item.isPrimary).length;
  const penggunaAktif = penggunaPlatform.filter((item) => item.active).length;
  const aktivitas = audit.rows.slice(0, 5);
  const domainSehat = kesehatan.domain;
  const basisData = kesehatan.basisData;

  // Hal yang butuh tindakan, dari data yang sudah dimuat halaman ini.
  // Desa yang sudah di-purge tidak dihitung: tidak ada tindakan tersisa.
  const domainMilikDesa = new Set(domain.map((item) => item.villageId));
  const desaHidup = desa.filter((item) => statusRetensi(item) !== "sudah-purge");
  const siapPurge = desaHidup.filter((item) => statusRetensi(item) === "siap-purge");
  const nonaktif = desaHidup.filter((item) => !item.active);
  const tanpaDomain = desaHidup.filter((item) => !domainMilikDesa.has(item.id));
  const tanpaTema = desaHidup.filter((item) => !item.tema);

  const perhatian: BarisPerhatian[] = [
    // Gangguan basis data paling mendesak, lalu siklus hidup tenant, lalu
    // SSL/DNS, lalu kelengkapan desa.
    ...kesehatan.perhatian.filter((item) => item.kunci === "basis-data"),
    ...(siapPurge.length > 0
      ? [
          {
            kunci: "siap-purge",
            judul: `${formatNumber(siapPurge.length)} desa siap di-purge`,
            keterangan: `Masa tenggang 90 hari sudah habis: ${daftarNama(siapPurge)}.`,
            href: "/super-admin/desa",
            aksi: "Lihat desa",
          },
        ]
      : []),
    ...kesehatan.perhatian.filter((item) => item.kunci !== "basis-data"),
    ...(nonaktif.length > 0
      ? [
          {
            kunci: "nonaktif",
            judul: `${formatNumber(nonaktif.length)} desa nonaktif`,
            keterangan: daftarNama(nonaktif),
            href: "/super-admin/desa",
            aksi: "Lihat desa",
          },
        ]
      : []),
    ...(tanpaDomain.length > 0
      ? [
          {
            kunci: "tanpa-domain",
            judul: `${formatNumber(tanpaDomain.length)} desa tanpa domain`,
            keterangan: `${daftarNama(tanpaDomain)} — website desa belum bisa diakses lewat domain sendiri.`,
            href: "/super-admin/domain",
            aksi: "Kelola domain",
          },
        ]
      : []),
    ...(tanpaTema.length > 0
      ? [
          {
            kunci: "tanpa-tema",
            judul: `${formatNumber(tanpaTema.length)} desa tanpa tema`,
            keterangan: `${daftarNama(tanpaTema)} — website memakai tampilan bawaan.`,
            href: "/super-admin/tema",
            aksi: "Lihat tema",
          },
        ]
      : []),
  ];

  return (
    <>
      <PlatformPageHeader path="/super-admin" />
      <PlatformStatGrid columns={4}>
        <PlatformStat
          icon={
            <StatIcon>
              <path d="M3.5 20.5V9.2L9 6.3v14.2" />
              <path d="M9 20.5h11.5V11l-6-3.2" />
              <path d="M6 11.4h.01M6 14.8h.01M6 18.2h.01" />
              <path d="M12.5 12.2h.01M12.5 15.4h.01M12.5 18.6h.01M16 12.2h.01M16 15.4h.01" />
            </StatIcon>
          }
          label="Desa"
          note={`${formatNumber(totalAktif)} aktif`}
          tone="ungu"
          value={formatNumber(desa.length)}
        />
        <PlatformStat
          icon={
            <StatIcon>
              <circle cx="12" cy="12" r="8.4" />
              <path d="M3.6 12h16.8" />
              <path d="M12 3.6c2.4 2.4 3.6 5.2 3.6 8.4s-1.2 6-3.6 8.4c-2.4-2.4-3.6-5.2-3.6-8.4s1.2-6 3.6-8.4" />
            </StatIcon>
          }
          label="Domain"
          note={`${formatNumber(domainUtama)} domain utama`}
          tone="biru"
          value={formatNumber(domain.length)}
        />
        <PlatformStat
          icon={
            <StatIcon>
              <circle cx="9" cy="8" r="3.2" />
              <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
              <path d="M16.4 5.6a3.2 3.2 0 0 1 0 6.4" />
              <path d="M18.3 14.4a6.2 6.2 0 0 1 3.1 5.6" />
            </StatIcon>
          }
          label="Pengguna platform"
          note={`${formatNumber(penggunaAktif)} aktif`}
          tone="hijau"
          value={formatNumber(penggunaPlatform.length)}
        />
        <PlatformStat
          icon={
            <StatIcon>
              <circle cx="12" cy="8" r="3.6" />
              <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
            </StatIcon>
          }
          label="Pengguna desa"
          note={`di ${formatNumber(desa.length)} desa`}
          tone="oranye"
          value={formatNumber(totalPenggunaDesa)}
        />
      </PlatformStatGrid>

      <PlatformCard
        description="Hal yang butuh tindakan sekarang, diurutkan dari yang paling mendesak."
        title="Perlu perhatian"
      >
        {perhatian.length > 0 ? (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell scope="col">Temuan</HeaderCell>
                  <HeaderCell scope="col">Aksi</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {perhatian.map((item) => (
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
          <PlatformEmpty
            description="Semua desa aktif, lengkap domain dan temanya, dan tidak ada gangguan SSL, DNS, atau basis data."
            title="Tidak ada yang perlu perhatian"
          />
        )}
      </PlatformCard>

      <PlatformCard
        description="Koneksi basis data serta kondisi SSL dan DNS seluruh domain."
        title="Kesehatan platform"
      >
        <div className="platform-summary-grid">
          <div className={basisData.terhubung ? undefined : "is-attention"}>
            <span>Basis data</span>
            <strong>{basisData.terhubung ? "Terhubung" : "Gagal"}</strong>
            <small>
              {basisData.latensiMs !== null
                ? `${formatNumber(basisData.latensiMs)} ms`
                : (basisData.error ?? "—")}
            </small>
          </div>
          <div className={domainSehat.sslBermasalah > 0 ? "is-attention" : undefined}>
            <span>SSL aktif</span>
            <strong>
              {formatNumber(domainSehat.sslAktif)} dari {formatNumber(domainSehat.total)}
            </strong>
            <small>
              {domainSehat.sslBermasalah > 0
                ? `${formatNumber(domainSehat.sslBermasalah)} bermasalah`
                : domainSehat.sslSegeraExpired > 0
                  ? `${formatNumber(domainSehat.sslSegeraExpired)} segera kedaluwarsa`
                  : "Semua sertifikat aktif"}
            </small>
          </div>
          <div className={domainSehat.dnsBermasalah > 0 ? "is-attention" : undefined}>
            <span>DNS normal</span>
            <strong>
              {formatNumber(domainSehat.dnsNormal)} dari {formatNumber(domainSehat.total)}
            </strong>
            <small>
              {domainSehat.dnsBermasalah > 0
                ? `${formatNumber(domainSehat.dnsBermasalah)} bermasalah`
                : "Semua domain mengarah benar"}
            </small>
          </div>
        </div>
      </PlatformCard>

      <PlatformCard
        actions={
          <ButtonLink variant="secondary" href="/super-admin/audit">
            Semua aktivitas
          </ButtonLink>
        }
        description="Peristiwa terakhir lintas desa dan platform."
        flush
        title="Aktivitas terbaru"
      >
        {aktivitas.length > 0 ? (
          <TableScroll>
            <Table>
              <THead>
                <Row>
                  <HeaderCell scope="col">Waktu</HeaderCell>
                  <HeaderCell scope="col">Aktor</HeaderCell>
                  <HeaderCell scope="col">Aksi</HeaderCell>
                  <HeaderCell scope="col">Desa</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {aktivitas.map((baris) => (
                  <Row key={baris.id}>
                    <Cell>{formatTanggal(baris.createdAt)}</Cell>
                    <Cell>{baris.actorName ?? "Sistem"}</Cell>
                    <Cell>{AUDIT_EVENT_LABELS[baris.event as AuditEvent] ?? baris.event}</Cell>
                    <Cell>{baris.villageName ?? "Platform"}</Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        ) : (
          <PlatformEmpty
            description="Setelah operator melakukan perubahan, jejaknya akan muncul di sini."
            title="Belum ada aktivitas tercatat"
          />
        )}
      </PlatformCard>
    </>
  );
}
