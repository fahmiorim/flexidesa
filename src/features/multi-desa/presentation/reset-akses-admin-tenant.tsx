"use client";

import { useActionState } from "react";

import { createIdleActionState, type ActionState } from "@/lib/action-state";

export interface HasilResetAksesAdmin {
  username: string | null;
  email: string;
  sandiSementara: string;
}

/**
 * Satu-satunya kontrol "Reset akses admin" untuk sebuah tenant.
 *
 * Dipakai panel Konsol Tenant maupun toolbar Detail Domain supaya kedua entry
 * point memakai Server Action, validasi, dan tampilan sandi sementara yang
 * sama. Sandi hanya ditampilkan sekali setelah reset berhasil.
 */
export function ResetAksesAdmin({
  villageId,
  aksi,
  nonaktif = false,
  className = "grid gap-3",
  formClassName = "grid gap-2",
}: {
  villageId: number;
  aksi: (
    state: ActionState<HasilResetAksesAdmin>,
    formData: FormData,
  ) => Promise<ActionState<HasilResetAksesAdmin>>;
  nonaktif?: boolean;
  className?: string;
  formClassName?: string;
}) {
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<HasilResetAksesAdmin>(),
  );

  return (
    <div className={className}>
      <form
        action={formAction}
        className={formClassName}
        onSubmit={(event) => {
          if (!window.confirm("Reset akses administrator desa? Sandi sementara baru akan dibuat dan sandi lama tidak berlaku lagi.")) {
            event.preventDefault();
          }
        }}
      >
        <input type="hidden" name="villageId" value={villageId} />
        <button className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={pending || nonaktif}>
          {pending ? "Mereset..." : "Reset akses admin"}
        </button>
        <span className="text-xs text-slate-500">Sandi sementara ditampilkan sekali setelah reset.</span>
      </form>
      {state.status === "success" ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" aria-live="polite">
          Sandi sementara untuk <strong>{state.data.username ?? state.data.email}</strong>:{" "}
          <code>{state.data.sandiSementara}</code>
        </p>
      ) : null}
      {state.status === "error" ? (
        <span aria-live="polite" className="text-sm font-medium text-red-600">
          {state.message}
        </span>
      ) : null}
    </div>
  );
}
