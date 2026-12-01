import { redirect } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";

import { AdminSidebar } from "@/components/shell/admin-sidebar";
import { AdminTopbar } from "@/components/shell/admin-topbar";
import { ImpersonationBanner } from "@/components/shell/impersonation-banner";
import { getNamaDesaUseCase } from "@/features/info-desa/desa/application/use-cases";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { getKonteksImpersonasi } from "@/features/multi-desa/application/impersonasi-use-cases";
import { isSuperAdminUser } from "@/features/multi-desa/application/provisioning-use-cases";
import { getMenuForUser } from "@/features/navigation/application/get-menu";
import {
  DEFAULT_RESOURCE,
  hasPermission,
} from "@/features/pengaturan/rbac/application/authorization";
import { verifySession } from "@/lib/dal";
import { resolveTema } from "@/themes/registry";
import { validasiOpsiTenant, warnaDasarDari } from "@/themes/types";

import { keluarImpersonasiAction } from "./super-admin/actions";

export default async function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  const user = await verifySession("/masuk-admin");

  if (user.residentId !== null) {
    redirect("/layanan-mandiri");
  }

  const isPlatformAdmin = await isSuperAdminUser(user);

  // Akun platform masuk ke konsol Super Admin; akun tanpa desa lainnya
  // tidak memiliki area admin.
  if (user.villageId === null && !isPlatformAdmin) {
    redirect("/masuk-admin");
  }
  const villageId = user.villageId;

  const canReadDashboard = hasPermission(user.permissions, DEFAULT_RESOURCE, "read");
  if (!canReadDashboard) {
    redirect("/masuk-admin");
  }

  // Konsol Super Admin memakai shell Tailwind tersendiri. Layout Admin Desa
  // tetap memakai komponen dan styling tenant yang sudah ada.
  if (isPlatformAdmin) {
    return <div className="min-h-screen bg-slate-50">{children}</div>;
  }

  const [villageName, menu, konteksImpersonasi, activeTheme] = await Promise.all([
    villageId === null ? Promise.resolve(null) : getNamaDesaUseCase(villageId),
    getMenuForUser(user),
    getKonteksImpersonasi().catch(() => null),
    !isPlatformAdmin && villageId !== null
      ? muatTemaPublik(villageId).catch(() => null)
      : Promise.resolve(null),
  ]);

  // Hanya paket yang terdaftar boleh memasok token ke shell Admin Desa.
  // Pilihan warna dasar per-tenant dinormalisasi lewat schema paket yang sama
  // dengan renderer publik; tenant tanpa tema valid memakai fallback global.
  const themeDefinition = activeTheme ? resolveTema(activeTheme.slug, activeTheme.versi) : null;
  const themeOptions = themeDefinition
    ? validasiOpsiTenant(themeDefinition.opsi, activeTheme?.templateOptions ?? null)
    : null;
  const tenantBrand = themeOptions ? (warnaDasarDari(themeOptions) ?? activeTheme?.primary) : null;
  const tenantThemeStyle: CSSProperties | undefined =
    !isPlatformAdmin && tenantBrand
      ? ({ "--tenant-brand": tenantBrand } as CSSProperties)
      : undefined;

  return (
    <div className="admin-frame" style={tenantThemeStyle}>
      <AdminSidebar
        menu={menu}
        canReadDashboard={canReadDashboard}
        isPlatformAdmin={isPlatformAdmin}
        villageName={villageName ?? ""}
      />
      <div
        className="admin-main"
        data-konsol={isPlatformAdmin ? "platform" : undefined}
        data-desa={isPlatformAdmin ? undefined : "true"}
      >
        <AdminTopbar name={user.name} isPlatformAdmin={isPlatformAdmin} />
        <main className="admin-content">
          {konteksImpersonasi ? (
            <ImpersonationBanner
              konteks={konteksImpersonasi}
              aksiKeluar={keluarImpersonasiAction}
            />
          ) : null}
          <div className="admin-page">{children}</div>
        </main>
      </div>
    </div>
  );
}
