"use client";

import { Clock3, KeyRound, LogOut, Monitor, Power } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormDialog } from "@/components/ui/form-dialog";
import { FormField } from "@/components/ui/form-field";
import type { HasilResetSandiDesa } from "@/features/multi-desa/application/pengguna-desa-use-cases";
import type { HasilResetSandiPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import {
  SaInisial,
  saPanel,
  SaStatusTitik,
  waktuRelatif,
} from "@/features/multi-desa/presentation/platform-blocks";
import { createIdleActionState, successState, type ActionState } from "@/lib/action-state";
import { formatTanggal } from "@/lib/format-tanggal";

import {
  buatPenggunaAction,
  cabutSesiPenggunaAction,
  cabutSesiPenggunaDesaAction,
  resetSandiPenggunaAction,
  resetSandiPenggunaDesaAction,
  ubahStatusPenggunaAction,
  ubahStatusPenggunaDesaAction,
} from "./actions";

/**
 * Baris tabel dan dialog tambah halaman Pengguna.
 *
 * Setiap baris memakai `useActionState` sendiri agar kegagalan satu aksi
 * tidak mengosongkan pesan baris lain, dan agar sandi sementara hasil reset
 * hanya tampil di baris yang direset — sekali saja, lalu hilang saat halaman
 * dimuat ulang (state baris kembali `idle`).
 */

interface PenggunaPlatformTampil {
  id: string;
  name: string;
  email: string;
  username: string | null;
  roleName: string | null;
  active: boolean;
  lastLoginAt: Date | null;
  sesiAktif: number;
}

interface PenggunaDesaTampil {
  id: string;
  name: string;
  email: string;
  username: string | null;
  villageId: number;
  villageName: string | null;
  roleName: string | null;
  active: boolean;
  lastLoginAt: Date | null;
  sesiAktif: number;
}

function Pesan({ state }: { state: ActionState<unknown> }) {
  if (state.status === "idle") return null;
  return <Alert variant={state.status === "error" ? "error" : "info"}>{state.message}</Alert>;
}

function LoginTerakhir({ nilai }: { nilai: Date | null }) {
  return (
    <span
      className="inline-flex items-center gap-1"
      title={nilai ? formatTanggal(nilai) : undefined}
    >
      <Clock3 aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
      {nilai ? `Login ${waktuRelatif(nilai)}` : "Belum pernah login"}
    </span>
  );
}

function Sesi({ jumlah }: { jumlah: number }) {
  return (
    <span className={`inline-flex items-center gap-1 ${jumlah > 0 ? "text-blue-700" : ""}`}>
      <Monitor aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
      {jumlah > 0 ? `${jumlah} sesi aktif` : "Tidak ada sesi"}
    </span>
  );
}

function AksiBaris({
  pengguna,
  statusState,
  statusAction,
  statusPending,
  resetState,
  resetAction,
  resetPending,
  cabutState,
  cabutAction,
  cabutPending,
  labelNonaktif,
  rataKanan,
}: {
  pengguna: { id: string; active: boolean; sesiAktif: number };
  statusState: ActionState<{ active: boolean }>;
  statusAction: (formData: FormData) => void;
  statusPending: boolean;
  resetState: ActionState<HasilResetSandiPlatform | HasilResetSandiDesa>;
  resetAction: (formData: FormData) => void;
  resetPending: boolean;
  cabutState: ActionState<{ jumlah: number }>;
  cabutAction: (formData: FormData) => void;
  cabutPending: boolean;
  labelNonaktif?: { disabled: boolean; title?: string };
  rataKanan?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`flex flex-wrap items-center gap-2 ${rataKanan ? "lg:justify-end" : ""}`}>
        <form
          action={statusAction}
          onSubmit={(event) => {
            if (
              pengguna.active &&
              !window.confirm(
                "Nonaktifkan akun ini? Pengguna tidak dapat masuk sampai akun diaktifkan kembali.",
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input name="id" type="hidden" value={pengguna.id} />
          <input name="active" type="hidden" value={pengguna.active ? "false" : "true"} />
          <Button
            disabled={statusPending || labelNonaktif?.disabled}
            size="sm"
            title={labelNonaktif?.title}
            type="submit"
            variant={pengguna.active ? "danger-ghost" : "secondary"}
          >
            <Power aria-hidden="true" className="h-3.5 w-3.5" />
            {statusPending ? "Menyimpan..." : pengguna.active ? "Nonaktifkan" : "Aktifkan"}
          </Button>
        </form>
        <form
          action={resetAction}
          onSubmit={(event) => {
            if (
              !window.confirm(
                "Reset sandi akun ini? Sandi lama tidak dapat digunakan lagi dan sandi sementara akan ditampilkan setelah proses berhasil.",
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input name="id" type="hidden" value={pengguna.id} />
          <Button disabled={resetPending} size="sm" type="submit" variant="secondary">
            <KeyRound aria-hidden="true" className="h-3.5 w-3.5" />
            {resetPending ? "Mereset..." : "Reset sandi"}
          </Button>
        </form>
        <form
          action={cabutAction}
          onSubmit={(event) => {
            if (
              !window.confirm(
                `Cabut seluruh sesi aktif akun ini (${pengguna.sesiAktif} sesi)? Pengguna harus login kembali.`,
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input name="id" type="hidden" value={pengguna.id} />
          <Button
            disabled={cabutPending || pengguna.sesiAktif === 0}
            size="sm"
            type="submit"
            variant="secondary"
          >
            <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
            {cabutPending ? "Mencabut..." : "Cabut sesi"}
          </Button>
        </form>
      </div>
      <Pesan state={statusState} />
      <Pesan state={resetState} />
      <Pesan state={cabutState} />
      {resetState.status === "success" ? (
        <p
          aria-live="polite"
          className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
        >
          Sandi sementara untuk <strong>{resetState.data.username ?? resetState.data.email}</strong>
          : <code>{resetState.data.sandiSementara}</code>
        </p>
      ) : null}
    </div>
  );
}

export function KartuPenggunaPlatform({
  pengguna,
  idSaya,
}: {
  pengguna: PenggunaPlatformTampil;
  idSaya: string;
}) {
  const [statusState, statusAction, statusPending] = useActionState(
    ubahStatusPenggunaAction,
    createIdleActionState<{ active: boolean }>(),
  );
  const [resetState, resetAction, resetPending] = useActionState(
    resetSandiPenggunaAction,
    createIdleActionState<HasilResetSandiPlatform>(),
  );
  const [cabutState, cabutAction, cabutPending] = useActionState(
    cabutSesiPenggunaAction,
    createIdleActionState<{ jumlah: number }>(),
  );

  const diriSendiri = pengguna.id === idSaya;

  return (
    <li
      className={`${saPanel} flex flex-col p-5 ${diriSendiri ? "border-blue-200 ring-1 ring-blue-100" : ""} ${pengguna.active ? "" : "bg-slate-50/70"}`}
    >
      <div className="flex items-start gap-3">
        <SaInisial nama={pengguna.name} redup={!pengguna.active} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="truncate text-slate-900">{pengguna.name}</strong>
            {diriSendiri ? (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                Akun Anda
              </span>
            ) : null}
          </div>
          <p className="truncate text-sm text-slate-500">{pengguna.email}</p>
        </div>
        <SaStatusTitik aktif={pengguna.active} />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl bg-slate-50 px-3.5 py-3 text-xs text-slate-600">
        <div>
          <dt className="sr-only">Username</dt>
          <dd className="truncate font-medium text-slate-800">@{pengguna.username ?? "—"}</dd>
        </div>
        <div>
          <dt className="sr-only">Role</dt>
          <dd className="truncate">{pengguna.roleName ?? "Tanpa role"}</dd>
        </div>
        <div>
          <dt className="sr-only">Sesi</dt>
          <dd>
            <Sesi jumlah={pengguna.sesiAktif} />
          </dd>
        </div>
        <div>
          <dt className="sr-only">Login terakhir</dt>
          <dd>
            <LoginTerakhir nilai={pengguna.lastLoginAt} />
          </dd>
        </div>
      </dl>
      <div className="mt-4 border-t border-slate-100 pt-4">
        <AksiBaris
          cabutAction={cabutAction}
          cabutPending={cabutPending}
          cabutState={cabutState}
          labelNonaktif={
            diriSendiri && pengguna.active
              ? {
                  disabled: true,
                  title: "Akun yang sedang dipakai tidak dapat dinonaktifkan",
                }
              : undefined
          }
          pengguna={pengguna}
          resetAction={resetAction}
          resetPending={resetPending}
          resetState={resetState}
          statusAction={statusAction}
          statusPending={statusPending}
          statusState={statusState}
        />
      </div>
    </li>
  );
}

export function BarisPenggunaDesa({ pengguna }: { pengguna: PenggunaDesaTampil }) {
  const [statusState, statusAction, statusPending] = useActionState(
    ubahStatusPenggunaDesaAction,
    createIdleActionState<{ active: boolean }>(),
  );
  const [resetState, resetAction, resetPending] = useActionState(
    resetSandiPenggunaDesaAction,
    createIdleActionState<HasilResetSandiDesa>(),
  );
  const [cabutState, cabutAction, cabutPending] = useActionState(
    cabutSesiPenggunaDesaAction,
    createIdleActionState<{ jumlah: number }>(),
  );

  return (
    <li
      className={`grid gap-3 px-5 py-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_23.5rem] lg:items-center ${pengguna.active ? "" : "bg-slate-50/70"}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <SaInisial nama={pengguna.name} redup={!pengguna.active} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="truncate text-sm text-slate-900">{pengguna.name}</strong>
            <SaStatusTitik aktif={pengguna.active} />
          </div>
          <p className="truncate text-xs text-slate-500">
            {pengguna.username ? `@${pengguna.username} · ` : ""}
            {pengguna.email}
          </p>
        </div>
      </div>
      <div className="min-w-0 text-sm">
        <Link
          className="font-medium text-slate-800 hover:text-blue-700 hover:underline"
          href={`/super-admin/pengguna?tab=desa&desa=${pengguna.villageId}`}
          title="Tampilkan semua pengguna desa ini"
        >
          {pengguna.villageName ?? "Tanpa nama"}
        </Link>
        <span className="ml-1 text-xs text-slate-400">#{pengguna.villageId}</span>
        <p className="truncate text-xs text-slate-500">{pengguna.roleName ?? "Tanpa role"}</p>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 lg:flex-col">
        <Sesi jumlah={pengguna.sesiAktif} />
        <LoginTerakhir nilai={pengguna.lastLoginAt} />
      </div>
      <AksiBaris
        cabutAction={cabutAction}
        cabutPending={cabutPending}
        cabutState={cabutState}
        pengguna={pengguna}
        rataKanan
        resetAction={resetAction}
        resetPending={resetPending}
        resetState={resetState}
        statusAction={statusAction}
        statusPending={statusPending}
        statusState={statusState}
      />
    </li>
  );
}

/**
 * Dialog tambah akun platform.
 *
 * `FormDialog` memakai `ActionState<null>`; `buatPenggunaAction` mengembalikan
 * `id` akun baru, jadi hasilnya dipetakan ke `null` — id tidak dipakai UI.
 */
async function tambahAksi(
  _state: ActionState<null>,
  formData: FormData,
): Promise<ActionState<null>> {
  const hasil = await buatPenggunaAction(createIdleActionState<{ id: string }>(), formData);
  if (hasil.status === "success") return successState(hasil.message, null);
  return hasil;
}

export function DialogTambahPenggunaPlatform() {
  return (
    <FormDialog
      aksi={tambahAksi}
      deskripsi="Akun langsung menjadi super-admin platform."
      judul="Tambah pengguna platform"
      label="Tambah Akun Platform"
      labelSimpan="Buat pengguna"
    >
      <FormField label="Nama lengkap" maxLength={255} minLength={3} name="name" required />
      <FormField label="Email" maxLength={255} name="email" required type="email" />
      <FormField
        autoComplete="off"
        label="Username"
        maxLength={50}
        minLength={3}
        name="username"
        required
      />
      <FormField
        autoComplete="new-password"
        label="Sandi awal (minimal 12 karakter)"
        maxLength={72}
        minLength={12}
        name="password"
        required
        type="password"
      />
    </FormDialog>
  );
}
