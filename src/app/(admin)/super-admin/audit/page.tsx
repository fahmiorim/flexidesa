import {
  Activity,
  Database,
  Download,
  Globe2,
  KeyRound,
  LogIn,
  Pencil,
  Plug,
  Plus,
  ScrollText,
  ShieldAlert,
  Trash2,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { Pagination } from "@/components/ui/pagination";
import { SearchToolbar } from "@/components/ui/search-toolbar";
import { ambilAuditPlatform } from "@/features/multi-desa/application/audit-platform-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  SaChips,
  SaIkon,
  SaPanel,
  SaStatStrip,
  saTombolUtama,
  type NadaSa,
} from "@/features/multi-desa/presentation/platform-blocks";
import { PlatformEmpty, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import {
  AUDIT_EVENT_LABELS,
  AUDIT_EVENTS,
  type AuditEvent,
} from "@/features/pengaturan/audit/domain/audit";
import { formatNumber, formatTanggal } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Audit",
  robots: { index: false, follow: false },
};

/** Jam (HH:mm) untuk tiap peristiwa; tanggalnya menjadi judul kelompok. */
const jam = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });
const hariTanggal = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function labelPeristiwa(event: string): string {
  return event in AUDIT_EVENT_LABELS ? AUDIT_EVENT_LABELS[event as AuditEvent] : event;
}

const opsiPeristiwa = (Object.entries(AUDIT_EVENT_LABELS) as [AuditEvent, string][]).sort((a, b) =>
  a[1].localeCompare(b[1], "id"),
);

/** Peristiwa yang patut dicermati: gagal masuk, pemulihan data, dan penghapusan. */
function sensitif(event: string): boolean {
  return (
    event === AUDIT_EVENTS.loginFailure ||
    event === AUDIT_EVENTS.databaseRestore ||
    /\.(delete|revoke)$/.test(event)
  );
}

/** Ikon dan warna per jenis peristiwa agar riwayat mudah dipindai. */
function gayaPeristiwa(event: string): { ikon: LucideIcon; nada: NadaSa } {
  if (event === AUDIT_EVENTS.loginFailure) return { ikon: ShieldAlert, nada: "merah" };
  if (event.startsWith("auth.password")) return { ikon: KeyRound, nada: "kuning" };
  if (event.startsWith("auth.")) return { ikon: LogIn, nada: "biru" };
  if (event === AUDIT_EVENTS.databaseRestore) return { ikon: Database, nada: "merah" };
  if (event.startsWith("database.")) return { ikon: Database, nada: "ungu" };
  if (/\.(delete|revoke)$/.test(event)) return { ikon: Trash2, nada: "merah" };
  if (event.startsWith("api")) return { ikon: Plug, nada: "langit" };
  if (/\.create$/.test(event)) return { ikon: Plus, nada: "hijau" };
  if (/\.(update|config|save|permission)$/.test(event)) return { ikon: Pencil, nada: "kuning" };
  return { ikon: Activity, nada: "abu" };
}

/** Kunci tanggal lokal (YYYY-MM-DD) untuk mengelompokkan peristiwa per hari. */
function kunciHari(tanggal: Date): string {
  return `${tanggal.getFullYear()}-${tanggal.getMonth()}-${tanggal.getDate()}`;
}

const PINTASAN: { label: string; event: string }[] = [
  { label: "Semua", event: "" },
  { label: "Login gagal", event: AUDIT_EVENTS.loginFailure },
  { label: "Login berhasil", event: AUDIT_EVENTS.loginSuccess },
  { label: "Backup", event: AUDIT_EVENTS.databaseBackup },
  { label: "Restore", event: AUDIT_EVENTS.databaseRestore },
];

