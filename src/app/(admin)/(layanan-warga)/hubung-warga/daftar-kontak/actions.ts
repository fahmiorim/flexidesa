"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { hapusKontakUseCase, village } from "@/features/layanan-warga/kontak/application/use-cases";
import { KONTAK_RESOURCE } from "@/features/layanan-warga/kontak/domain/kontak";

export async function hapusKontakAction(formData: FormData) {
  const idRaw = formData.get("id");
  const id = Number(idRaw);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("Kontak tidak valid.");
  }

  const { villageId } = await village(KONTAK_RESOURCE, "delete");

  await hapusKontakUseCase(villageId, id);
  revalidatePath("/hubung-warga/daftar-kontak");
  redirect("/hubung-warga/daftar-kontak?deleted=1");
}
