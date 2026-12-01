"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { keluarDariImpersonasi } from "@/features/multi-desa/application/impersonasi-use-cases";

/**
 * Server Action bersama konsol Super Admin.
 *
 * Hanya berisi aksi lintas halaman (keluar dari impersonasi dipakai layout
 * admin untuk banner). Aksi tiap bagian tinggal di `actions.ts` bagiannya
 * masing-masing.
 */
export async function keluarImpersonasiAction(): Promise<never> {
  await keluarDariImpersonasi();
  revalidatePath("/super-admin/desa");
  revalidatePath("/super-admin/pengguna");
  revalidatePath("/super-admin");
  redirect("/super-admin");
}
