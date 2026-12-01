"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

import { PesanDialog } from "./dialog-bagian";

type AksiPeriksa = (
  state: ActionState<null>,
  formData: FormData,
) => Promise<ActionState<null>>;

/** Menjalankan pemeriksaan domain dan menampilkan hasilnya tanpa meninggalkan halaman. */
export function TombolPeriksaDomain({
  aksi,
  konfirmasi,
  label = "Periksa ulang",
}: {
  aksi: AksiPeriksa;
  konfirmasi: string;
  label?: string;
}) {
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<null>(),
  );

  return (
    <form
      action={formAction}
      className="grid min-w-36 gap-2"
      onSubmit={(event) => {
        if (!window.confirm(konfirmasi)) event.preventDefault();
      }}
    >
      <Button disabled={pending} loading={pending} size="sm" type="submit" variant="secondary">
        {pending ? "Memeriksa..." : label}
      </Button>
      <PesanDialog state={state} />
    </form>
  );
}
