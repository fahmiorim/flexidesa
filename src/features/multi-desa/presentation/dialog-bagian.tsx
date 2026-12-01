"use client";

import type { ActionState } from "@/lib/action-state";

/**
 * Potongan markup yang dipakai semua dialog konsol platform: pesan hasil aksi
 * dan galat per field. Dipisah agar dialog tidak menyalin markup yang sama.
 */

export function PesanDialog({ state }: { state: ActionState<unknown> }) {
  if (state.status === "idle") return null;

  const error = state.status === "error";
  return (
    <p
      className={error ? "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" : "rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"}
      role={error ? "alert" : "status"}
    >
      {state.message}
    </p>
  );
}

export function GalatField({ pesan }: { pesan?: string }) {
  if (!pesan) return null;
  return (
    <span className="text-xs font-medium text-red-600" role="alert">
      {pesan}
    </span>
  );
}
