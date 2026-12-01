"use server";

import { revalidatePath } from "next/cache";

import {
  hapusDomain,
  jadikanDomainUtamaDesa,
  tambahDomain,
} from "@/features/multi-desa/application/kelola-desa-use-cases";
import {
  periksaDnsSatuDomain,
  periksaDnsSemuaDomain,
  periksaSslSatuDomain,
  periksaSslSemuaDomain,
} from "@/features/multi-desa/application/pemantauan-domain-use-cases";
import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { successState, toErrorState, type ActionState } from "@/lib/action-state";

/**
 * Server Action halaman Domain konsol Super Admin.
 *
 * Lapisan route hanya memetakan FormData ke use case; seluruh validasi Zod,
 * otorisasi, dan audit tetap di application layer. `villageId`/`domainId`
 * tidak pernah dianggap bukti otorisasi — use case memanggil
 * `requireSuperAdmin` dan memeriksa desa sebelum mengubah data.
 */

function segarkanDomain(): void {
  revalidatePath("/super-admin/domain");
  revalidatePath("/super-admin");
}

export async function tambahDomainAction(
  _state: ActionState<null>,
  formData: FormData,
): Promise<ActionState<null>> {
  try {
    await requireSuperAdmin();
    await tambahDomain({
      villageId: formData.get("villageId"),
      domain: formData.get("domain"),
    });

    segarkanDomain();
    return successState("Domain ditambahkan.");
  } catch (error) {
    return toErrorState(error);
  }
}

/**
 * Hapus alias domain (bukan domain utama).
 *
 * `villageId` diikat dari baris tabel karena `DialogHapus` hanya mengirim
 * field `id` domain; `domainId` dibaca dari form.
 */
export async function hapusDomainAction(
  villageId: number,
  _state: ActionState<null>,
  formData: FormData,
): Promise<ActionState<null>> {
  try {
    await requireSuperAdmin();
    await hapusDomain({ villageId, domainId: formData.get("id") });

    segarkanDomain();
    return successState("Domain dihapus.");
  } catch (error) {
    return toErrorState(error);
  }
}

/** Jadikan salah satu alias sebagai domain utama desa. */
export async function jadikanUtamaAction(
  villageId: number,
  formData: FormData,
): Promise<ActionState<null>> {
  try {
    await requireSuperAdmin();
    await jadikanDomainUtamaDesa({ villageId, domainId: formData.get("domainId") });

    segarkanDomain();
    return successState("Domain utama diperbarui.");
  } catch (error) {
    return toErrorState(error);
  }
}

/** Periksa ulang DNS dan SSL satu domain terdaftar. */
export async function periksaUlangDomainAction(
  domainId: number,
  _formData: FormData,
): Promise<ActionState<null>> {
  try {
    await requireSuperAdmin();
    const [dns, ssl] = await Promise.all([
      periksaDnsSatuDomain(domainId),
      periksaSslSatuDomain(domainId),
    ]);

    segarkanDomain();
    const dnsOk = dns.status === "normal";
    const sslOk = ssl.status === "aktif";
    return successState(
      `Pemeriksaan selesai: DNS ${dnsOk ? "normal" : (dns.error ?? "bermasalah")}, SSL ${sslOk ? "aktif" : (ssl.error ?? "bermasalah")}.`,
      null,
      dnsOk && sslOk ? undefined : "warning",
    );
  } catch (error) {
    return toErrorState(error);
  }
}

/** Periksa ulang DNS dan SSL seluruh domain terdaftar. */
export async function periksaSemuaDomainAction(_formData: FormData): Promise<ActionState<null>> {
  try {
    await requireSuperAdmin();
    const dns = await periksaDnsSemuaDomain();
    const ssl = await periksaSslSemuaDomain();

    segarkanDomain();
    return successState(
      `Pemeriksaan selesai: DNS ${dns.normal} normal, ${dns.bermasalah} bermasalah; SSL ${ssl.aktif} aktif, ${ssl.segeraExpired} segera expired, ${ssl.bermasalah} bermasalah.`,
      null,
      dns.bermasalah + ssl.bermasalah > 0 ? "warning" : undefined,
    );
  } catch (error) {
    return toErrorState(error);
  }
}

/**
 * Pembungkus form untuk tiga aksi di atas.
 *
 * Ketiganya dipakai sebagai `action` form polos (tanpa `useActionState`),
 * jadi hasil `ActionState`-nya tidak dibaca halaman. Prop `action` form
 * hanya menerima `(formData) => void | Promise<void>`; pembungkus ini
 * membuang hasil tersebut agar aksinya bisa dikirim langsung sebagai
 * referensi Server Action (atau `.bind()`), tanpa arrow function inline
 * di halaman — arrow function yang menutup variabel baris tidak bisa
 * dikompilasi jadi Server Action dan sempat membuat halaman ini 500.
 */
/** Adapter untuk useActionState agar hasil pemeriksaan dapat ditampilkan di UI. */
export async function periksaSemuaDomainStateAction(
  _state: ActionState<null>,
  formData: FormData,
): Promise<ActionState<null>> {
  return periksaSemuaDomainAction(formData);
}

export async function periksaUlangDomainStateAction(
  domainId: number,
  _state: ActionState<null>,
  formData: FormData,
): Promise<ActionState<null>> {
  return periksaUlangDomainAction(domainId, formData);
}

export async function periksaSemuaDomainFormAction(formData: FormData): Promise<void> {
  await periksaSemuaDomainAction(formData);
}

export async function periksaUlangDomainFormAction(
  domainId: number,
  formData: FormData,
): Promise<void> {
  await periksaUlangDomainAction(domainId, formData);
}

export async function jadikanUtamaFormAction(villageId: number, formData: FormData): Promise<void> {
  await jadikanUtamaAction(villageId, formData);
}
