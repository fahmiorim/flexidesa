import "server-only";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import {
  cabutSesiPengguna,
  daftarRiwayatLogin,
  daftarSesiPengguna,
} from "@/features/multi-desa/infrastructure/keamanan-platform-repository";
import { notFound } from "@/lib/errors";

/**
 * Keamanan akun platform untuk diri sendiri.
 *
 * Seluruh fungsi diawali `requireSuperAdmin()` dan hanya menyentuh sesi serta
 * riwayat milik akun yang sedang login (`user.id` dari sesi, bukan dari input
 * pemanggil), sehingga akun platform tidak dapat mencabut sesi akun lain
 * lewat jalur ini — untuk itu ada halaman Akun Platform.
 */

export async function daftarSesiSaya() {
  const user = await requireSuperAdmin();
  return daftarSesiPengguna(user.id);
}

export async function cabutSesiSaya(input: unknown): Promise<{ jumlah: number }> {
  const user = await requireSuperAdmin();
  const sessionId = typeof input === "string" ? input.trim() : "";
  if (!sessionId) throw notFound("Sesi tidak ditemukan.");
  const jumlah = await cabutSesiPengguna(user.id, sessionId);
  if (jumlah === 0) throw notFound("Sesi tidak ditemukan.");
  return { jumlah };
}

export async function riwayatLoginSaya() {
  const user = await requireSuperAdmin();
  return daftarRiwayatLogin(user.id);
}
