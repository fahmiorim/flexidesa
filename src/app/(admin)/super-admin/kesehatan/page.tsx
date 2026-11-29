import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardBody, CardGrid, CardHeader } from "@/components/ui/card";
import { BarList, DonutChart } from "@/components/ui/chart";
import { DefinitionItem, DefinitionList } from "@/components/ui/definition-list";
import { EmptyState } from "@/components/ui/empty-state";
import { SecondaryText } from "@/components/ui/secondary-text";
import { StatCard, StatGrid } from "@/components/ui/stat-card";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/components/ui/table";
import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { getKonfigurasiPlatform } from "@/features/multi-desa/application/platform-info-use-cases";
import { PlatformStatus } from "@/features/multi-desa/presentation/platform-ui";

import { pastikanSuperAdmin } from "../guard";
import { kirimPeringatanAction } from "./actions";

export const metadata: Metadata = {
  title: "Kesehatan Sistem",
  robots: { index: false, follow: false },
};

const angka = new Intl.NumberFormat("id-ID");

function persen(nilai: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((nilai / total) * 100);
}

const pengaturanAkses = [
  {
    kunci: "APP_URL",
    label: "Alamat aplikasi",
    keterangan: "Dipakai untuk tautan absolut, email, dan callback autentikasi.",
  },
  {
    kunci: "DESA_BASE_DOMAIN",
    label: "Domain induk desa",
    keterangan: "Wildcard subdomain untuk mengenali desa dari host.",
  },
  {
    kunci: "TRUST_PROXY",
    label: "Percaya header proxy",
    keterangan: "Hanya aktifkan bila reverse proxy tepercaya menimpa header host.",
  },
  {
    kunci: "RESEND_API_KEY · RESEND_FROM",
    label: "Email transaksional",
    keterangan: "Notifikasi email tidak dikirim bila belum dikonfigurasi.",
  },
  {
    kunci: "TTE_API · TTE_ALLOWED_HOSTS",
    label: "Tanda tangan elektronik",
    keterangan: "Provider TTE hanya dihubungi bila origin masuk allowlist.",
  },
];

