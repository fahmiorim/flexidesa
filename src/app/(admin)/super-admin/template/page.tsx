import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { daftarTemplateWebsite } from "@/features/multi-desa/application/template-website-use-cases";
import { KatalogTemplate } from "@/features/multi-desa/presentation/katalog-template";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { resolveTema } from "@/themes/registry";

import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Template Website",
  robots: { index: false, follow: false },
};

export default async function SuperAdminTemplatePage() {
  await pastikanSuperAdmin();

  const baris = await daftarTemplateWebsite();
  // Preview SVG berasal dari manifest paket tema di registry statis
  // (`slug@version` → manifest.preview), bukan dari input katalog.
  const templates = baris.map((item) => ({
    ...item,
    preview: resolveTema(item.slug, item.version)?.manifest.preview ?? null,
  }));
  return (
    <>
      <PlatformPageHeader
        actions={
          <ButtonLink variant="primary" href="/super-admin/template/baru">
            + Tambah template
          </ButtonLink>
        }
        path="/super-admin/template"
      />

      <PlatformCard description="Katalog tema website desa." title="Katalog template">
        {templates.length > 0 ? (
          <KatalogTemplate templates={templates} />
        ) : (
          <div className="template-empty">
            <strong>Belum ada template</strong>
            <p>Tambahkan template pertama untuk mulai membangun katalog tema.</p>
            <ButtonLink variant="primary" href="/super-admin/template/baru">
              Tambah template
            </ButtonLink>
          </div>
        )}
      </PlatformCard>
    </>
  );
}
