"use client";

import { ArrowRight, Building2, CheckCircle2, Globe, Palette } from "lucide-react";
import Link from "next/link";
import { useActionState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

export interface PilihanPaketBaru {
  versionId: number;
  planName: string;
  version: number;
}

/**
 * Form tambah desa (sederhana).
 *
 * Hanya berisi field yang diwajibkan skema `desaBaruSchema`: identitas desa,
 * paket awal, dan akun administrator pertama. Detail wilayah, subdomain, dan
 * tema dapat dilengkapi belakangan dari halaman desa.
 */
export function FormTambahDesa({
  aksi,
  pilihan,
}: {
  aksi: (
    state: ActionState<{ id: number; slug: string }>,
    formData: FormData,
  ) => Promise<ActionState<{ id: number; slug: string }>>;
  pilihan: readonly PilihanPaketBaru[];
}) {
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ id: number; slug: string }>(),
  );

  if (state.status === "success" && state.data) {
    return <BerhasilDibuat id={state.data.id} pesan={state.message} />;
  }

  return (
    <form action={formAction} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="grid gap-6">
        {state.status === "error" ? (
          <p
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {state.message}
          </p>
        ) : null}

        <Bagian
          nomor={1}
          judul="Identitas desa"
          keterangan="Nama, kode Kemendagri, dan domain bila sudah ada."
        >
          <FormField
            error={state.status === "error" ? state.fieldErrors?.name?.[0] : undefined}
            helpText="Nama resmi desa, minimal 3 karakter."
            label="Nama desa"
            name="name"
            required
          />
          <FormField
            error={state.status === "error" ? state.fieldErrors?.code?.[0] : undefined}
            helpText="Kode desa Kemendagri, 10 digit angka."
            inputMode="numeric"
            label="Kode desa"
            maxLength={10}
            name="code"
            pattern="[0-9]{10}"
            required
          />
          <FormField
            error={state.status === "error" ? state.fieldErrors?.domain?.[0] : undefined}
            helpText="Kosongkan bila desa belum punya domain — subdomain platform dibuat otomatis. Masukkan hostname saja, tanpa http:// atau https://."
            autoComplete="off"
            label="Domain (opsional)"
            maxLength={253}
            name="domain"
            placeholder="desa-sukamaju.id"
          />
        </Bagian>
        <Bagian
          nomor={2}
          judul="Paket & kuota"
          keterangan="Menentukan modul dan batas penyimpanan desa."
        >
          <FormField
            error={state.status === "error" ? state.fieldErrors?.planVersionId?.[0] : undefined}
            helpText="Paket menentukan modul yang dapat dipakai desa sejak hari pertama."
            kind="select"
            label="Paket"
            name="planVersionId"
            options={[
              { value: "", label: "Pilih paket", disabled: true },
              ...pilihan.map((item) => ({
                value: String(item.versionId),
                label: `${item.planName} (v${item.version})`,
              })),
            ]}
            required
          />
          <FormField
            error={state.status === "error" ? state.fieldErrors?.kuotaMediaMb?.[0] : undefined}
            helpText="Dalam MB; kosongkan bila tanpa batas."
            label="Kuota media (opsional)"
            min={1}
            name="kuotaMediaMb"
            type="number"
          />
        </Bagian>
        <Bagian
          nomor={3}
          judul="Administrator pertama"
          keterangan="Akun ini dipakai admin desa untuk masuk pertama kali."
        >
          <FormField
            error={state.status === "error" ? state.fieldErrors?.adminName?.[0] : undefined}
            label="Nama administrator"
            name="adminName"
            required
          />
          <FormField
            error={state.status === "error" ? state.fieldErrors?.adminUsername?.[0] : undefined}
            helpText="3–50 karakter: huruf, angka, titik, dan garis."
            autoComplete="username"
            label="Username administrator"
            name="adminUsername"
            required
          />
          <FormField
            error={state.status === "error" ? state.fieldErrors?.adminEmail?.[0] : undefined}
            label="Email administrator"
            name="adminEmail"
            required
            type="email"
          />
          <FormField
            error={state.status === "error" ? state.fieldErrors?.adminPassword?.[0] : undefined}
            helpText="Minimal 8 karakter."
            autoComplete="new-password"
            label="Sandi administrator"
            name="adminPassword"
            required
            type="password"
          />
          <FormField
            error={
              state.status === "error" ? state.fieldErrors?.adminPasswordConfirm?.[0] : undefined
            }
            autoComplete="new-password"
            label="Konfirmasi sandi"
            name="adminPasswordConfirm"
            required
            type="password"
          />
        </Bagian>
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          <Button disabled={pending || pilihan.length === 0} loading={pending} type="submit">
            {pending ? "Membuat desa..." : "Buat desa"}
          </Button>
          <Link
            className="text-sm font-medium text-slate-500 hover:text-slate-800"
            href="/super-admin/desa"
          >
            Batal
          </Link>
        </div>
      </div>
      <aside className="h-fit rounded-2xl border border-blue-100 bg-blue-50/60 p-5 text-sm text-slate-600 lg:sticky lg:top-24">
        <p className="font-semibold text-slate-900">Setelah desa dibuat</p>
        <ol className="mt-3 space-y-3">
          <li className="flex gap-2">
            <Globe aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            Hubungkan domain sendiri, atau pakai subdomain platform yang dibuat otomatis.
          </li>
          <li className="flex gap-2">
            <Palette aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            Pilih satu dari 16 tema website.
          </li>
          <li className="flex gap-2">
            <Building2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            Bagikan username dan sandi ke admin desa.
          </li>
        </ol>
        <p className="mt-4 text-xs text-slate-500">
          Detail wilayah dan profil bisa dilengkapi admin desa nanti.
        </p>
      </aside>
    </form>
  );
}

function Bagian({
  nomor,
  judul,
  keterangan,
  children,
}: {
  nomor: number;
  judul: string;
  keterangan: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="rounded-2xl border border-slate-200 p-5">
      <legend className="flex items-center gap-2 px-1 text-sm font-semibold text-slate-900">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
          {nomor}
        </span>
        {judul}
      </legend>
      <p className="mb-4 text-sm text-slate-500">{keterangan}</p>
      <div className="grid items-start gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function BerhasilDibuat({ id, pesan }: { id: number; pesan?: string }) {
  const langkah = [
    {
      href: `/super-admin/domain?desa=${id}`,
      judul: "Hubungkan domain",
      isi: "Lewati bila desa memakai subdomain platform.",
      Ikon: Globe,
    },
    {
      href: `/super-admin/tema?desa=${id}`,
      judul: "Pilih tema website",
      isi: "16 tema siap pakai sesuai karakter desa.",
      Ikon: Palette,
    },
    {
      href: "/super-admin/desa",
      judul: "Buka daftar desa",
      isi: "Atur paket, kuota, atau masuk sebagai admin.",
      Ikon: Building2,
    },
  ];
  return (
    <div className="py-4 text-center" role="status">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
      </span>
      <h2 className="mt-3 text-lg font-semibold text-slate-900">Desa berhasil dibuat</h2>
      <p className="mt-1 text-sm text-slate-500">
        {pesan ?? "Lanjutkan langkah berikut agar website desa siap tayang."}
      </p>
      <div className="mx-auto mt-6 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
        {langkah.map(({ href, judul, isi, Ikon }) => (
          <Link
            className="group rounded-2xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            href={href}
            key={judul}
          >
            <Ikon aria-hidden="true" className="h-5 w-5 text-blue-600" />
            <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-slate-900">
              {judul}
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100"
              />
            </p>
            <p className="mt-1 text-xs text-slate-500">{isi}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
