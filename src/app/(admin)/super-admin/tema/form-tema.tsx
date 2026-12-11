"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { FormField } from "@/components/ui/form-field";
import {
  KATEGORI_TEMPLATE,
  LABEL_KATEGORI_TEMPLATE,
  LABEL_VARIAN_LAYOUT,
  VARIAN_LAYOUT,
  type TokenTemplate,
} from "@/features/multi-desa/domain/template-website";
import { createIdleActionState, type ActionState } from "@/lib/action-state";
import type { PaketTersedia } from "@/themes/registry";

export interface IsianTema {
  id?: number;
  name: string;
  slug: string;
  category: string;
  description: string;
  version: string;
  tags: string[];
  tokens: TokenTemplate;
}

type AksiFormTema = (
  state: ActionState<{ id: number; versiBaru: boolean }>,
  formData: FormData,
) => Promise<ActionState<{ id: number; versiBaru: boolean }>>;

const TOKEN_AWAL: TokenTemplate = {
  primary: "#2563eb",
  secondary: "#1e40af",
  accent: "#f59e0b",
  background: "#f8fafc",
  surface: "#ffffff",
  text: "#0f172a",
  fontHeading: "sans",
  radius: "sedang",
  style: "terang",
  layout: "klasik",
  judulHero: "Sistem Informasi Desa",
  subHero: "",
  taglineFooter: "",
};

const WARNA_TOKEN = [
  ["primary", "Warna utama"],
  ["secondary", "Warna sekunder"],
  ["accent", "Warna aksen"],
  ["background", "Latar halaman"],
  ["surface", "Permukaan kartu"],
  ["text", "Teks utama"],
] as const;

/**
 * Form tema: hanya field yang diwajibkan schema katalog.
 *
 * Mode `baru` memilih paket slug/versi dari registry (hanya pasangan yang
 * sudah dikodekan yang dapat diterbitkan); mode `ubah` mengunci slug dan
 * meminta catatan perubahan bila versi dinaikkan.
 */
