import { forbidden, redirect } from "next/navigation";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";
import { isAppError } from "@/lib/errors";

/**
 * Gerbang seluruh halaman konsol platform.
 *
 * Guard dijalankan di level halaman, bukan hanya di use case data, agar setiap
 * rute baru di bawah `/super-admin` otomatis terlindungi: pengguna yang sudah
 * login tetapi tidak berhak mendapat halaman 403, sedangkan pengguna tanpa sesi
 * diarahkan ke halaman masuk admin.
 *
 * `requireSuperAdmin` melempar `AppError`; di sini dipetakan ke primitif
 * navigasi Next.js agar pengguna desa mendapat halaman 403, bukan error
 * boundary. Server Action tidak memakai guard ini — aksi membungkus
 * `requireSuperAdmin` dengan `toErrorState`, jadi `AppError` sudah menjadi
 * pesan form.
 */
export async function pastikanSuperAdmin() {
  try {
    return await requireSuperAdmin();
  } catch (error) {
    if (isAppError(error) && error.code === "FORBIDDEN") {
      forbidden();
    }

    if (isAppError(error) && error.code === "UNAUTHENTICATED") {
      redirect("/masuk-admin");
    }

    throw error;
  }
}
