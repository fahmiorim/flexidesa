"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { masukSebagaiAdminDesa } from "@/features/multi-desa/application/impersonasi-use-cases";
import {
  resetAksesAdminDesa,
  ubahKuotaMedia,
  ubahProfilDesa,
  ubahStatusDesa,
} from "@/features/multi-desa/application/kelola-desa-use-cases";
import {
  eksporDataDesa,
  purgeDesa,
} from "@/features/multi-desa/application/lifecycle-desa-use-cases";
import {
  buatDesaBaru,
  requireSuperAdmin,
} from "@/features/multi-desa/application/provisioning-use-cases";
import { gantiTemplateDesa } from "@/features/multi-desa/application/template-website-use-cases";
import {
  createIdleActionState,
  successState,
  toErrorState,
  type ActionState,
} from "@/lib/action-state";
import { formatNumber, formatTanggal } from "@/lib/format-tanggal";

/**
 * Server Action bagian Desa konsol Super Admin.
 *
 * Lapisan route hanya memetakan FormData ke use case; seluruh validasi Zod,
 * otorisasi, dan audit tetap di application layer. `villageId` dari form tidak
 * pernah dianggap bukti otorisasi — use case memanggil `requireSuperAdmin` dan
 * memeriksa desa sebelum mengubah data.
 */

function segarkan(): void {
  revalidatePath("/super-admin");
  revalidatePath("/super-admin/desa");
}

/** Segarkan daftar, ringkasan, dan halaman detail desa yang bersangkutan. */
function segarkanDesa(villageId: unknown): void {
  segarkan();
  const id = Number(villageId);
  if (Number.isSafeInteger(id) && id > 0) revalidatePath(`/super-admin/desa/${id}`);
}