export function FormTema({
  aksi,
  mode,
  awal,
  paketTersedia = [],
}: {
  aksi: AksiFormTema;
  mode: "baru" | "ubah";
  awal?: IsianTema;
  paketTersedia?: Pick<PaketTersedia, "slug" | "version" | "katalog">[];
}) {
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ id: number; versiBaru: boolean }>(),
  );
  const [paket, setPaket] = useState(awal ? `${awal.slug}@${awal.version}` : "");
  const [slug, setSlug] = useState(awal?.slug ?? "");
  const [version, setVersion] = useState(awal?.version ?? "");
  const [tokens, setTokens] = useState<TokenTemplate>({ ...TOKEN_AWAL, ...(awal?.tokens ?? {}) });
  const fieldErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const katalogPaket =
    mode === "baru"
      ? (paketTersedia.find((item) => `${item.slug}@${item.version}` === paket)?.katalog ?? null)
      : null;
  const isian = {
    name: awal?.name ?? katalogPaket?.nama ?? "",
    category: awal?.category ?? katalogPaket?.kategori ?? "umum",
    description: awal?.description ?? katalogPaket?.deskripsi ?? "",
    tags: (awal?.tags ?? katalogPaket?.tags ?? []).join(", "),
  };

  function ubahToken<K extends keyof TokenTemplate>(kunci: K, nilai: TokenTemplate[K]) {
    setTokens((sebelum) => ({ ...sebelum, [kunci]: nilai }));
  }

  function pilihPaket(nilai: string) {
    setPaket(nilai);
    const [paketSlug, paketVersi] = nilai.split("@");
    setSlug(paketSlug ?? "");
    setVersion(paketVersi ?? "");
    // Isi awal dari manifest paket; Super Admin masih dapat mengubahnya.
    const katalog = paketTersedia.find((item) => `${item.slug}@${item.version}` === nilai)?.katalog;
    if (katalog) setTokens({ ...TOKEN_AWAL, ...(katalog.tokens as Partial<TokenTemplate>) });
  }

  return (
    <form
      action={formAction}
      className="grid gap-4"
      onSubmit={(event) => {
        if (mode === "ubah" && awal && version !== awal.version) {
          if (
            !window.confirm(
              `Nomor versi berubah dari v${awal.version} menjadi v${version}. Simpan sebagai rilis baru? Tenant yang memakai tema ini perlu menerima distribusi pembaruan.`,
            )
          ) {
            event.preventDefault();
          }
        }
      }}
    >
      <input name="id" type="hidden" value={awal?.id ?? ""} />

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">Informasi dasar</h2>
            <p className="mt-1 text-sm text-slate-500">
              Identitas tema yang tampil di katalog dan dipilih desa.
            </p>
          </div>
        </div>
        <div className="p-5 grid gap-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              defaultValue={isian.name}
              error={fieldErrors.name?.[0]}
              key={`name-${paket}`}
              label="Nama tema"
              maxLength={100}
              name="name"
              required
            />
            {mode === "baru" ? (
              <FormField
                className="[&>option]:bg-white [&>option]:text-slate-900"
                error={fieldErrors.slug?.[0] ?? fieldErrors.version?.[0]}
                helpText="Hanya pasangan slug/versi yang sudah dikodekan di registry yang dapat diterbitkan."
                kind="select"
                label="Paket tema"
                onChange={(event) => pilihPaket(event.target.value)}
                options={[
                  { value: "", label: "Pilih paket dari registry…", disabled: true },
                  ...paketTersedia.map((item) => ({
                    value: `${item.slug}@${item.version}`,
                    label: `${item.slug} v${item.version}`,
                  })),
                ]}
                required
                value={paket}
              />
            ) : (
              <FormField
                defaultValue={awal?.slug ?? ""}
                error={fieldErrors.slug?.[0]}
                helpText="Slug dikunci agar tema desa tidak kehilangan kaitan."
                label="Slug"
                name="slug"
                readOnly
                required
              />
            )}
            <FormField
              className="[&>option]:bg-white [&>option]:text-slate-900"
              defaultValue={isian.category}
              error={fieldErrors.category?.[0]}
              key={`category-${paket}`}
              kind="select"
              label="Kategori"
              name="category"
              options={KATEGORI_TEMPLATE.map((item) => ({
                value: item,
                label: LABEL_KATEGORI_TEMPLATE[item],
              }))}
            />
            {mode === "ubah" ? (
              <FormField
                defaultValue={awal?.version ?? ""}
                error={fieldErrors.version?.[0]}
                label="Versi"
                maxLength={20}
                name="version"
                onChange={(event) => setVersion(event.target.value)}
                pattern="[0-9]+\.[0-9]+\.[0-9]+"
                required
              />
            ) : null}
          </div>

          {mode === "baru" ? (
            <>
              <input name="slug" type="hidden" value={slug} />
              <input name="version" type="hidden" value={version} />
            </>
          ) : null}

          <FormField
            defaultValue={isian.description}
            error={fieldErrors.description?.[0]}
            key={`description-${paket}`}
            helpText="Minimal 20 karakter, maksimal 600 karakter."
            kind="textarea"
            label="Deskripsi"
            maxLength={600}
            name="description"
            required
            rows={4}
          />

          <FormField
            defaultValue={isian.tags}
            error={fieldErrors.tags?.[0]}
            key={`tags-${paket}`}
            helpText="Pisahkan dengan koma, maksimal enam tag."
            label="Tag"
            maxLength={200}
            name="tags"
            placeholder="pedesaan, hijau, layanan"
          />

          {mode === "ubah" ? (
            <FormField
              error={fieldErrors.changelog?.[0]}
              helpText="Wajib diisi bila nomor versi dinaikkan."
              kind="textarea"
              label="Catatan perubahan versi"
              maxLength={500}
              name="changelog"
              placeholder="Wajib diisi bila nomor versi dinaikkan."
              rows={2}
            />
          ) : null}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">Token tampilan</h2>
            <p className="mt-1 text-sm text-slate-500">
              Warna dan susunan bawaan tema; desa tidak dapat mengubahnya.
            </p>
          </div>
        </div>
        <div className="p-5 grid gap-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WARNA_TOKEN.map(([kunci, label]) => (
              <label className="grid gap-1.5" key={kunci}>
                <span className="text-sm font-medium text-slate-700">{label}</span>
                <span className="grid gap-1.5">
                  <input
                    aria-label={label}
                    onChange={(event) => ubahToken(kunci, event.target.value)}
                    type="color"
                    value={tokens[kunci]}
                  />
                  <input
                    className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    maxLength={7}
                    name={kunci}
                    onChange={(event) => ubahToken(kunci, event.target.value)}
                    pattern="#[0-9a-fA-F]{6}"
                    required
                    value={tokens[kunci]}
                  />
                </span>
                {fieldErrors[`tokens.${kunci}`]?.[0] ? (
                  <span className="text-xs text-slate-500" role="alert">
                    {fieldErrors[`tokens.${kunci}`]?.[0]}
                  </span>
                ) : null}
              </label>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              className="[&>option]:bg-white [&>option]:text-slate-900"
              kind="select"
              label="Font judul"
              name="fontHeading"
              onChange={(event) =>
                ubahToken("fontHeading", event.target.value as TokenTemplate["fontHeading"])
              }
              options={[
                { value: "sans", label: "Sans (modern)" },
                { value: "serif", label: "Serif (klasik)" },
              ]}
              value={tokens.fontHeading}
            />
            <FormField
              className="[&>option]:bg-white [&>option]:text-slate-900"
              kind="select"
              label="Sudut kartu"
              name="radius"
              onChange={(event) =>
                ubahToken("radius", event.target.value as TokenTemplate["radius"])
              }
              options={[
                { value: "kecil", label: "Kecil" },
                { value: "sedang", label: "Sedang" },
                { value: "besar", label: "Besar" },
              ]}
              value={tokens.radius}
            />
            <FormField
              className="[&>option]:bg-white [&>option]:text-slate-900"
              kind="select"
              label="Nuansa"
              name="style"
              onChange={(event) => ubahToken("style", event.target.value as TokenTemplate["style"])}
              options={[
                { value: "terang", label: "Terang" },
                { value: "gelap", label: "Gelap" },
              ]}
              value={tokens.style}
            />
            <FormField
              className="[&>option]:bg-white [&>option]:text-slate-900"
              kind="select"
              label="Susunan halaman"
              name="layout"
              onChange={(event) =>
                ubahToken("layout", event.target.value as TokenTemplate["layout"])
              }
              options={VARIAN_LAYOUT.map((varian) => ({
                value: varian,
                label: LABEL_VARIAN_LAYOUT[varian],
              }))}
              value={tokens.layout}
            />
          </div>

          <FormField
            error={fieldErrors["tokens.judulHero"]?.[0]}
            helpText="Kosongkan untuk memakai judul bawaan komponen."
            label="Judul hero"
            maxLength={120}
            name="judulHero"
            onChange={(event) => ubahToken("judulHero", event.target.value)}
            placeholder="Sistem Informasi Desa"
            value={tokens.judulHero}
          />

          <FormField
            error={fieldErrors["tokens.subHero"]?.[0]}
            kind="textarea"
            label="Subjudul hero"
            maxLength={400}
            name="subHero"
            onChange={(event) => ubahToken("subHero", event.target.value)}
            placeholder="Kosong = teks berbasis nama desa"
            rows={2}
            value={tokens.subHero}
          />

          <FormField
            error={fieldErrors["tokens.taglineFooter"]?.[0]}
            kind="textarea"
            label="Tagline footer"
            maxLength={400}
            name="taglineFooter"
            onChange={(event) => ubahToken("taglineFooter", event.target.value)}
            placeholder="Kosong = tagline bawaan komponen"
            rows={2}
            value={tokens.taglineFooter}
          />
        </div>
      </section>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="p-5 grid gap-4">
          {state.status === "error" ? (
            <p
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              role="alert"
            >
              {state.message}
            </p>
          ) : null}
          {state.status === "success" ? (
            <p
              className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
              role="status"
            >
              {state.message}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <Button loading={pending} type="submit">
              {pending
                ? "Menyimpan..."
                : mode === "baru"
                  ? "Simpan sebagai draf"
                  : "Simpan perubahan"}
            </Button>
            {mode === "baru" && state.status === "success" ? (
              <ButtonLink href={`/super-admin/tema/${state.data.id}`} variant="secondary">
                Lihat detail tema
              </ButtonLink>
            ) : null}
          </div>
          {mode === "baru" ? (
            <p className="text-xs text-slate-500">
              Tema baru disimpan sebagai draf. Terbitkan dari halaman detail setelah konfigurasi
              diperiksa.
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
