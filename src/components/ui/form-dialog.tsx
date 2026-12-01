"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";

import { PesanDialog } from "@/features/multi-desa/presentation/dialog-bagian";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

import { Button, type ButtonVariant } from "./button";
import { tutupDialog } from "./dialog-motion";

type Props = {
  aksi: (state: ActionState<null>, formData: FormData) => Promise<ActionState<null>>;
  judul: string;
  deskripsi?: string;
  label: string;
  labelSimpan: string;
  /** Label tombol simpan ketika Server Action sedang diproses. */
  labelPending?: string;
  children: ReactNode;
  varian?: ButtonVariant;
  /** Kelas tombol pemicu kustom (mis. CSS module halaman). Deprecated: pakai `varian`. */
  kelasTombol?: string;
  /** Buka dialog otomatis, dipakai saat halaman dimuat dengan parameter ubah. */
  bukaAwal?: boolean;
  /** URL tujuan setelah dialog ditutup agar parameter ubah hilang dari alamat. */
  tutupHref?: string;
};

/**
 * Dialog form pemerintahan desa.
 *
 * Dipakai agar menambah/mengubah data tidak berpindah halaman. Form memakai
 * Server Action bergaya `ActionState` sehingga galat validasi tampil di dialog
 * dan dialog baru ditutup setelah penyimpanan berhasil.
 */
export function FormDialog({
  aksi,
  judul,
  deskripsi,
  label,
  labelSimpan,
  labelPending = "Menyimpan...",
  children,
  varian = "primary",
  kelasTombol,
  bukaAwal = false,
  tutupHref,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const id = useId();
  const [state, formAction, pending] = useActionState(aksi, createIdleActionState<null>());

  useEffect(() => {
    if (bukaAwal) dialogRef.current?.showModal();
  }, [bukaAwal]);

  useEffect(() => {
    if (state.status !== "success") return;
    formRef.current?.reset();
    tutupDialog(dialogRef.current);
    if (!tutupHref) router.refresh();
  }, [state, router, tutupHref]);

  return (
    <>
      {kelasTombol ? (
        <button
          className={kelasTombol}
          onClick={() => dialogRef.current?.showModal()}
          type="button"
        >
          {label}
        </button>
      ) : (
        <Button variant={varian} onClick={() => dialogRef.current?.showModal()} type="button">
          {label}
        </Button>
      )}

      <dialog
        aria-labelledby={`${id}-judul`}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-950/40"
        onClick={(event) => {
          if (event.target === dialogRef.current) tutupDialog(dialogRef.current);
        }}
        onClose={() => {
          if (tutupHref) router.replace(tutupHref);
        }}
        ref={dialogRef}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900" id={`${id}-judul`}>{judul}</h2>
            {deskripsi ? <p className="mt-1 text-sm text-slate-500">{deskripsi}</p> : null}
          </div>
          <button
            aria-label="Tutup dialog"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            disabled={pending}
            onClick={() => tutupDialog(dialogRef.current)}
            type="button"
          >
            ✕
          </button>
        </div>

        <form action={formAction} className="grid gap-5 p-5" ref={formRef}>
          {children}
          <PesanDialog state={state} />
          <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4">
            <Button
              variant="secondary"
              disabled={pending}
              onClick={() => tutupDialog(dialogRef.current)}
              type="button"
            >
              Batal
            </Button>
            <Button variant="primary" loading={pending} type="submit">
              {pending ? labelPending : labelSimpan}
            </Button>
          </div>
        </form>
      </dialog>
    </>
  );
}
