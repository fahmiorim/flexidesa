import "server-only";

import { parseDaftarLampiran } from "@/features/pelayanan-persuratan/surat/domain/surat";
import {
  listJenisSurat,
  listJenisSuratAktifPublik,
} from "@/features/pelayanan-persuratan/surat/infrastructure/master-repository";

interface JenisSuratPublik {
  id: number;
  kode: string;
  nama: string;
  klasifikasi: string | null;
  butuhPenduduk: boolean;
  masaBerlakuBulan: number;
  satuanMasaBerlaku: string | null;
  /** Nama lampiran yang wajib disiapkan pemohon. */
  lampiran: string[];
}

/** Jenis surat yang dapat diverifikasi publik, tanpa data template internal. */
export async function listJenisSuratPublik(villageId: number): Promise<JenisSuratPublik[]> {
  const rows = await listJenisSuratAktifPublik(villageId);

  return rows.map((row) => ({
    id: row.id,
    kode: row.code,
    nama: row.name,
    klasifikasi: row.classificationName ?? null,
    butuhPenduduk: row.requiresResident,
    masaBerlakuBulan: row.validityMonths,
    satuanMasaBerlaku: row.satuanMasaBerlaku,
    lampiran: parseDaftarLampiran(row.lampiran),
  }));
}

export interface RingkasanLayananSurat {
  /**
   * Desa melayani surat online bila punya minimal satu jenis surat aktif
   * yang disediakan di layanan mandiri (`mandiri = true`). Sinyal ini
   * berasal dari data jenis surat yang dikonfigurasi desa, bukan dari
   * opsi tema — desa tanpa jenis surat mandiri memang belum membuka
   * layanan surat online.
   */
  online: boolean;
  /**
   * Jenis surat aktif desa (nama + lampiran wajib sebagai syarat) untuk
   * kartu info layanan bila desa belum online. Bila online, berisi jenis
   * surat mandiri yang sama dengan `listJenisSuratPublik`.
   */
  jenisSurat: { nama: string; lampiran: string[] }[];
}

/**
 * Ringkasan layanan surat untuk beranda: apakah desa melayani surat online
 * dan jenis surat aktif apa saja yang tersedia. Hanya nama dan lampiran
 * yang dikembalikan agar data template internal tidak bocor ke halaman
 * publik.
 */
export async function ringkasanLayananSurat(villageId: number): Promise<RingkasanLayananSurat> {
  const mandiri = await listJenisSuratPublik(villageId);
  if (mandiri.length > 0) {
    return {
      online: true,
      jenisSurat: mandiri.map((item) => ({ nama: item.nama, lampiran: item.lampiran })),
    };
  }
  const semua = await listJenisSurat(villageId);
  return {
    online: false,
    jenisSurat: semua
      .filter((row) => row.isActive)
      .map((row) => ({ nama: row.name, lampiran: parseDaftarLampiran(row.lampiran) })),
  };
}
