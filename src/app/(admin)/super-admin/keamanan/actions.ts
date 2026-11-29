"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { cabutSesiSaya } from "@/features/multi-desa/application/keamanan-platform-use-cases";

const HALAMAN = "/super-admin/keamanan";

export async function cabutSesiSayaAction(formData: FormData) {
  await cabutSesiSaya(formData.get("sessionId"));
  revalidatePath(HALAMAN);
  redirect(`${HALAMAN}?sesi-dicabut=1`);
}