export default async function SuperAdminKesehatanPage({
  searchParams,
}: {
  searchParams: Promise<{ "peringatan-terkirim"?: string }>;
}) {
  await pastikanSuperAdmin();
  const { "peringatan-terkirim": peringatanTerkirim } = await searchParams;
  const [data, konfigurasi] = await Promise.all([
    ambilKesehatanPlatform(),
    getKonfigurasiPlatform(),
  ]);

  const nilaiAkses: Record<string, { nilai: string; aktif: boolean }> = {
    APP_URL: { nilai: konfigurasi.appUrl, aktif: Boolean(konfigurasi.appUrl) },
    DESA_BASE_DOMAIN: {
      nilai: konfigurasi.baseDomain ?? "Wildcard subdomain nonaktif",
      aktif: konfigurasi.baseDomain !== null,
    },
    TRUST_PROXY: {
      nilai: konfigurasi.trustProxy
        ? "Aktif — host dari reverse proxy tepercaya"
        : "Nonaktif — host dari koneksi langsung",
      aktif: konfigurasi.trustProxy,
    },
    "RESEND_API_KEY · RESEND_FROM": {
      nilai: konfigurasi.emailAktif
        ? "Terkonfigurasi"
        : "Belum dikonfigurasi — notifikasi email tidak dikirim",
      aktif: konfigurasi.emailAktif,
    },
    "TTE_API · TTE_ALLOWED_HOSTS": {
      nilai: konfigurasi.tteAktif
        ? `Provider aktif · allowlist: ${
            konfigurasi.tteAllowedHosts.length > 0
              ? konfigurasi.tteAllowedHosts.join(", ")
              : "kosong (semua provider ditolak)"
          }`
        : "Tidak aktif",
      aktif: konfigurasi.tteAktif,
    },
  };

  const totalSsl =
    data.domain.sslAktif +
    data.domain.sslSegeraExpired +
    data.domain.sslBermasalah +
    data.domain.sslBelumDiperiksa;

  const sebaranSsl = [
    { label: "Aktif", value: data.domain.sslAktif },
    { label: "Segera kedaluwarsa", value: data.domain.sslSegeraExpired },
    { label: "Bermasalah", value: data.domain.sslBermasalah },
    { label: "Belum diperiksa", value: data.domain.sslBelumDiperiksa },
  ]
    .filter((item) => item.value > 0)
    .map((item) => ({ ...item, persentase: persen(item.value, totalSsl) }));

  const sebaranDns = [
    { label: "Normal", value: data.domain.dnsNormal },
    { label: "Bermasalah", value: data.domain.dnsBermasalah },
    { label: "Belum diperiksa", value: data.domain.dnsBelumDiperiksa },
  ]
    .filter((item) => item.value > 0)
    .map((item) => ({ ...item, persentase: persen(item.value, data.domain.total) }));

  return (
    <>
      <div className="ui-page-header">
        <div className="ui-page-heading">
          <div>
            <h1>Kesehatan Sistem</h1>
            <p>
              Kondisi basis data, sertifikat, DNS, dan kesiapan tenant. Angka berasal dari cache
              pemeriksaan terakhir, bukan pemantauan waktu nyata.
            </p>
          </div>
        </div>
        <div className="ui-page-actions">
          <form action={kirimPeringatanAction}>
            <Button variant="secondary" type="submit">
              Kirim peringatan email
            </Button>
          </form>
          <ButtonLink variant="secondary" href="/super-admin/domain">
            Periksa domain
          </ButtonLink>
        </div>
      </div>

      {peringatanTerkirim === "1" ? (
        <p className="form-help" role="status">
          Peringatan email berhasil dikirim ke akun platform aktif.
        </p>
      ) : null}

      <StatGrid ariaLabel="Ringkasan kesehatan" columns={3}>
        <StatCard
          label="Basis data"
          note={
            data.basisData.terhubung
              ? `Query uji ${angka.format(data.basisData.latensiMs ?? 0)} ms`
              : (data.basisData.error ?? "Tidak dapat terhubung")
          }
          tone={data.basisData.terhubung ? "hijau" : "merah"}
          value={data.basisData.terhubung ? "Terhubung" : "Gagal"}
        />
        <StatCard
          label="SSL aktif"
          note={`${angka.format(data.domain.sslBelumDiperiksa)} domain belum diperiksa`}
          tone={data.domain.sslBermasalah > 0 ? "merah" : "hijau"}
          value={`${angka.format(data.domain.sslAktif)}/${angka.format(data.domain.total)}`}
        />
        <StatCard
          label="Perlu tindakan"
          note="Domain bermasalah dan basis data"
          tone={data.perhatian.length > 0 ? "oranye" : "hijau"}
          value={angka.format(data.perhatian.length)}
        />
      </StatGrid>

      <CardGrid columns={2}>
        <Card variant="panel">
          <CardHeader title="Sertifikat SSL" />
          <CardBody>
            <DonutChart
              centerLabel="domain"
              centerValue={angka.format(totalSsl)}
              items={sebaranSsl}
              kosong={
                <EmptyState
                  description="Tambahkan domain lebih dahulu agar sertifikat dapat diperiksa."
                  title="Belum ada domain"
                />
              }
              total={totalSsl}
            />
          </CardBody>
        </Card>

        <Card variant="panel">
          <CardHeader title="Status DNS" />
          <CardBody>
            <BarList
              items={sebaranDns}
              labelKosong="Tidak ada domain terdaftar untuk diperiksa."
              satuan="domain"
            />
          </CardBody>
        </Card>
      </CardGrid>

      <CardGrid columns={2}>
        <Card variant="panel">
          <CardHeader title="Perlu tindakan" description="Diurutkan dari yang berisiko publik." />
          <CardBody>
            {data.perhatian.length > 0 ? (
              <TableScroll>
                <Table>
                  <THead>
                    <Row>
                      <HeaderCell scope="col">Temuan</HeaderCell>
                      <HeaderCell scope="col">Aksi</HeaderCell>
                    </Row>
                  </THead>
                  <TBody>
                    {data.perhatian.map((item) => (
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
          </CardBody>
        </Card>

        <Card variant="panel">
          <CardHeader
            title="Konfigurasi aktif"
            description="Nilai dari environment deployment; konsol hanya membaca."
          />
          <CardBody>
            <DefinitionList>
              <DefinitionItem label="Masa tenggang retensi">
                {angka.format(konfigurasi.retensi.masaTenggangHari)} hari sebelum data desa nonaktif
                boleh di-purge
              </DefinitionItem>
              <DefinitionItem label="Masa berlaku ekspor">
                {angka.format(konfigurasi.retensi.umurEksporHari)} hari sebelum berkas ekspor
                dibersihkan
              </DefinitionItem>
              <DefinitionItem label="Retensi audit">
                {angka.format(konfigurasi.retensi.retensiAuditBulan)} bulan penyimpanan audit
              </DefinitionItem>
              {pengaturanAkses.map((item) => {
                const nilai = nilaiAkses[item.kunci];
                return (
                  <DefinitionItem
                    extra={
                      <PlatformStatus
                        aktif={Boolean(nilai?.aktif)}
                        label={nilai?.aktif ? "Aktif" : "Nonaktif"}
                      />
                    }
                    key={item.kunci}
                    label={
                      <>
                        {item.label}
                        <SecondaryText>{item.kunci}</SecondaryText>
                      </>
                    }
                  >
                    {nilai?.nilai ?? "—"}
                    <SecondaryText>{item.keterangan}</SecondaryText>
                  </DefinitionItem>
                );
              })}
            </DefinitionList>
            <p className="form-help">
              Sandi basis data, secret autentikasi, passphrase TTE, dan kunci API sengaja tidak
              dibaca maupun ditampilkan. Perubahan nilai memerlukan restart aplikasi.
            </p>
          </CardBody>
        </Card>
      </CardGrid>

      <Card variant="panel">
        <CardHeader
          title="Kuota media tenant"
          description="Pemakaian media terhadap kuota tiap desa, terurut mendekati batas."
        />
        <CardBody>
          {data.kuota.length > 0 ? (
            <TableScroll>
              <Table>
                <THead>
                  <Row>
                    <HeaderCell scope="col">Desa</HeaderCell>
                    <HeaderCell scope="col">Terpakai</HeaderCell>
                    <HeaderCell scope="col">Kuota</HeaderCell>
                    <HeaderCell scope="col">Persentase</HeaderCell>
                  </Row>
                </THead>
                <TBody>
                  {data.kuota.map((item) => (
                    <Row key={item.villageId}>
                      <Cell>
                        <ButtonLink
                          href={`/super-admin/tenant/${item.villageId}`}
                          variant="secondary"
                        >
                          {item.nama}
                        </ButtonLink>
                      </Cell>
                      <Cell>{(item.usedBytes / (1024 * 1024)).toFixed(1)} MB</Cell>
                      <Cell>
                        {item.quotaMb === null ? "Tanpa batas" : `${angka.format(item.quotaMb)} MB`}
                      </Cell>
                      <Cell>{item.persen === null ? "—" : `${item.persen}%`}</Cell>
                    </Row>
                  ))}
                </TBody>
              </Table>
            </TableScroll>
          ) : (
            <EmptyState
              description="Belum ada tenant untuk dipantau kuota medianya."
              title="Tidak ada tenant"
            />
          )}
        </CardBody>
      </Card>

      <Card variant="panel">
        <CardHeader title="Batasan laporan ini" />
        <CardBody>
          <ul className="ui-catatan">
            <li>
              Tidak ada pemantauan otomatis terjadwal; status DNS/SSL adalah hasil pemeriksaan
              manual terakhir dari halaman Domain.
            </li>
            <li>
              Ketersediaan email dan TTE hanya menandakan variabel lingkungan terisi, bukan uji
              kirim nyata.
            </li>
          </ul>
        </CardBody>
      </Card>
    </>
  );
}
