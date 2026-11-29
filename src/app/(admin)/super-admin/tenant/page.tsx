import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { daftarSemuaDomain } from "@/features/multi-desa/application/kelola-desa-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { hariMenujuPurge, statusRetensi } from "@/features/multi-desa/domain/lifecycle-tenant";
import { parseStatusTenantFilter } from "@/features/multi-desa/domain/status-tenant-filter";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { TenantConsole } from "@/features/multi-desa/presentation/tenant-console";

import {
  eksporDataAction,
  hapusDomainAction,
  jadikanUtamaAction,
  purgeAction,
  resetAdminAction,
  tambahDomainAction,
  ubahKuotaAction,
  ubahStatusAction,
} from "../actions";
import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Tenant",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ status?: string | string[]; q?: string | string[] }> };

export default async function SuperAdminTenantPage({ searchParams }: Props) {
  await pastikanSuperAdmin();

  const params = await searchParams;
  const statusAwal = parseStatusTenantFilter(params.status);
  const kataKunci = (Array.isArray(params.q) ? params.q[0] : params.q)?.trim().slice(0, 120) ?? "";

  const [desa, domain] = await Promise.all([daftarDesaSuperAdmin(), daftarSemuaDomain()]);
  const rows = desa.map((item) => ({
    ...item,
    statusRetensi: statusRetensi(item),
    hariMenujuPurge: hariMenujuPurge(item),
  }));

  return (
    <>
      <PlatformPageHeader
        actions={
          <ButtonLink href="/super-admin/tenant/tambah" variant="primary">
            Tambah Tenant
          </ButtonLink>
        }
        path="/super-admin/tenant"
      />
      <PlatformCard flush>
        <div className="platform-tenant-console">
          <TenantConsole
            key={`${statusAwal}:${kataKunci}`}
            desa={rows}
            domain={domain}
            statusAwal={statusAwal}
            queryAwal={kataKunci}
            aksi={{
              status: ubahStatusAction,
              kuota: ubahKuotaAction,
              reset: resetAdminAction,
              ekspor: eksporDataAction,
              purge: purgeAction,
              tambahDomain: tambahDomainAction,
              hapusDomain: hapusDomainAction,
              jadikanUtama: jadikanUtamaAction,
            }}
          />
        </div>
      </PlatformCard>
    </>
  );
}
