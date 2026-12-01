import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DefinitionItem, DefinitionList } from "@/components/ui/definition-list";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  ambilTemplateWebsite,
  daftarDesaUntukTemplate,
} from "@/features/multi-desa/application/template-website-use-cases";
import {
  LABEL_KATEGORI_TEMPLATE,
  LABEL_STATUS_TEMPLATE,
  LABEL_VARIAN_LAYOUT,
  type KategoriTemplate,
  type StatusTemplate,
} from "@/features/multi-desa/domain/template-website";
import {
  AksiStatusTemplate,
  FormDistribusiTemplate,
  FormGantiTemplateDesa,
} from "@/features/multi-desa/presentation/aksi-template";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../../guard";
import {
  distribusiTemplateAction,
  gantiTemplateDesaAction,
  ubahStatusTemplateAction,
  ubahTemplateAction,
} from "../actions";
import { FormTema } from "../form-tema";

export const metadata: Metadata = {
  title: "Detail Tema",
  robots: { index: false, follow: false },
};

const TONE_STATUS: Record<StatusTemplate, "success" | "warning" | "neutral"> = {
  published: "success",
  draft: "warning",
  archived: "neutral",
};

const WARNA_TOKEN = [
  ["primary", "Warna utama"],
  ["secondary", "Warna sekunder"],
  ["accent", "Warna aksen"],
  ["background", "Latar halaman"],
  ["surface", "Permukaan kartu"],
  ["text", "Teks utama"],
] as const;

const LABEL_FONT: Record<string, string> = { sans: "Sans (modern)", serif: "Serif (klasik)" };
const LABEL_RADIUS: Record<string, string> = { kecil: "Kecil", sedang: "Sedang", besar: "Besar" };
const LABEL_NUANSA: Record<string, string> = { terang: "Terang", gelap: "Gelap" };

function Swatch({ warna }: { warna: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: warna,
        borderRadius: 4,
        display: "inline-block",
        height: 16,
        marginRight: 8,
        verticalAlign: "middle",
        width: 16,
      }}
    />
  );
}

type Props = {
  params: Promise<{ id: string }>;
};

export default async function SuperAdminDetailTemaPage({ params }: Props) {
  await pastikanSuperAdmin();

  const { id: idParam } = await params;
  if (!/^\d{1,9}$/.test(idParam)) notFound();
  const id = Number.parseInt(idParam, 10);
  if (!Number.isSafeInteger(id) || id <= 0) notFound();

  const [detail, desa] = await Promise.all([
    ambilTemplateWebsite(id),
    daftarDesaUntukTemplate().catch(() => null),
  ]);
  if (!detail) notFound();

  const { template, versi, penggunaan } = detail;

  return (
    <>
      <PlatformPageHeader
        actions={
          <AksiStatusTemplate
            aksi={ubahStatusTemplateAction}
            id={template.id}
            status={template.status}
            versiTertinggal={template.jumlahTertinggal}
          />
        }
        judul={template.name}
        path={`/super-admin/tema/${template.id}`}
      />

      <PlatformCard description={template.description} title="Informasi tema">
        <DefinitionList>
          <DefinitionItem label="Kategori">
            {LABEL_KATEGORI_TEMPLATE[template.category as KategoriTemplate] ?? template.category}
          </DefinitionItem>
          <DefinitionItem label="Slug">
            <code>{template.slug}</code>
          </DefinitionItem>
          <DefinitionItem label="Versi aktif">
            <strong>v{template.version}</strong>
          </DefinitionItem>
          <DefinitionItem label="Status">
            <StatusBadge tone={TONE_STATUS[template.status]}>
              {LABEL_STATUS_TEMPLATE[template.status]}
            </StatusBadge>
          </DefinitionItem>
          <DefinitionItem label="Desa memakai">
            {template.jumlahTenant} desa
            {template.jumlahTertinggal > 0
              ? ` (${template.jumlahTertinggal} masih di versi lama)`
              : ""}
          </DefinitionItem>
          <DefinitionItem label="Dibuat">{formatTanggal(template.createdAt)}</DefinitionItem>
          <DefinitionItem label="Diperbarui">{formatTanggal(template.updatedAt)}</DefinitionItem>
          <DefinitionItem label="Tag">
            {template.tags.length > 0 ? template.tags.join(", ") : "—"}
          </DefinitionItem>
        </DefinitionList>

        <h3 className="font-semibold text-slate-900">Token tampilan</h3>
        <DefinitionList>
          {WARNA_TOKEN.map(([kunci, label]) => (
            <DefinitionItem key={kunci} label={label}>
              <Swatch warna={template.tokens[kunci]} />
              <code>{template.tokens[kunci]}</code>
            </DefinitionItem>
          ))}
          <DefinitionItem label="Font judul">
            {LABEL_FONT[template.tokens.fontHeading] ?? template.tokens.fontHeading}
          </DefinitionItem>
          <DefinitionItem label="Sudut kartu">
            {LABEL_RADIUS[template.tokens.radius] ?? template.tokens.radius}
          </DefinitionItem>
          <DefinitionItem label="Nuansa">
            {LABEL_NUANSA[template.tokens.style] ?? template.tokens.style}
          </DefinitionItem>
          <DefinitionItem label="Susunan halaman">
            {LABEL_VARIAN_LAYOUT[template.tokens.layout]}
          </DefinitionItem>
        </DefinitionList>
      </PlatformCard>

      <PlatformCard
        description="Desa yang memakai tema ini. Pilih desa yang masih di versi lama untuk mengirim pembaruan."
        title="Desa pemakai"
      >
        <FormDistribusiTemplate
          aksi={distribusiTemplateAction}
          id={template.id}
          penggunaan={penggunaan.map((item) => ({
            villageId: item.villageId,
            namaDesa: item.namaDesa,
            domain: item.domain,
            themeNama: item.themeNama,
            versi: item.versi,
            diperbaruiPada: formatTanggal(item.diperbaruiPada),
          }))}
          versi={template.version}
        />
      </PlatformCard>

      <PlatformCard
        description="Terapkan tema ini sebagai tema aktif satu desa."
        title="Ganti tema desa"
      >
        {desa ? (
          <FormGantiTemplateDesa aksi={gantiTemplateDesaAction} desa={desa} id={template.id} />
        ) : (
          <p className="text-xs text-slate-500">Daftar desa belum tersedia.</p>
        )}
      </PlatformCard>

      <FormTema
        aksi={ubahTemplateAction}
        awal={{
          id: template.id,
          name: template.name,
          slug: template.slug,
          category: template.category,
          description: template.description,
          version: template.version,
          tags: template.tags,
          tokens: template.tokens,
        }}
        mode="ubah"
      />

      <PlatformCard description="Versi katalog dan catatan perubahannya." title="Riwayat versi">
        {versi.length > 0 ? (
          <ol className="grid gap-3">
            {versi.map((item, index) => (
              <li key={item.id}>
                <span className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${index === 0 ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>
                  v{item.version}
                </span>
                <div>
                  <strong>{index === 0 ? "Versi aktif" : "Rilis sebelumnya"}</strong>
                  <p>{item.changelog || "—"}</p>
                  <small>{formatTanggal(item.createdAt)}</small>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-xs text-slate-500">Belum ada riwayat versi.</p>
        )}
      </PlatformCard>
    </>
  );
}