export async function buatDesaAction(
  _state: ActionState<{ id: number }>,
  formData: FormData,
): Promise<ActionState<{ id: number }>> {
  try {
    await requireSuperAdmin();
    const konfirmasi = formData.get("adminPasswordConfirm");
    const hasil = await buatDesaBaru({
      name: formData.get("name"),
      code: formData.get("code"),
      domain: formData.get("domain") ?? "",
      planVersionId: formData.get("planVersionId") ?? "",
      adminName: formData.get("adminName"),
      adminUsername: formData.get("adminUsername"),
      adminEmail: formData.get("adminEmail"),
      adminPassword: formData.get("adminPassword"),
      adminPasswordConfirm:
        typeof konfirmasi === "string" && konfirmasi !== "" ? konfirmasi : undefined,
      kuotaMediaMb: formData.get("kuotaMediaMb") ?? "",
    });

    segarkan();
    return successState("Desa baru berhasil dibuat.", hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahStatusAction(
  _state: ActionState<{ active: boolean }>,
  formData: FormData,
): Promise<ActionState<{ active: boolean }>> {
  try {
    await requireSuperAdmin();
    const hasil = await ubahStatusDesa({
      villageId: formData.get("villageId"),
      active: formData.get("active"),
    });

    segarkanDesa(formData.get("villageId"));
    return successState(
      hasil.active
        ? "Desa diaktifkan kembali; masa tenggang retensi direset."
        : "Desa dinonaktifkan. Masa tenggang retensi 90 hari dimulai.",
      hasil,
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahKuotaAction(
  _state: ActionState<{ kuotaMediaMb: number | null }>,
  formData: FormData,
): Promise<ActionState<{ kuotaMediaMb: number | null }>> {
  try {
    await requireSuperAdmin();
    const hasil = await ubahKuotaMedia({
      villageId: formData.get("villageId"),
      kuotaMediaMb: formData.get("kuotaMediaMb") ?? "",
    });

    segarkanDesa(formData.get("villageId"));
    return successState(
      hasil.kuotaMediaMb === null
        ? "Kuota media dihapus (tanpa batas)."
        : `Kuota media disetel ke ${hasil.kuotaMediaMb} MB.`,
      hasil,
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahProfilDesaAction(
  _state: ActionState<{ name: string }>,
  formData: FormData,
): Promise<ActionState<{ name: string }>> {
  try {
    await requireSuperAdmin();
    const hasil = await ubahProfilDesa({
      villageId: formData.get("villageId"),
      name: formData.get("name"),
      district: formData.get("district") ?? "",
      regency: formData.get("regency") ?? "",
    });

    segarkanDesa(formData.get("villageId"));
    return successState(`Profil desa diperbarui menjadi ${hasil.name}.`, hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

/**
 * Ganti tema desa dari menu Desa.
 *
 * Memakai use case `gantiTemplateDesa` yang sama dengan halaman detail Tema,
 * sehingga validasi (hanya tema terbit), migrasi opsi tenant, dan audit tetap
 * satu jalur. Hanya pemetaan FormData dan revalidasi yang berbeda: halaman
 * detail desa disegarkan, begitu pula katalog tema.
 */
export async function gantiTemaDesaAction(
  _state: ActionState<{ villageId: number; templateId: number }>,
  formData: FormData,
): Promise<ActionState<{ villageId: number; templateId: number }>> {
  try {
    await requireSuperAdmin();
    const hasil = await gantiTemplateDesa({
      villageId: formData.get("villageId"),
      templateId: formData.get("templateId"),
    });

    segarkanDesa(formData.get("villageId"));
    revalidatePath("/super-admin/tema");
    return successState(`Tema diterapkan ke desa #${hasil.villageId}.`, hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

export async function resetAdminAction(
  _state: ActionState<{ username: string | null; email: string; sandiSementara: string }>,
  formData: FormData,
): Promise<ActionState<{ username: string | null; email: string; sandiSementara: string }>> {
  try {
    await requireSuperAdmin();
    const hasil = await resetAksesAdminDesa(formData.get("villageId"));

    segarkanDesa(formData.get("villageId"));
    return successState(
      "Akses administrator desa direset. Sandi sementara hanya ditampilkan sekali ini.",
      hasil,
      "warning",
    );
  } catch (error) {
    return toErrorState(error);
  }
}

/**
 * Masuk sebagai administrator desa (impersonasi).
 *
 * Berhasil langsung mengalihkan ke beranda desa; `redirect` dilempar di luar
 * `try` agar tidak tertelan `toErrorState` menjadi pesan generik.
 */
export async function masukSebagaiAdminAction(
  _state: ActionState<{ villageId: number; targetUserId: string }>,
  formData: FormData,
): Promise<ActionState<{ villageId: number; targetUserId: string }>> {
  await requireSuperAdmin();
  let hasil: Awaited<ReturnType<typeof masukSebagaiAdminDesa>>;
  try {
    hasil = await masukSebagaiAdminDesa(formData.get("villageId"));
  } catch (error) {
    return toErrorState(error);
  }
  segarkan();
  redirect("/beranda");
  return successState("Masuk sebagai administrator desa.", {
    villageId: hasil.villageId,
    targetUserId: hasil.targetUserId,
  });
}

/**
 * Pembungkus void untuk form impersonasi di halaman detail desa.
 *
 * `masukSebagaiAdminAction` mengembalikan `ActionState` sehingga tidak bisa
 * dipakai langsung sebagai `action` form; dan form action inline TIDAK BOLEH
 * dipakai — ia gagal diserialisasi di produksi (500 di /super-admin/desa/[id],
 * Des 2026) walau tidak menutup variabel apa pun. Pembungkus bernama di file
 * "use server" ini adalah satu-satunya pola yang benar, sama seperti
 * pembungkus void di Domain.
 */
export async function masukSebagaiAdminFormAction(formData: FormData): Promise<void> {
  await masukSebagaiAdminAction(
    createIdleActionState<{ villageId: number; targetUserId: string }>(),
    formData,
  );
}

export async function eksporDataAction(
  _state: ActionState<Awaited<ReturnType<typeof eksporDataDesa>>>,
  formData: FormData,
): Promise<ActionState<Awaited<ReturnType<typeof eksporDataDesa>>>> {
  try {
    await requireSuperAdmin();
    const hasil = await eksporDataDesa(formData.get("villageId"));

    segarkanDesa(formData.get("villageId"));
    return successState(
      `Ekspor selesai: ${formatNumber(hasil.jumlahBaris)} baris. Berkas ${hasil.berkas} (${formatNumber(hasil.ukuranByte)} byte), berlaku sampai ${formatTanggal(hasil.kedaluwarsaPada)}.`,
      hasil,
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function purgeAction(
  _state: ActionState<{ jumlahBarisDihapus: number; tabelDiproses: number; mediaDihapus: boolean }>,
  formData: FormData,
): Promise<
  ActionState<{ jumlahBarisDihapus: number; tabelDiproses: number; mediaDihapus: boolean }>
> {
  try {
    await requireSuperAdmin();
    const hasil = await purgeDesa({
      villageId: formData.get("villageId"),
      konfirmasi: formData.get("konfirmasi"),
    });

    segarkan();
    return successState(
      `Data desa di-purge: ${hasil.jumlahBarisDihapus.toLocaleString("id-ID")} baris dari ${hasil.tabelDiproses} tabel. Media ${hasil.mediaDihapus ? "terhapus" : "perlu dibersihkan manual"}.`,
      hasil,
      "warning",
    );
  } catch (error) {
    return toErrorState(error);
  }
}
