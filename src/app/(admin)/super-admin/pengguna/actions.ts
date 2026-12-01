"use server";

import { revalidatePath } from "next/cache";

import {
  cabutSesiPenggunaDesaDesa,
  resetSandiPenggunaDesaDesa,
  ubahStatusPenggunaDesaDesa,
  type HasilResetSandiDesa,
} from "@/features/multi-desa/application/pengguna-desa-use-cases";
import {
  buatPenggunaPlatformBaru,
  cabutSesiPenggunaPlatformAkun,
  resetSandiPenggunaPlatform,
  ubahStatusPenggunaPlatform,
  type HasilResetSandiPlatform,
} from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { successState, toErrorState, type ActionState } from "@/lib/action-state";

/**
 * Server Action halaman Pengguna konsol Super Admin.
 *
 * Route hanya memetakan FormData ke use case; guard Super Admin, validasi
 * Zod, pembatasan akun platform/desa, dan audit tetap di application layer.
 * `id` dari form tidak pernah dianggap bukti otorisasi; `villageId` tidak
 * pernah dibaca dari form.
 */

const HALAMAN = "/super-admin/pengguna";

function segarkan(): void {
  revalidatePath(HALAMAN);
  revalidatePath("/super-admin");
}

export async function buatPenggunaAction(
  _state: ActionState<{ id: string }>,
  formData: FormData,
): Promise<ActionState<{ id: string }>> {
  try {
    await requireSuperAdmin();
    const hasil = await buatPenggunaPlatformBaru({
      name: formData.get("name"),
      email: formData.get("email"),
      username: formData.get("username"),
      password: formData.get("password"),
    });

    segarkan();
    return successState("Pengguna platform berhasil dibuat.", hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahStatusPenggunaAction(
  _state: ActionState<{ active: boolean }>,
  formData: FormData,
): Promise<ActionState<{ active: boolean }>> {
  try {
    await requireSuperAdmin();
    const hasil = await ubahStatusPenggunaPlatform({
      id: formData.get("id"),
      active: formData.get("active"),
    });

    segarkan();
    return successState(
      hasil.active ? "Akun diaktifkan kembali." : "Akun dinonaktifkan dan seluruh sesinya dicabut.",
      hasil,
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function resetSandiPenggunaAction(
  _state: ActionState<HasilResetSandiPlatform>,
  formData: FormData,
): Promise<ActionState<HasilResetSandiPlatform>> {
  try {
    await requireSuperAdmin();
    const hasil = await resetSandiPenggunaPlatform(formData.get("id"));

    segarkan();
    return successState(
      "Sandi direset. Sandi sementara hanya ditampilkan sekali ini.",
      hasil,
      "warning",
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function cabutSesiPenggunaAction(
  _state: ActionState<{ jumlah: number }>,
  formData: FormData,
): Promise<ActionState<{ jumlah: number }>> {
  try {
    await requireSuperAdmin();
    const hasil = await cabutSesiPenggunaPlatformAkun(formData.get("id"));

    segarkan();
    return successState(`${hasil.jumlah} sesi dicabut.`, hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

export async function ubahStatusPenggunaDesaAction(
  _state: ActionState<{ active: boolean }>,
  formData: FormData,
): Promise<ActionState<{ active: boolean }>> {
  try {
    await requireSuperAdmin();
    const hasil = await ubahStatusPenggunaDesaDesa({
      id: formData.get("id"),
      active: formData.get("active"),
    });
    segarkan();
    return successState(hasil.active ? "Akun diaktifkan." : "Akun dinonaktifkan.", hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

export async function resetSandiPenggunaDesaAction(
  _state: ActionState<HasilResetSandiDesa>,
  formData: FormData,
): Promise<ActionState<HasilResetSandiDesa>> {
  try {
    await requireSuperAdmin();
    const hasil = await resetSandiPenggunaDesaDesa(formData.get("id"));
    segarkan();
    return successState(
      "Sandi direset. Sandi sementara hanya ditampilkan sekali.",
      hasil,
      "warning",
    );
  } catch (error) {
    return toErrorState(error);
  }
}

export async function cabutSesiPenggunaDesaAction(
  _state: ActionState<{ jumlah: number }>,
  formData: FormData,
): Promise<ActionState<{ jumlah: number }>> {
  try {
    await requireSuperAdmin();
    const hasil = await cabutSesiPenggunaDesaDesa(formData.get("id"));
    segarkan();
    if (hasil.jumlah === 0) {
      // Bukan kegagalan: akun memang tidak punya sesi aktif. Tetap dilaporkan
      // agar operator tahu tidak ada yang dicabut.
      return successState("Tidak ada sesi aktif yang perlu dicabut.", hasil);
    }
    return successState(`${hasil.jumlah} sesi dicabut.`, hasil);
  } catch (error) {
    return toErrorState(error);
  }
}
