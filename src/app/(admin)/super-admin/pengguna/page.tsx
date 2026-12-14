import { Building2, Monitor, ShieldCheck, Users, UserX } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SearchToolbar } from "@/components/ui/search-toolbar";
import { Tabs } from "@/components/ui/tabs";
import { daftarPenggunaDesaTerpaginasi } from "@/features/multi-desa/application/pengguna-desa-use-cases";
import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { SaChips, SaPanel, SaStatStrip } from "@/features/multi-desa/presentation/platform-blocks";
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { formatNumber } from "@/lib/format-tanggal";

import { pastikanSuperAdmin } from "../guard";
import {
  BarisPenggunaDesa,
  DialogTambahPenggunaPlatform,
  KartuPenggunaPlatform,
} from "./pengguna-client";

export const metadata: Metadata = {
  title: "Pengguna",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{
    tab?: string | string[];
    desa?: string | string[];
    q?: string | string[];
    aktif?: string | string[];
    page?: string | string[];
  }>;
};

function satu(nilai: string | string[] | undefined): string {
  return (Array.isArray(nilai) ? nilai[0] : nilai)?.trim() ?? "";
}

export default async function SuperAdminPenggunaPage({ searchParams }: Props) {
  const user = await pastikanSuperAdmin();
  const params = await searchParams;

  const tab = satu(params.tab) === "desa" ? "desa" : "platform";
  const desaParam = satu(params.desa);
  const kataKunci = satu(params.q).slice(0, 120);
  const statusAktif = ["aktif", "nonaktif"].includes(satu(params.aktif))
    ? satu(params.aktif)
    : "semua";
  const halaman = /^\d+$/.test(satu(params.page))
    ? Math.max(1, Math.min(100_000, Number(satu(params.page))))
    : 1;
  const villageId = /^\d{1,9}$/.test(desaParam) ? Number.parseInt(desaParam, 10) : undefined;

  const [penggunaPlatform, direktoriDesa, desa, desaNonaktif] = await Promise.all([
    daftarPenggunaPlatform(),
    daftarPenggunaDesaTerpaginasi({
      q: kataKunci || undefined,
      villageId,
      aktif: statusAktif,
      page: halaman,
    }),
    daftarDesaSuperAdmin(),
    // Hanya angka total akun desa nonaktif untuk ringkasan; baris diabaikan.
    daftarPenggunaDesaTerpaginasi({ aktif: "nonaktif", page: 1 }),
  ]);

  const platformAktif = penggunaPlatform.filter((item) => item.active).length;
  const sesiPlatform = penggunaPlatform.reduce((total, item) => total + item.sesiAktif, 0);
  const totalPenggunaDesa = desa.reduce((total, item) => total + (item.pengguna ?? 0), 0);
  const desaTerpilih = villageId ? desa.find((item) => item.id === villageId) : undefined;

  /** Tautan direktori desa dengan filter saat ini, menimpa sebagian nilai. */
  const hrefDesa = (ubah: { aktif?: string; desa?: string }) => {
    const query = new URLSearchParams({ tab: "desa" });
    if (kataKunci) query.set("q", kataKunci);
    const nilaiDesa = ubah.desa ?? desaParam;
    if (nilaiDesa) query.set("desa", nilaiDesa);
    const nilaiAktif = ubah.aktif ?? statusAktif;
    if (nilaiAktif !== "semua") query.set("aktif", nilaiAktif);
    return `/super-admin/pengguna?${query.toString()}`;
  };

  const penggunaDesa = direktoriDesa.rows;
  const jumlahHalaman = Math.max(1, Math.ceil(direktoriDesa.total / 25));
  const halamanTampil = direktoriDesa.page;
  const adaFilterDesa = Boolean(kataKunci || villageId || statusAktif !== "semua");
  const queryDirektori = new URLSearchParams({ tab: "desa" });
  if (kataKunci) queryDirektori.set("q", kataKunci);
  if (desaParam) queryDirektori.set("desa", desaParam);
  if (statusAktif !== "semua") queryDirektori.set("aktif", statusAktif);

  return (
    <div className="space-y-6">
      <PlatformPageHeader path="/super-admin/pengguna" />

      <SaStatStrip
        items={[
          {
            label: "Akun platform",
            nilai: formatNumber(penggunaPlatform.length),
            catatan: `${formatNumber(platformAktif)} aktif`,
            ikon: ShieldCheck,
            nada: "biru",
            href: "/super-admin/pengguna",
          },
          {
            label: "Sesi platform aktif",
            nilai: formatNumber(sesiPlatform),
            catatan: "Perangkat yang sedang masuk",
            ikon: Monitor,
            nada: "langit",
          },
          {
            label: "Pengguna desa",
            nilai: formatNumber(totalPenggunaDesa),
            catatan: `tersebar di ${formatNumber(desa.length)} desa`,
            ikon: Users,
            nada: "hijau",
            href: "/super-admin/pengguna?tab=desa",
          },
          {
            label: "Akun desa nonaktif",
            nilai: formatNumber(desaNonaktif.total),
            catatan: desaNonaktif.total > 0 ? "Tidak bisa masuk" : "Semua akun desa aktif",
            ikon: UserX,
            nada: desaNonaktif.total > 0 ? "kuning" : "abu",
            href: "/super-admin/pengguna?tab=desa&aktif=nonaktif",
          },
        ]}
        label="Ringkasan pengguna"
      />

      <div>
        <Tabs
          active={tab}
          items={[
            {
              href: "/super-admin/pengguna",
              id: "platform",
              label: "Akun Platform",
              count: penggunaPlatform.length,
            },
            {
              href: "/super-admin/pengguna?tab=desa",
              id: "desa",
              label: "Pengguna Desa",
              count: totalPenggunaDesa,
            },
          ]}
          label="Pengguna"
        />

        {tab === "platform" ? (
          <SaPanel
            aksi={<DialogTambahPenggunaPlatform />}
            ikon={ShieldCheck}
            judul="Akun pengelola platform"
            keterangan="Nonaktifkan akun atau cabut sesinya. Akun yang sedang dipakai tidak dapat dinonaktifkan."
          >
            {penggunaPlatform.length === 0 ? (
              <EmptyState
                description="Tambahkan pengguna pertama lewat tombol di atas."
                title="Belum ada akun platform"
              />
            ) : (
              <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {penggunaPlatform.map((item) => (
                  <KartuPenggunaPlatform idSaya={user.id} key={item.id} pengguna={item} />
                ))}
              </ul>
            )}
          </SaPanel>
        ) : (
          <SaPanel
            ikon={Building2}
            judul="Direktori pengguna desa"
            keterangan="Cari akun desa mana pun, lalu nonaktifkan, reset sandi, atau cabut sesinya tanpa membuka konsol desa."
            nada="hijau"
            rapat
          >
            <div className="space-y-4 border-b border-slate-100 p-5">
              <SearchToolbar
                action="/super-admin/pengguna"
                filters={[
                  {
                    name: "desa",
                    label: "Desa",
                    defaultValue: desaParam,
                    options: [
                      { value: "", label: "Semua desa" },
                      ...desa.map((item) => ({
                        value: String(item.id),
                        label: item.name || `Desa #${item.id}`,
                      })),
                    ],
                  },
                ]}
                resetHref={adaFilterDesa ? "/super-admin/pengguna?tab=desa" : undefined}
                search={{
                  name: "q",
                  label: "Cari nama, email, username, atau desa",
                  placeholder: "Cari nama, email, username, atau desa...",
                  defaultValue: kataKunci,
                  maxLength: 120,
                }}
              >
                <input name="tab" type="hidden" value="desa" />
                {statusAktif !== "semua" ? (
                  <input name="aktif" type="hidden" value={statusAktif} />
                ) : null}
              </SearchToolbar>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SaChips
                  items={[
                    {
                      href: hrefDesa({ aktif: "semua" }),
                      label: "Semua",
                      aktif: statusAktif === "semua",
                    },
                    {
                      href: hrefDesa({ aktif: "aktif" }),
                      label: "Aktif",
                      aktif: statusAktif === "aktif",
                    },
                    {
                      href: hrefDesa({ aktif: "nonaktif" }),
                      label: "Nonaktif",
                      jumlah: desaNonaktif.total,
                      aktif: statusAktif === "nonaktif",
                    },
                  ]}
                  label="Status akun"
                />
                {desaTerpilih ? (
                  <a
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                    href={hrefDesa({ desa: "" })}
                  >
                    Desa: {desaTerpilih.name || `Desa #${desaTerpilih.id}`}
                    <span aria-hidden="true">×</span>
                    <span className="sr-only">hapus filter desa</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 bg-slate-50/60 px-5 py-2.5 text-xs text-slate-500">
              <p>
                Menampilkan{" "}
                <strong className="font-semibold text-slate-900">{penggunaDesa.length}</strong> dari{" "}
                <strong className="font-semibold text-slate-900">{direktoriDesa.total}</strong>{" "}
                pengguna
              </p>
              <p>25 data per halaman</p>
            </div>

            {penggunaDesa.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  description={
                    adaFilterDesa
                      ? "Coba ubah filter atau kata kunci."
                      : "Belum ada akun desa terdaftar."
                  }
                  title="Tidak ada pengguna desa"
                />
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 border-t border-slate-100">
                {penggunaDesa.map((item) => (
                  <BarisPenggunaDesa key={item.id} pengguna={item} />
                ))}
              </ul>
            )}

            <div className="px-5 pb-4">
              <Pagination
                hrefBase="/super-admin/pengguna"
                hrefQuery={queryDirektori.toString()}
                page={halamanTampil}
                pageCount={jumlahHalaman}
                summary={`Halaman ${halamanTampil} dari ${jumlahHalaman}`}
              />
            </div>
          </SaPanel>
        )}
      </div>
    </div>
  );
}
