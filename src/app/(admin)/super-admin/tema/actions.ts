"use server";

import { revalidatePath } from "next/cache";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  buatTemplateWebsiteBaru,
  distribusikanVersiTemplateWebsite,
  gantiTemplateDesa,
  tambahkanPaketKeKatalog,
  ubahStatusTemplateWebsiteData,
  ubahTemplateWebsiteData,
} from "@/features/multi-desa/application/template-website-use-cases";
import type { StatusTemplate, TokenTemplate } from "@/features/multi-desa/domain/template-website";
import { successState, toErrorState, type ActionState } from "@/lib/action-state";

/**
 * Server Action katalog tema website.
 *
 * Hanya memetakan FormData ke use case. Guard Super Admin, validasi Zod, dan
 * audit tetap berada di application layer; id dari form tidak dianggap bukti
 * otorisasi.
 */

const HALAMAN = "/super-admin/tema";

function tokenDari(formData: FormData): TokenTemplate {
  return {
    primary: String(formData.get("primary") ?? ""),
    secondary: String(formData.get("secondary") ?? ""),
    accent: String(formData.get("accent") ?? ""),
    background: String(formData.get("background") ?? ""),
    surface: String(formData.get("surface") ?? ""),
    text: String(formData.get("text") ?? ""),
    fontHeading: String(formData.get("fontHeading") ?? "") as TokenTemplate["fontHeading"],
    radius: String(formData.get("radius") ?? "") as TokenTemplate["radius"],
    style: String(formData.get("style") ?? "") as TokenTemplate["style"],
    layout: String(formData.get("layout") ?? "klasik") as TokenTemplate["layout"],
    judulHero: String(formData.get("judulHero") ?? "").trim(),
    subHero: String(formData.get("subHero") ?? "").trim(),
    taglineFooter: String(formData.get("taglineFooter") ?? "").trim(),
  };
}

function tagsDari(formData: FormData): string[] {
  return String(formData.get("tags") ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export async function buatTemplateAction(
  _state: ActionState<{ id: number; versiBaru: boolean }>,
  formData: FormData,
): Promise<ActionState<{ id: number; versiBaru: boolean }>> {
  try {
    await requireSuperAdmin();
    const hasil = await buatTemplateWebsiteBaru({
      name: formData.get("name"),
      slug: formData.get("slug"),
      category: formData.get("category"),
      description: formData.get("description"),
      version: formData.get("version"),
      tags: tagsDari(formData),
      tokens: tokenDari(formData),
    });

    revalidatePath(HALAMAN);
    return successState("Tema disimpan sebagai draf.", {
      id: hasil.id,
      versiBaru: false,
    });
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahTemplateAction(
  _state: ActionState<{ id: number; versiBaru: boolean }>,
  formData: FormData,
): Promise<ActionState<{ id: number; versiBaru: boolean }>> {
  try {
    await requireSuperAdmin();
    const id = Number(formData.get("id"));
    const hasil = await ubahTemplateWebsiteData({
      id,
      name: formData.get("name"),
      category: formData.get("category"),
      description: formData.get("description"),
      version: formData.get("version"),
      tags: tagsDari(formData),
      tokens: tokenDari(formData),
      changelog: formData.get("changelog"),
    });

    revalidatePath(HALAMAN);
    revalidatePath(`${HALAMAN}/${id}`);
    return successState(
      hasil.versiBaru ? "Tema dan versi baru disimpan." : "Perubahan tema disimpan.",
      { id, versiBaru: hasil.versiBaru },
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function gantiTemplateDesaAction(
  _state: ActionState<{ jumlah: number }>,
  formData: FormData,
): Promise<ActionState<{ jumlah: number }>> {
  try {
    await requireSuperAdmin();
    const id = Number(formData.get("id"));
    const hasil = await gantiTemplateDesa({
      villageId: formData.get("villageId"),
      templateId: id,
    });
    revalidatePath(HALAMAN);
    revalidatePath(`${HALAMAN}/${id}`);
    return successState(`Tema diterapkan ke desa #${hasil.villageId}.`, { jumlah: 1 });
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahStatusTemplateAction(
  _state: ActionState<{ status: StatusTemplate }>,
  formData: FormData,
): Promise<ActionState<{ status: StatusTemplate }>> {
  try {
    await requireSuperAdmin();
    const hasil = await ubahStatusTemplateWebsiteData({
      id: formData.get("id"),
      status: formData.get("status"),
    });
    const id = Number(formData.get("id"));

    revalidatePath(HALAMAN);
    revalidatePath(`${HALAMAN}/${id}`);
    return successState(
      hasil.status === "published"
        ? "Tema diterbitkan dan tersedia untuk dipakai desa."
        : hasil.status === "archived"
          ? "Tema diarsipkan dari pilihan aktif."
          : "Tema dikembalikan ke draf.",
      hasil,
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function distribusiTemplateAction(
  _state: ActionState<{ jumlah: number }>,
  formData: FormData,
): Promise<ActionState<{ jumlah: number }>> {
  try {
    await requireSuperAdmin();
    const id = Number(formData.get("id"));
    const hasil = await distribusikanVersiTemplateWebsite({
      id,
      villageIds: formData.getAll("villageIds").map((value) => String(value)),
    });

    revalidatePath(HALAMAN);
    revalidatePath(`${HALAMAN}/${id}`);
    return successState(`${hasil.jumlah} desa diperbarui ke versi terbaru.`, hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

export async function tambahPaketKatalogAction(
  _state: ActionState<{ id: number; status: StatusTemplate }>,
  formData: FormData,
): Promise<ActionState<{ id: number; status: StatusTemplate }>> {
  try {
    await requireSuperAdmin();
    const hasil = await tambahkanPaketKeKatalog({
      paket: formData.get("paket"),
      terbitkan: formData.get("terbitkan") === "1",
    });

    revalidatePath(HALAMAN);
    revalidatePath(`${HALAMAN}/${hasil.id}`);
    return successState(
      hasil.status === "published"
        ? "Tema ditambahkan dan diterbitkan. Desa sudah dapat memilihnya."
        : "Tema ditambahkan sebagai draf. Periksa lalu terbitkan dari halaman detail.",
      hasil,
    );
  } catch (error) {
    return toErrorState(error);
  }
}
