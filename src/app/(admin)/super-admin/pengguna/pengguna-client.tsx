"use client";

import { useActionState } from "react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormDialog } from "@/components/ui/form-dialog";
import { FormField } from "@/components/ui/form-field";
import { SecondaryText } from "@/components/ui/secondary-text";
import { StatusBadge } from "@/components/ui/status-badge";
import type { HasilResetSandiDesa } from "@/features/multi-desa/application/pengguna-desa-use-cases";
import type { HasilResetSandiPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { Cell, Row } from "@/features/multi-desa/presentation/platform-table";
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
  if (!nilai) return <SecondaryText>Belum pernah</SecondaryText>;
  return <>{formatTanggal(nilai)}</>;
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
}) {
  return (
    <div className="flex min-w-60 flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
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
            variant={pengguna.active ? "danger" : "secondary"}
          >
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

export function BarisPenggunaPlatform({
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
    <Row>
      <Cell>
        <strong>{pengguna.name}</strong>
        <SecondaryText>{pengguna.email}</SecondaryText>
      </Cell>
      <Cell>
        {pengguna.username ?? <SecondaryText>—</SecondaryText>}
        {diriSendiri ? <SecondaryText>Akun Anda</SecondaryText> : null}
      </Cell>
      <Cell>{pengguna.roleName ?? <SecondaryText>Tanpa role</SecondaryText>}</Cell>
      <Cell>
        <StatusBadge tone={pengguna.active ? "success" : "warning"}>
          {pengguna.active ? "Aktif" : "Nonaktif"}
        </StatusBadge>
      </Cell>
      <Cell numeric>{pengguna.sesiAktif}</Cell>
      <Cell>
        <LoginTerakhir nilai={pengguna.lastLoginAt} />
      </Cell>
      <Cell className="align-top">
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
      </Cell>
    </Row>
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
    <Row>
      <Cell>
        <strong>{pengguna.name}</strong>
        <SecondaryText>{pengguna.email}</SecondaryText>
      </Cell>
      <Cell>{pengguna.username ?? <SecondaryText>—</SecondaryText>}</Cell>
      <Cell>
        {pengguna.villageName ?? <SecondaryText>Tanpa nama</SecondaryText>}
        <SecondaryText>#{pengguna.villageId}</SecondaryText>
      </Cell>
      <Cell>{pengguna.roleName ?? <SecondaryText>Tanpa role</SecondaryText>}</Cell>
      <Cell>
        <StatusBadge tone={pengguna.active ? "success" : "warning"}>
          {pengguna.active ? "Aktif" : "Nonaktif"}
        </StatusBadge>
      </Cell>
      <Cell numeric>{pengguna.sesiAktif}</Cell>
      <Cell>
        <LoginTerakhir nilai={pengguna.lastLoginAt} />
      </Cell>
      <Cell className="align-top">
        <AksiBaris
          cabutAction={cabutAction}
          cabutPending={cabutPending}
          cabutState={cabutState}
          pengguna={pengguna}
          resetAction={resetAction}
          resetPending={resetPending}
          resetState={resetState}
          statusAction={statusAction}
          statusPending={statusPending}
          statusState={statusState}
        />
      </Cell>
    </Row>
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
