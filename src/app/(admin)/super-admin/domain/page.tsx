import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { daftarSemuaDomain } from "@/features/multi-desa/application/kelola-desa-use-cases";
import { daftarPemeriksaanDomain } from "@/features/multi-desa/application/pemantauan-domain-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { klasifikasiJenisDomain } from "@/features/multi-desa/domain/jenis-domain";
import { DNS_BELUM_DIPERIKSA } from "@/features/multi-desa/domain/status-dns";
import { SSL_BELUM_DIPERIKSA } from "@/features/multi-desa/domain/status-ssl";
import { DomainConsole } from "@/features/multi-desa/presentation/domain-console";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { TombolPemeriksaan } from "@/features/multi-desa/presentation/tombol-pemeriksaan";
import { env } from "@/lib/env";

import { periksaDnsMassalAction, periksaSslMassalAction } from "../actions";
import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Domain",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function SuperAdminDomainPage({ searchParams }: Props) {
  await pastikanSuperAdmin();

  const params = await searchParams;
  const kataKunci = (Array.isArray(params.q) ? params.q[0] : params.q)?.trim().slice(0, 120) ?? "";

  const [domain, desa, pemeriksaan] = await Promise.all([
    daftarSemuaDomain(),
    daftarDesaSuperAdmin(),
    daftarPemeriksaanDomain(),
  ]);
  const desaById = new Map(desa.map((item) => [item.id, item]));
  const sslById = new Map(pemeriksaan.ssl.map((item) => [item.domainId, item]));
  const dnsById = new Map(pemeriksaan.dns.map((item) => [item.domainId, item]));

  const rows = [...domain]
    .map((item) => {
      const pemilik = desaById.get(item.villageId);

      return {
        id: item.id,
        villageId: item.villageId,
        villageName: pemilik?.name ?? `Desa #${item.villageId}`,
        villageSlug: pemilik?.slug ?? null,
        villageDistrict: pemilik?.district ?? null,
        villageActive: pemilik?.active ?? false,
        domain: item.domain,
        jenis: klasifikasiJenisDomain(item.domain, env.DESA_BASE_DOMAIN, pemilik?.slug),
        isPrimary: item.isPrimary,
        createdAt: item.createdAt,
        dns: dnsById.get(item.id) ?? DNS_BELUM_DIPERIKSA,
        ssl: sslById.get(item.id) ?? SSL_BELUM_DIPERIKSA,
      };
    })
    .sort(
      (a, b) =>
        a.villageName.localeCompare(b.villageName, "id") ||
        Number(b.isPrimary) - Number(a.isPrimary) ||
        a.domain.localeCompare(b.domain, "id"),
    );

  return (
    <>
      <PlatformPageHeader path="/super-admin/domain" />

      <div className="ui-toolbar-actions domain-mass-check">
        <TombolPemeriksaan
          aksi={periksaSslMassalAction}
          jenis="ssl"
          label="Cek SSL massal"
          labelPending="Memeriksa SSL..."
        />
        <TombolPemeriksaan
          aksi={periksaDnsMassalAction}
          jenis="dns"
          label="Cek DNS massal"
          labelPending="Memeriksa DNS..."
        />
        <ButtonLink variant="primary" href="/super-admin/tenant">
          Kelola tenant
        </ButtonLink>
      </div>

      <PlatformCard flush>
        <div className="platform-tenant-console domain-console">
          <DomainConsole key={kataKunci} queryAwal={kataKunci} rows={rows} />
        </div>
      </PlatformCard>
    </>
  );
}
