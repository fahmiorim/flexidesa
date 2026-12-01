"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";

import type { ActionState } from "@/lib/action-state";

import { PesanDialog } from "./dialog-bagian";

/**
 * Tombol + dialog untuk aksi panel Kelola tenant.
 *
 * Aksi yang meminta input (tambah domain, kuota media, konfirmasi purge)
 * memakai dialog agar isi panel tetap ringkas dan daftar tenant tidak terdorong
 * ke bawah oleh form yang menetap. Server Action dan validasinya tidak berubah:
 * komponen ini hanya memindahkan tampilan dan meneruskan FormData yang sama.
 *
 * Detail hasil aksi (mis. nama berkas ekspor) disampaikan lewat pesan sukses
 * `ActionState` — BUKAN lewat fungsi render. Fungsi render tidak bisa
 * dikirim melewati batas Server/Client Component dan sempat membuat halaman
 * detail desa 500 di produksi (Des 2026).
 */
export function DialogFormTenant<T>({
  aksi,
  stateAwal,
  judul,
  deskripsi,
  labelPemicu,
  labelSubmit,
  labelBatal = "Batal",
  labelPending,
  kelasPemicu = "inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50",
  kelasSubmit = "inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50",
  tutupSetelahSukses = true,
  nonaktif = false,
  konfirmasi,
  children,
}: {
  aksi: (state: ActionState<T>, formData: FormData) => Promise<ActionState<T>>;
  stateAwal: ActionState<T>;
  judul: string;
  deskripsi: ReactNode;
  labelPemicu: string;
  labelSubmit: string;
  labelBatal?: string;
  labelPending?: string;
  kelasPemicu?: string;
  kelasSubmit?: string;
  /** `false` bila hasil aksi harus tetap terbaca setelah selesai (mis. purge). */
  tutupSetelahSukses?: boolean;
  /** Menonaktifkan tombol pemicu, mis. ketika data tenant sudah di-purge. */
  nonaktif?: boolean;
  /** Pesan konfirmasi sebelum aksi dikirim. */
  konfirmasi?: string;
  children?: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const id = useId();
  const [state, formAction, pending] = useActionState(aksi, stateAwal);
  const selesai = state.status === "success";

  // Aksi yang mengubah data harus langsung terlihat pada baris di belakang dialog.
  useEffect(() => {
    if (!selesai) return;
    router.refresh();
    if (tutupSetelahSukses) dialogRef.current?.close();
  }, [selesai, router, tutupSetelahSukses]);

  return (
    <>
      <button
        className={kelasPemicu}
        disabled={nonaktif}
        onClick={() => dialogRef.current?.showModal()}
        type="button"
      >
        {labelPemicu}
      </button>

      <dialog
        aria-labelledby={`${id}-judul`}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-950/40"
        ref={dialogRef}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-950" id={`${id}-judul`}>{judul}</h2>
            {deskripsi ? <p className="mt-1 text-sm leading-6 text-slate-600">{deskripsi}</p> : null}
          </div>
          <button
            aria-label="Tutup dialog"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            ✕
          </button>
        </div>

        <form
          action={formAction}
          className="grid gap-5 p-5"
          onSubmit={(event) => {
            if (konfirmasi && !window.confirm(konfirmasi)) event.preventDefault();
          }}
        >
          {children}

          <PesanDialog state={state} />

          {selesai && !tutupSetelahSukses ? (
            <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4">
              <button
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                onClick={() => dialogRef.current?.close()}
                type="button"
              >
                Tutup
              </button>
            </div>
          ) : (
            <div className="flex flex-col-reverse justify-end gap-2 border-t border-slate-200 pt-4 sm:flex-row">
              <button
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                onClick={() => dialogRef.current?.close()}
                type="button"
              >
                {labelBatal}
              </button>
              <button className={`${kelasSubmit} disabled:cursor-not-allowed disabled:opacity-50`} disabled={pending} type="submit">
                {pending ? (labelPending ?? "Menyimpan...") : labelSubmit}
              </button>
            </div>
          )}
        </form>
      </dialog>
    </>
  );
}
