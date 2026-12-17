import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  FileText,
  Globe,
  MapPin,
  Palette,
  Plus,
  UserRound,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SearchToolbar } from "@/components/ui/search-toolbar";
import { daftarPenetapanPaketPlatform } from "@/features/multi-desa/application/paket-langganan-use-cases";
import {
  ambilDesaSuperAdmin,
  daftarDesaSuperAdmin,
} from "@/features/multi-desa/application/provisioning-use-cases";
import { daftarTemaPlatform } from "@/features/multi-desa/application/tema-use-cases";
import {
  hariMenujuPurge,
  statusRetensi,
  type StatusRetensi,
} from "@/features/multi-desa/domain/lifecycle-tenant";
import { DialogFormTenant } from "@/features/multi-desa/presentation/dialog-form-tenant";
import {
  SaChips,
  SaInisial,
  SaPanel,
  SaStatStrip,
  SaStatusTitik,
  saTombolUtama,
} from "@/features/multi-desa/presentation/platform-blocks";
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { createIdleActionState } from "@/lib/action-state";
import { formatNumber } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import {
  eksporDataAction,
  masukSebagaiAdminFormAction,
  purgeAction,
  resetAdminAction,
  simpanKelolaDesaAction,
} from "./actions";
import { PanelKelolaDesa } from "./panel-kelola-desa";

export const metadata: Metadata = {
  title: "Desa",
  robots: { index: false, follow: false },
};

/**
 * Alasan tombol Hapus tidak bisa dipakai, atau `null` bila desa boleh di-purge
 * dari daftar. Syarat ekspor berlaku tidak bisa diperiksa dari daftar (butuh
 * status lifecycle per desa) — pemeriksaan itu tetap jalan di server saat
 * purge dikirim, dan galatnya tampil di dialog.
 */
function alasanHapusDesa(retensi: StatusRetensi, hari: number | null): string | null {
  if (retensi === "siap-purge") return null;
  if (retensi === "sudah-purge") return "Data desa ini sudah di-purge.";
  if (retensi === "aktif") {
    return "Nonaktifkan desa dan tunggu masa tenggang 90 hari sebelum purge.";
  }
  if (hari === null) {
    return "Desa ini tidak memiliki penanda waktu nonaktif. Aktifkan lalu nonaktifkan kembali agar masa tenggang tercatat.";
  }
  return `Masa tenggang belum selesai: ${formatNumber(hari)} hari lagi sebelum data boleh di-purge.`;
}

type DesaBaris = Awaited<ReturnType<typeof daftarDesaSuperAdmin>>[number];

const FILTER_DESA = [
  "semua",
  "aktif",
  "nonaktif",
  "tanpa-domain",
  "tanpa-tema",
  "siap-purge",
] as const;
type FilterDesa = (typeof FILTER_DESA)[number];

const LABEL_FILTER: Record<FilterDesa, string> = {
  semua: "Semua",
  aktif: "Aktif",
  nonaktif: "Nonaktif",
  "tanpa-domain": "Tanpa domain",
  "tanpa-tema": "Tanpa tema",
  "siap-purge": "Siap purge",
};

function cocokFilter(item: DesaBaris, filter: FilterDesa): boolean {
  const retensi = statusRetensi(item);
  switch (filter) {
    case "semua":
      return true;
    case "aktif":
      return item.active;
    case "nonaktif":
      return !item.active && retensi !== "sudah-purge";
    case "tanpa-domain":
      return !item.domain && retensi !== "sudah-purge";
    case "tanpa-tema":
      return !item.temaNama && retensi !== "sudah-purge";
    case "siap-purge":
      return retensi === "siap-purge";
  }
}

function cocokCari(item: DesaBaris, kataKunci: string): boolean {
  if (!kataKunci) return true;
  const jarum = kataKunci.toLowerCase();
  return [item.name, item.slug, item.code, item.domain, item.district, item.regency].some((nilai) =>
    nilai?.toLowerCase().includes(jarum),
  );
}

const UKURAN_HALAMAN = 20;

const kelasPintasan =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-dashed border-blue-300 bg-blue-50/60 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:border-blue-500 hover:bg-blue-100";

