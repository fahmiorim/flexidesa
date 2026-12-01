import type { Metadata } from "next";

import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SearchToolbar } from "@/components/ui/search-toolbar";
import { Tabs } from "@/components/ui/tabs";
import { daftarPenggunaDesaTerpaginasi } from "@/features/multi-desa/application/pengguna-desa-use-cases";
import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { daftarDesaSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  HeaderCell,
  Row,
  Table,
  TableScroll,
  TBody,
  THead,
} from "@/features/multi-desa/presentation/platform-table";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";

import { pastikanSuperAdmin } from "../guard";
import {
  BarisPenggunaDesa,
  BarisPenggunaPlatform,
  DialogTambahPenggunaPlatform,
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

  const [penggunaPlatform, direktoriDesa, desa] = await Promise.all([
    daftarPenggunaPlatform(),
    daftarPenggunaDesaTerpaginasi({
      q: kataKunci || undefined,
      villageId,
      aktif: statusAktif,
      page: halaman,
    }),
    daftarDesaSuperAdmin(),
  ]);

  const penggunaDesa = direktoriDesa.rows;
  const jumlahHalaman = Math.max(1, Math.ceil(direktoriDesa.total / 25));
  const halamanTampil = direktoriDesa.page;
  const adaFilterDesa = Boolean(kataKunci || villageId || statusAktif !== "semua");
  const queryDirektori = new URLSearchParams({ tab: "desa" });
  if (kataKunci) queryDirektori.set("q", kataKunci);
  if (desaParam) queryDirektori.set("desa", desaParam);
  if (statusAktif !== "semua") queryDirektori.set("aktif", statusAktif);

  return (
    <>
      <PlatformPageHeader path="/super-admin/pengguna" />
      <Tabs
        active={tab}
        items={[
          { href: "/super-admin/pengguna", id: "platform", label: "Akun Platform" },
          { href: "/super-admin/pengguna?tab=desa", id: "desa", label: "Pengguna Desa" },
        ]}
        label="Pengguna"
      />

      {tab === "platform" ? (
        <PlatformCard
          actions={<DialogTambahPenggunaPlatform />}
          description="Nonaktifkan akun atau cabut sesinya. Akun yang sedang dipakai tidak dapat dinonaktifkan."
          title="Akun pengelola platform"
        >
          {penggunaPlatform.length === 0 ? (
            <EmptyState
              description="Tambahkan pengguna pertama lewat tombol di atas."
              title="Belum ada akun platform"
            />
          ) : (
            <TableScroll frame>
              <Table>
                <THead>
                  <Row>
                    <HeaderCell>Nama</HeaderCell>
                    <HeaderCell>Username</HeaderCell>
                    <HeaderCell>Role</HeaderCell>
                    <HeaderCell>Status</HeaderCell>
                    <HeaderCell numeric>Sesi</HeaderCell>
                    <HeaderCell>Login terakhir</HeaderCell>
                    <HeaderCell>Aksi</HeaderCell>
                  </Row>
                </THead>
                <TBody>
                  {penggunaPlatform.map((item) => (
                    <BarisPenggunaPlatform idSaya={user.id} key={item.id} pengguna={item} />
                  ))}
                </TBody>
              </Table>
            </TableScroll>
          )}
        </PlatformCard>
      ) : (
        <PlatformCard
          description="Cari akun desa mana pun, lalu nonaktifkan, reset sandi, atau cabut sesinya tanpa membuka konsol desa."
          title="Direktori pengguna desa"
        >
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
              {
                name: "aktif",
                label: "Status akun",
                defaultValue: statusAktif,
                options: [
                  { value: "semua", label: "Semua status" },
                  { value: "aktif", label: "Aktif" },
                  { value: "nonaktif", label: "Nonaktif" },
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
          </SearchToolbar>

          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3 text-sm text-slate-600">
            <p>
              Menampilkan{" "}
              <strong className="font-semibold text-slate-900">{penggunaDesa.length}</strong> dari{" "}
              <strong className="font-semibold text-slate-900">{direktoriDesa.total}</strong>{" "}
              pengguna
            </p>
            <p>25 data per halaman</p>
          </div>

          {penggunaDesa.length === 0 ? (
            <EmptyState
              description={
                adaFilterDesa
                  ? "Coba ubah filter atau kata kunci."
                  : "Belum ada akun desa terdaftar."
              }
              title="Tidak ada pengguna desa"
            />
          ) : (
            <TableScroll frame>
              <Table>
                <THead>
                  <Row>
                    <HeaderCell>Nama</HeaderCell>
                    <HeaderCell>Username</HeaderCell>
                    <HeaderCell>Desa</HeaderCell>
                    <HeaderCell>Role</HeaderCell>
                    <HeaderCell>Status</HeaderCell>
                    <HeaderCell numeric>Sesi</HeaderCell>
                    <HeaderCell>Login terakhir</HeaderCell>
                    <HeaderCell>Aksi</HeaderCell>
                  </Row>
                </THead>
                <TBody>
                  {penggunaDesa.map((item) => (
                    <BarisPenggunaDesa key={item.id} pengguna={item} />
                  ))}
                </TBody>
              </Table>
            </TableScroll>
          )}

          <Pagination
            hrefBase="/super-admin/pengguna"
            hrefQuery={queryDirektori.toString()}
            page={halamanTampil}
            pageCount={jumlahHalaman}
            summary={`Halaman ${halamanTampil} dari ${jumlahHalaman}`}
          />
        </PlatformCard>
      )}
    </>
  );
}
