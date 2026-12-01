"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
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

  return (
    <form action={formAction} className="grid gap-4">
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
          className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
          role="status"
        >
          {state.message}{" "}
          <ButtonLink href={`/super-admin/desa/${state.data.slug}`} variant="secondary">
            Lihat desa
          </ButtonLink>
        </p>
      ) : null}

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
        error={state.status === "error" ? state.fieldErrors?.adminPasswordConfirm?.[0] : undefined}
        autoComplete="new-password"
        label="Konfirmasi sandi"
        name="adminPasswordConfirm"
        required
        type="password"
      />
      <FormField
        error={state.status === "error" ? state.fieldErrors?.kuotaMediaMb?.[0] : undefined}
        helpText="Dalam MB; kosongkan bila tanpa batas."
        label="Kuota media (opsional)"
        min={1}
        name="kuotaMediaMb"
        type="number"
      />

      <div>
        <Button disabled={pending || pilihan.length === 0} loading={pending} type="submit">
          {pending ? "Membuat desa..." : "Buat desa"}
        </Button>
      </div>
    </form>
  );
}
