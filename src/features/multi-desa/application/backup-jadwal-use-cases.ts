import "server-only";

import { readdir, stat } from "node:fs/promises";
import path from "node:path";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";

export interface BackupTerjadwalRow {
  nama: string;
  ukuranByte: number;
  dibuatPada: Date;
}

/**
 * Daftar berkas backup terjadwal di `storage/backups/` (dibuat oleh
 * `scripts/platform/backup-terjadwal.mjs` via systemd timer harian).
 * Direktori yang belum ada berarti backup terjadwal belum pernah berjalan.
 */
export async function daftarBackupTerjadwal(): Promise<BackupTerjadwalRow[]> {
  await requireSuperAdmin();
  const direktori = path.join(process.cwd(), "storage", "backups");
  let namaBerkas: string[];
  try {
    namaBerkas = await readdir(direktori);
  } catch {
    return [];
  }
  const rows: BackupTerjadwalRow[] = [];
  for (const nama of namaBerkas) {
    if (!nama.endsWith(".sql.gz")) continue;
    const info = await stat(path.join(direktori, nama));
    rows.push({ nama, ukuranByte: info.size, dibuatPada: info.mtime });
  }
  rows.sort((a, b) => b.dibuatPada.getTime() - a.dibuatPada.getTime());
  return rows.slice(0, 10);
}
