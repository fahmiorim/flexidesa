"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { masukSebagaiAdminDesa } from "@/features/multi-desa/application/impersonasi-use-cases";
import {
  jadikanDomainUtamaDesa,
  resetAksesAdminDesa,
  tambahDomain,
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
import { terapkanTemaDesa } from "@/features/multi-desa/application/tema-use-cases";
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

export async function buatDesaAction(
  _state: ActionState<{ id: number; slug: string }>,
  formData: FormData,
): Promise<ActionState<{ id: number; slug: string }>> {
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

    segarkan();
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

    segarkan();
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

    segarkan();
    return successState(`Profil desa diperbarui menjadi ${hasil.name}.`, hasil);
  } catch (error) {
    return toErrorState(error);
  }
}

/**
 * Ganti tema desa dari menu Desa.
 *
 * Memakai use case `terapkanTemaDesa` yang sama dengan halaman Tema, sehingga
 * validasi (slug harus ada di folder tema) dan audit tetap satu jalur.
 */
/**
 * Simpan seluruh perubahan desa dari satu popup Kelola.
 *
 * Setiap bagian memakai use case yang sudah ada supaya validasi, otorisasi,
 * dan audit tetap satu jalur. Urutan sengaja: domain lebih dulu (paling rawan
 * konflik), lalu tema, profil, status, dan kuota. Bila satu langkah gagal,
 * langkah sebelumnya sudah tersimpan — pesan galat tetap ditampilkan.
 */
export async function simpanKelolaDesaAction(
  _state: ActionState<null>,
  formData: FormData,
): Promise<ActionState<null>> {
  try {
    await requireSuperAdmin();
    const villageId = formData.get("villageId");

    const domainBaru = String(formData.get("domain") ?? "").trim();
    const domainLama = String(formData.get("domainLama") ?? "").trim();
    if (domainBaru && domainBaru !== domainLama) {
      const { id } = await tambahDomain({ villageId, domain: domainBaru });
      await jadikanDomainUtamaDesa({ villageId, domainId: id });
    }

    const temaBaru = String(formData.get("slug") ?? "");
    const temaLama = String(formData.get("temaLama") ?? "");
    if (temaBaru && temaBaru !== temaLama) {
      await terapkanTemaDesa({ villageId, slug: temaBaru });
    }

    await ubahProfilDesa({
      villageId,
      name: formData.get("name"),
      district: formData.get("district") ?? "",
      regency: formData.get("regency") ?? "",
    });
    await ubahStatusDesa({ villageId, active: formData.get("active") });
    await ubahKuotaMedia({
      villageId,
      kuotaMediaMb: formData.get("kuotaMediaMb") ?? "",
    });

    segarkan();
    return successState("Perubahan desa disimpan.");
  } catch (error) {
    return toErrorState(error);
  }
}

export async function gantiTemaDesaAction(
  _state: ActionState<{ villageId: number }>,
  formData: FormData,
): Promise<ActionState<{ villageId: number }>> {
  try {
    await requireSuperAdmin();
    const hasil = await terapkanTemaDesa({
      villageId: formData.get("villageId"),
      slug: formData.get("slug"),
    });

    segarkan();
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

    segarkan();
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
 * Pembungkus void untuk form impersonasi di panel Kelola desa.
 *
 * `masukSebagaiAdminAction` mengembalikan `ActionState` sehingga tidak bisa
 * dipakai langsung sebagai `action` form; dan form action inline TIDAK BOLEH
 * dipakai — ia gagal diserialisasi di produksi walau tidak menutup variabel apa
 * pun. Pembungkus bernama di file "use server" ini adalah satu-satunya pola yang
 * benar, sama seperti pembungkus void di Domain.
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

    segarkan();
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
