"use server";

import { revalidatePath } from "next/cache";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { terapkanTemaDesa } from "@/features/multi-desa/application/tema-use-cases";
import { successState, toErrorState, type ActionState } from "@/lib/action-state";

/** Server Action pemilihan tema: hanya memetakan FormData ke use case. */
export async function terapkanTemaAction(
  _state: ActionState<{ villageId: number }>,
  formData: FormData,
): Promise<ActionState<{ villageId: number }>> {
  try {
    await requireSuperAdmin();
    const hasil = await terapkanTemaDesa({
      villageId: formData.get("villageId"),
      slug: formData.get("slug"),
    });

    revalidatePath("/super-admin/tema");
    revalidatePath("/super-admin/desa");
    revalidatePath("/super-admin/desa/[slug]", "page");
    return successState("Tema diterapkan. Situs publik desa langsung memakainya.", hasil);
  } catch (error) {
    return toErrorState(error);
  }
}
