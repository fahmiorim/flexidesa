import "server-only";

import os from "node:os";

import { requireSuperAdmin } from "@/features/multi-desa/application/provisioning-use-cases";

/**
 * Info runtime server untuk operator platform.
 *
 * Hanya angka runtime yang aman ditampilkan: versi Node.js, sistem operasi,
 * jumlah CPU, memori, uptime proses, dan pemakaian heap. Tidak ada nilai
 * environment, secret, path absolut, atau alamat internal yang dibaca
 * maupun dikembalikan.
 */

export interface InfoServer {
  /** Versi runtime, mis. "v22.14.0". */
  node: string;
  /** Nama sistem operasi dari kernel, mis. "Linux". */
  sistemOperasi: string;
  /** Rilis kernel, mis. "6.8.0-31-generic". */
  rilisSistemOperasi: string;
  /** Arsitektur CPU, mis. "x64". */
  arsitektur: string;
  /** Jumlah inti CPU logis. */
  cpu: number;
  memori: {
    totalByte: number;
    bebasByte: number;
    terpakaiByte: number;
    /** Persentase terpakai, satu desimal. */
    persenTerpakai: number;
  };
  /** Detik sejak proses server berjalan (dibulatkan ke bawah). */
  uptimeDetik: number;
  heap: {
    totalByte: number;
    terpakaiByte: number;
    /** Persentase terpakai, satu desimal. */
    persenTerpakai: number;
  };
}

function persen(nilai: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((nilai / total) * 1000) / 10;
}

export async function ambilInfoServer(): Promise<InfoServer> {
  await requireSuperAdmin();

  const totalMemori = os.totalmem();
  const bebasMemori = os.freemem();
  const terpakaiMemori = totalMemori - bebasMemori;
  const heap = process.memoryUsage();

  return {
    node: process.version,
    sistemOperasi: os.type(),
    rilisSistemOperasi: os.release(),
    arsitektur: os.arch(),
    cpu: os.cpus().length,
    memori: {
      totalByte: totalMemori,
      bebasByte: bebasMemori,
      terpakaiByte: terpakaiMemori,
      persenTerpakai: persen(terpakaiMemori, totalMemori),
    },
    uptimeDetik: Math.floor(process.uptime()),
    heap: {
      totalByte: heap.heapTotal,
      terpakaiByte: heap.heapUsed,
      persenTerpakai: persen(heap.heapUsed, heap.heapTotal),
    },
  };
}