/** Tiga syarat desa siap tayang: domain, tema, dan paket. */
function Kelengkapan({ domain, tema, paket }: { domain: boolean; tema: boolean; paket: boolean }) {
  const langkah = [
    { label: "Domain", ok: domain },
    { label: "Tema", ok: tema },
    { label: "Paket", ok: paket },
  ];
  const selesai = langkah.filter((item) => item.ok).length;
  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Kelengkapan</span>
        <span className="font-semibold text-slate-700">{selesai}/3</span>
      </div>
      <div className="mt-1.5 flex gap-1" aria-hidden="true">
        {langkah.map((item) => (
          <span
            className={`h-1.5 flex-1 rounded-full ${item.ok ? "bg-emerald-500" : "bg-slate-200"}`}
            key={item.label}
          />
        ))}
      </div>
      <p className="sr-only">
        {langkah.map((item) => `${item.label} ${item.ok ? "sudah" : "belum"}`).join(", ")}
      </p>
    </div>
  );
}

export default async function SuperAdminDesaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string; status?: string }>;
}) {
  await pastikanSuperAdmin();

  const params = await searchParams;
  const kataKunci = params.q?.trim() ?? "";
  const filter: FilterDesa = (FILTER_DESA as readonly string[]).includes(params.status ?? "")
    ? (params.status as FilterDesa)
    : "semua";

  const [semuaDesa, penetapanPaket, tema] = await Promise.all([
    daftarDesaSuperAdmin().catch(() => [] as DesaBaris[]),
    daftarPenetapanPaketPlatform(),
    daftarTemaPlatform().catch(() => []),
  ]);

  // Tanpa filter status, pencarian & halaman tetap memakai kueri basis data.
  // Dengan filter status, daftar disaring dari seluruh desa (jumlahnya kecil).
  let data: { rows: DesaBaris[]; total: number; page: number; pageCount: number };
  if (filter === "semua") {
    data = await ambilDesaSuperAdmin({ page: params.page, search: kataKunci });
  } else {
    const tersaring = semuaDesa.filter(
      (item) => cocokFilter(item, filter) && cocokCari(item, kataKunci),
    );
    const pageCount = Math.max(1, Math.ceil(tersaring.length / UKURAN_HALAMAN));
    const diminta = Number.parseInt(params.page ?? "1", 10);
    const page = Math.min(Number.isFinite(diminta) && diminta > 0 ? diminta : 1, pageCount);
    data = {
      rows: tersaring.slice((page - 1) * UKURAN_HALAMAN, page * UKURAN_HALAMAN),
      total: tersaring.length,
      page,
      pageCount,
    };
  }

  const desa = data.rows;
  const adaCari = kataKunci.length > 0 || filter !== "semua";
  const paketPerDesa = new Map(
    penetapanPaket.map((item) => [item.villageId, item.planName ?? item.planSlug]),
  );

  const hidup = semuaDesa.filter((item) => statusRetensi(item) !== "sudah-purge");
  const jumlah = Object.fromEntries(
    FILTER_DESA.map((kunci) => [
      kunci,
      semuaDesa.filter((item) => cocokFilter(item, kunci)).length,
    ]),
  ) as Record<FilterDesa, number>;
  const lengkap = hidup.filter(
    (item) => item.domain && item.temaNama && paketPerDesa.has(item.id),
  ).length;
  const totalPenduduk = hidup.reduce((total, item) => total + item.penduduk, 0);

  function hrefFilter(status: FilterDesa): string {
    const query = new URLSearchParams();
    if (kataKunci) query.set("q", kataKunci);
    if (status !== "semua") query.set("status", status);
    const teks = query.toString();
    return teks ? `/super-admin/desa?${teks}` : "/super-admin/desa";
  }

  const queryHalaman = new URLSearchParams();
  if (kataKunci) queryHalaman.set("q", kataKunci);
  if (filter !== "semua") queryHalaman.set("status", filter);

  return (
    <div className="space-y-6">
      <PlatformPageHeader
        actions={
          <ButtonLink href="/super-admin/desa/tambah" variant="primary">
            Tambah desa
          </ButtonLink>
        }
        path="/super-admin/desa"
      />

      <SaStatStrip
        items={[
          {
            label: "Desa terdaftar",
            nilai: formatNumber(hidup.length),
            catatan: `${formatNumber(jumlah.aktif)} aktif · ${formatNumber(jumlah.nonaktif)} nonaktif`,
            ikon: Building2,
            nada: "biru",
            href: "/super-admin/desa",
          },
          {
            label: "Siap tayang",
            nilai: `${formatNumber(lengkap)}/${formatNumber(hidup.length)}`,
            catatan: "Domain, tema, dan paket lengkap",
            ikon: CheckCircle2,
            nada: "hijau",
            progres: hidup.length > 0 ? (lengkap / hidup.length) * 100 : 0,
          },
          {
            label: "Perlu dilengkapi",
            nilai: formatNumber(hidup.filter((item) => !item.domain || !item.temaNama).length),
            catatan: `${formatNumber(jumlah["tanpa-domain"])} tanpa domain · ${formatNumber(jumlah["tanpa-tema"])} tanpa tema`,
            ikon: Globe,
            nada: jumlah["tanpa-domain"] + jumlah["tanpa-tema"] > 0 ? "kuning" : "abu",
            href:
              jumlah["tanpa-domain"] > 0 ? hrefFilter("tanpa-domain") : hrefFilter("tanpa-tema"),
          },
          {
            label: "Total penduduk",
            nilai: formatNumber(totalPenduduk),
            catatan: `${formatNumber(hidup.reduce((t, item) => t + item.pengguna, 0))} akun pengguna desa`,
            ikon: Users,
            nada: "ungu",
          },
        ]}
        label="Ringkasan desa"
      />

      <SaPanel
        aksi={
          <Link className={saTombolUtama} href="/super-admin/desa/tambah">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Desa baru
          </Link>
        }
        ikon={Building2}
        judul="Daftar desa"
        keterangan="Lengkapi domain dan tema langsung dari baris desa; buka Kelola untuk profil, admin, dan ekspor."
        rapat
      >
        <div className="space-y-4 border-b border-slate-100 p-5">
          <SearchToolbar
            action="/super-admin/desa"
            resetHref={
              kataKunci
                ? filter === "semua"
                  ? "/super-admin/desa"
                  : `/super-admin/desa?status=${filter}`
                : undefined
            }
            search={{
              name: "q",
              label: "Cari desa",
              placeholder: "Nama, slug, kode, domain, kecamatan, atau kabupaten...",
              defaultValue: kataKunci,
              maxLength: 120,
            }}
          >
            {filter !== "semua" ? <input name="status" type="hidden" value={filter} /> : null}
          </SearchToolbar>
          <SaChips
            items={FILTER_DESA.filter(
              (kunci) => kunci === "semua" || kunci === filter || jumlah[kunci] > 0,
            ).map((kunci) => ({
              href: hrefFilter(kunci),
              label: LABEL_FILTER[kunci],
              jumlah: kunci === "semua" ? undefined : jumlah[kunci],
              aktif: filter === kunci,
            }))}
            label="Saring"
          />
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2 bg-slate-50/60 px-5 py-2.5 text-xs text-slate-500">
          <p>
            {formatNumber(data.total)} desa · halaman {formatNumber(data.page)}/
            {formatNumber(data.pageCount)}
          </p>
          <p className="hidden lg:block">Aksi tersedia di ujung kanan tiap baris</p>
        </div>

        {desa.length === 0 ? (
          <div className="p-5">
            {adaCari ? (
              <EmptyState
                action={
                  <ButtonLink href="/super-admin/desa" variant="secondary">
                    Bersihkan pencarian
                  </ButtonLink>
                }
                description={
                  kataKunci
                    ? `Tidak ada desa yang cocok dengan "${kataKunci}".`
                    : `Tidak ada desa dengan status "${LABEL_FILTER[filter]}".`
                }
                title="Tidak ada hasil"
              />
            ) : (
              <EmptyState
                action={
                  <ButtonLink href="/super-admin/desa/tambah" variant="primary">
                    Tambah desa pertama
                  </ButtonLink>
                }
                description="Belum ada desa yang terdaftar di platform ini."
                title="Belum ada desa"
              />
            )}
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {desa.map((item) => {
              const retensi = statusRetensi(item);
              const hari = hariMenujuPurge(item);
              const alasanHapus = alasanHapusDesa(retensi, hari);
              const sudahPurge = retensi === "sudah-purge";
              const paket = paketPerDesa.get(item.id);
              const wilayah = [item.district, item.regency].filter(Boolean).join(", ");
              return (
                <li
                  className={`grid gap-4 px-5 py-4 transition hover:bg-slate-50/70 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_auto] lg:items-center ${sudahPurge ? "opacity-60" : ""}`}
                  key={item.id}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <SaInisial nama={item.name ?? `Desa ${item.id}`} redup={!item.active} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-semibold text-slate-900">{item.name ?? "—"}</p>
                        <SaStatusTitik aktif={item.active} />
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {item.code ?? "tanpa kode"}
                        {item.slug ? ` · ${item.slug}` : ""}
                      </p>
                      {wilayah ? (
                        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
                          <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" />
                          {wilayah}
                        </p>
                      ) : null}
                      {retensi === "masa-tenggang" && hari !== null ? (
                        <p className="mt-1 text-xs font-medium text-amber-700">
                          Purge dalam {formatNumber(hari)} hari
                        </p>
                      ) : null}
                      {retensi === "siap-purge" ? (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertTriangle aria-hidden="true" className="h-3 w-3" />
                          Siap purge
                        </p>
                      ) : null}
                      {sudahPurge ? (
                        <p className="mt-1 text-xs text-slate-500">Sudah di-purge</p>
                      ) : null}
                    </div>
                  </div>

                  <dl className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 text-sm">
                    <dt className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                      Domain
                    </dt>
                    <dd className="min-w-0 truncate">
                      {item.domain ? (
                        <a
                          className="font-medium text-blue-700 hover:text-blue-800 hover:underline"
                          href={`https://${item.domain}`}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {item.domain}
                        </a>
                      ) : sudahPurge ? (
                        "—"
                      ) : (
                        <Link
                          className={kelasPintasan}
                          href={`/super-admin/domain?desa=${item.id}`}
                        >
                          + Hubungkan domain
                        </Link>
                      )}
                    </dd>
                    <dt className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Palette aria-hidden="true" className="h-3.5 w-3.5" />
                      Tema
                    </dt>
                    <dd className="min-w-0 truncate">
                      {item.temaNama ? (
                        <Link
                          className="font-medium text-slate-800 hover:text-blue-700 hover:underline"
                          href={`/super-admin/tema?desa=${item.id}`}
                        >
                          {item.temaNama}
                        </Link>
                      ) : sudahPurge ? (
                        "—"
                      ) : (
                        <Link className={kelasPintasan} href={`/super-admin/tema?desa=${item.id}`}>
                          + Pilih tema
                        </Link>
                      )}
                    </dd>
                    <dt className="flex items-center gap-1.5 text-xs text-slate-500">
                      <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                      Paket
                    </dt>
                    <dd className="min-w-0 truncate font-medium text-slate-700">{paket ?? "—"}</dd>
                  </dl>

                  <div className="grid gap-3">
                    <Kelengkapan
                      domain={Boolean(item.domain)}
                      paket={Boolean(paket)}
                      tema={Boolean(item.temaNama)}
                    />
                    <div className="flex gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <UserRound aria-hidden="true" className="h-3.5 w-3.5" />
                        <strong className="font-semibold text-slate-800">
                          {formatNumber(item.pengguna)}
                        </strong>{" "}
                        pengguna
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users aria-hidden="true" className="h-3.5 w-3.5" />
                        <strong className="font-semibold text-slate-800">
                          {formatNumber(item.penduduk)}
                        </strong>{" "}
                        penduduk
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    <span className="sr-only">Aksi</span>
                    <PanelKelolaDesa
                      aksi={{
                        ekspor: eksporDataAction,
                        reset: resetAdminAction,
                        simpan: simpanKelolaDesaAction,
                      }}
                      desa={item}
                      masukSebagaiAdmin={masukSebagaiAdminFormAction}
                      tema={tema}
                    />
                    {alasanHapus === null ? (
                      <DialogFormTenant
                        aksi={purgeAction}
                        deskripsi="Data desa, pengguna, penduduk, dan media akan dihapus permanen. Tindakan ini tidak dapat dibatalkan."
                        judul="Purge data desa"
                        kelasPemicu="inline-flex min-h-8 items-center justify-center rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        kelasSubmit="inline-flex min-h-10 items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                        labelPemicu="Hapus"
                        labelPending="Mem-purge..."
                        labelSubmit="Purge permanen"
                        stateAwal={createIdleActionState<{
                          jumlahBarisDihapus: number;
                          tabelDiproses: number;
                          mediaDihapus: boolean;
                        }>()}
                        tutupSetelahSukses={false}
                      >
                        <input type="hidden" name="villageId" value={item.id} />
                        <label className="grid gap-1.5">
                          <span className="text-sm font-medium text-slate-700">
                            Ketik slug desa: {item.slug ?? "—"}
                          </span>
                          <input
                            autoComplete="off"
                            className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                            name="konfirmasi"
                            placeholder={item.slug ?? ""}
                            required
                          />
                        </label>
                      </DialogFormTenant>
                    ) : (
                      <Button disabled size="sm" title={alasanHapus} variant="danger-ghost">
                        Hapus
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {desa.length > 0 ? (
          <div className="border-t border-slate-100 px-5 py-4">
            <Pagination
              hrefBase="/super-admin/desa"
              hrefQuery={queryHalaman.toString() || undefined}
              page={data.page}
              pageCount={data.pageCount}
              summary={
                <span>
                  {formatNumber(data.total)} desa · halaman {formatNumber(data.page)}/
                  {formatNumber(data.pageCount)}
                </span>
              }
            />
          </div>
        ) : null}
      </SaPanel>
    </div>
  );
}
