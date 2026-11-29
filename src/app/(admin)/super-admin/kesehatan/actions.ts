"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { ambilKesehatanPlatform } from "@/features/multi-desa/application/kesehatan-platform-use-cases";
import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { env } from "@/lib/env";
import { escapeHtml } from "@/lib/sanitize";

import { pastikanSuperAdmin } from "../guard";

const HALAMAN = "/super-admin/kesehatan";

/**
 * Kirim ringkasan temuan kesehatan (SSL/DNS/basis data) lewat email ke
 * seluruh akun platform aktif. Dipakai manual dari halaman Kesehatan;
 * penjadwalan otomatis belum tersedia, jadi operator mengirimnya saat
 * memeriksa halaman ini.
 */
export async function kirimPeringatanAction() {
  await pastikanSuperAdmin();

  if (!env.RESEND_API_KEY || !env.RESEND_FROM) {
    throw new Error("Email belum dikonfigurasi (RESEND_API_KEY/RESEND_FROM kosong).");
  }

  const [data, pengguna] = await Promise.all([ambilKesehatanPlatform(), daftarPenggunaPlatform()]);
  const tujuan = pengguna.filter((item) => item.active && item.email).map((item) => item.email);
  if (tujuan.length === 0) throw new Error("Tidak ada akun platform aktif untuk menerima email.");

  const temuan =
    data.perhatian.length > 0
      ? data.perhatian.map((item) => `- ${item.judul}: ${item.keterangan}`).join("\n")
      : "Tidak ada temuan kesehatan saat ini.";

  // Resend dimuat malas agar impor halaman Kesehatan tidak ikut memuat SDK
  // email (membuat render halaman dan test-nya jauh lebih lambat).
  const { Resend } = await import("resend");
  const { error } = await new Resend(env.RESEND_API_KEY).emails.send({
    from: env.RESEND_FROM,
    to: tujuan,
    subject: "Peringatan kesehatan platform FlexiDesa",
    html: `<p>Ringkasan temuan kesehatan platform:</p><pre>${escapeHtml(temuan)}</pre><p>Detail lengkap ada di halaman Kesehatan Sistem konsol Super Admin.</p>`,
  });
  if (error) throw new Error(`Email gagal dikirim: ${error.message}`);

  revalidatePath(HALAMAN);
  redirect(`${HALAMAN}?peringatan-terkirim=1`);
}