export default async function SuperAdminAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; desa?: string; event?: string; page?: string }>;
}) {
  await pastikanSuperAdmin();

  const params = await searchParams;
  const kataKunci = params.q?.trim() ?? "";
  const desaTerpilih = params.desa?.trim() ?? "";
  const peristiwaTerpilih = params.event?.trim() ?? "";

  const [data, desa] = await Promise.all([
    ambilAuditPlatform({
      page: params.page,
      search: kataKunci,
      desa: desaTerpilih,
      event: peristiwaTerpilih,
    }),
    daftarDesaSuperAdmin(),
  ]);

  const queryFilter = (): string => {
    const query = new URLSearchParams();
    if (kataKunci) query.set("q", kataKunci);
    if (desaTerpilih) query.set("desa", desaTerpilih);
    if (peristiwaTerpilih) query.set("event", peristiwaTerpilih);
    return query.toString();
  };

  const filter = queryFilter();
  const tautanEkspor = `/super-admin/audit/ekspor${filter ? `?${filter}` : ""}`;
  const adaFilter = filter.length > 0;

  const hrefFilter = (ubah: { event?: string; desa?: string }) => {
    const query = new URLSearchParams();
    if (kataKunci) query.set("q", kataKunci);
    const desaBaru = ubah.desa ?? desaTerpilih;
    if (desaBaru) query.set("desa", desaBaru);
    const eventBaru = ubah.event ?? peristiwaTerpilih;
    if (eventBaru) query.set("event", eventBaru);
    const hasil = query.toString();
    return `/super-admin/audit${hasil ? `?${hasil}` : ""}`;
  };

  const aktorUnik = new Set(data.rows.map((item) => item.actorId ?? "sistem")).size;
  const desaUnik = new Set(data.rows.map((item) => item.villageId ?? "platform")).size;
  const jumlahSensitif = data.rows.filter((item) => sensitif(item.event)).length;

  const kelompok: { kunci: string; tanggal: Date; rows: typeof data.rows }[] = [];
  for (const item of data.rows) {
    const tanggal = new Date(item.createdAt);
    const kunci = kunciHari(tanggal);
    const terakhir = kelompok.at(-1);
    if (terakhir?.kunci === kunci) terakhir.rows.push(item);
    else kelompok.push({ kunci, tanggal, rows: [item] });
  }

  return (
    <div className="space-y-6">
      <PlatformPageHeader path="/super-admin/audit" />

      <SaStatStrip
        items={[
          {
            label: adaFilter ? "Peristiwa sesuai filter" : "Total peristiwa",
            nilai: formatNumber(data.total),
            catatan: `${formatNumber(data.pageCount)} halaman`,
            ikon: ScrollText,
            nada: "biru",
          },
          {
            label: "Aktor di halaman ini",
            nilai: formatNumber(aktorUnik),
            catatan: `dari ${formatNumber(desaUnik)} desa/platform`,
            ikon: UserRound,
            nada: "hijau",
          },
          {
            label: "Perlu dicermati",
            nilai: formatNumber(jumlahSensitif),
            catatan: "Login gagal, restore, atau penghapusan di halaman ini",
            ikon: ShieldAlert,
            nada: jumlahSensitif > 0 ? "merah" : "abu",
          },
        ]}
        label="Ringkasan audit"
      />

      <SaPanel
        aksi={
          <>
            <span className="text-xs text-slate-500">
              {formatNumber(data.total)} peristiwa · halaman {formatNumber(data.page)}/
              {formatNumber(data.pageCount)}
            </span>
            <a className={saTombolUtama} download href={tautanEkspor}>
              <Download aria-hidden="true" className="h-4 w-4" />
              Unduh CSV
            </a>
          </>
        }
        ikon={ScrollText}
        judul="Riwayat aktivitas"
        keterangan="Gunakan filter untuk mempersempit peristiwa sebelum mengekspor."
        rapat
      >
        <div className="space-y-4 border-b border-slate-100 p-5">
          <SearchToolbar
            action="/super-admin/audit"
            filters={[
              {
                name: "desa",
                label: "Desa",
                defaultValue: desaTerpilih,
                options: [
                  { value: "", label: "Semua desa & platform" },
                  ...desa.map((item) => ({
                    value: String(item.id),
                    label: item.name || `Desa #${item.id}`,
                  })),
                ],
              },
              {
                name: "event",
                label: "Peristiwa",
                defaultValue: peristiwaTerpilih,
                options: [
                  { value: "", label: "Semua peristiwa" },
                  ...opsiPeristiwa.map(([kode, label]) => ({ value: kode, label })),
                ],
              },
            ]}
            resetHref={adaFilter ? "/super-admin/audit" : undefined}
            search={{
              name: "q",
              label: "Cari peristiwa, aktor, desa, atau sumber daya",
              placeholder: "Cari peristiwa, aktor, desa, atau resource...",
              defaultValue: kataKunci,
              maxLength: 120,
            }}
          />
          <SaChips
            items={PINTASAN.map((item) => ({
              href: hrefFilter({ event: item.event }),
              label: item.label,
              aktif: peristiwaTerpilih === item.event,
            }))}
            label="Pintasan"
          />
        </div>

        {data.rows.length > 0 ? (
          <div>
            {kelompok.map((grup) => (
              <section aria-label={hariTanggal.format(grup.tanggal)} key={grup.kunci}>
                <h3 className="sticky top-16 z-10 border-y border-slate-100 bg-slate-50/95 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 backdrop-blur">
                  {hariTanggal.format(grup.tanggal)}
                </h3>
                <ol className="divide-y divide-slate-100">
                  {grup.rows.map((item) => {
                    const gaya = gayaPeristiwa(item.event);
                    return (
                      <li
                        className={`flex items-start gap-3 px-5 py-3.5 ${sensitif(item.event) ? "bg-red-50/40" : ""}`}
                        key={item.id}
                      >
                        <SaIkon ikon={gaya.ikon} nada={gaya.nada} />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <strong className="text-sm text-slate-900">
                              {labelPeristiwa(item.event)}
                            </strong>
                            <code className="text-[11px] text-slate-400">{item.event}</code>
                          </div>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <UserRound aria-hidden="true" className="h-3.5 w-3.5" />
                              {item.actorName ?? "Sistem"}
                            </span>
                            {item.villageId ? (
                              <Link
                                className="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800 hover:bg-emerald-100"
                                href={hrefFilter({ desa: String(item.villageId) })}
                                title="Tampilkan peristiwa desa ini saja"
                              >
                                {item.villageName ?? `Desa #${item.villageId}`}
                              </Link>
                            ) : (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                                Platform
                              </span>
                            )}
                            <span>
                              {item.resource}
                              {item.resourceId ? ` #${item.resourceId}` : ""}
                            </span>
                            {item.ipAddress ? (
                              <span className="inline-flex items-center gap-1 font-mono">
                                <Globe2 aria-hidden="true" className="h-3.5 w-3.5" />
                                {item.ipAddress}
                              </span>
                            ) : null}
                          </p>
                        </div>
                        <time
                          className="shrink-0 text-xs font-medium tabular-nums text-slate-500"
                          dateTime={new Date(item.createdAt).toISOString()}
                          title={formatTanggal(item.createdAt)}
                        >
                          {jam.format(new Date(item.createdAt))}
                        </time>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        ) : (
          <div className="p-5">
            <PlatformEmpty
              action={
                adaFilter ? (
                  <ButtonLink variant="secondary" href="/super-admin/audit">
                    Bersihkan filter
                  </ButtonLink>
                ) : undefined
              }
              description={
                adaFilter
                  ? "Tidak ada peristiwa yang cocok dengan kombinasi filter saat ini."
                  : "Belum ada peristiwa audit yang tercatat."
              }
              title="Tidak ada hasil"
            />
          </div>
        )}

        <div className="px-5 pb-4">
          <Pagination
            hrefBase="/super-admin/audit"
            hrefQuery={filter || undefined}
            page={data.page}
            pageCount={data.pageCount}
            summary={
              <span>
                Halaman {formatNumber(data.page)} / {formatNumber(data.pageCount)}
              </span>
            }
          />
        </div>
      </SaPanel>
    </div>
  );
}
