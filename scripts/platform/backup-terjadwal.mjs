#!/usr/bin/env node
/**
 * Backup database terjadwal untuk platform FlexiDesa.
 *
 * Menjalankan mysqldump (gzip) ke `storage/backups/` lalu menghapus berkas
 * yang lebih tua dari BACKUP_RETENTION_HARI (default 7 hari). Dijalankan
 * harian oleh systemd timer `flexidesa-backup.timer` (lihat deploy/systemd/).
 *
 * Kredensial dibaca dari DATABASE_URL di environment / .env, sama seperti
 * skrip bootstrap platform. Berkas backup berisi SELURUH data platform —
 * simpan di tempat aman dan batasi aksesnya (direktori dibuat 0700).
 */
import { spawn } from "node:child_process";
import { createWriteStream } from "node:fs";
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { createGzip } from "node:zlib";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

const RETENSI_HARI = Number(process.env.BACKUP_RETENTION_HARI ?? "7");
const DIREKTORI = path.join(process.cwd(), "storage", "backups");

function opsiKoneksi() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL belum diisi.");
  const parsed = new URL(url);
  if (parsed.protocol !== "mysql:" && parsed.protocol !== "mysql2:") {
    throw new Error("DATABASE_URL harus memakai protokol mysql:.");
  }
  const database = decodeURIComponent(parsed.pathname.replace(/^\//, ""));
  if (!database) throw new Error("DATABASE_URL tidak menyebutkan nama database.");
  return {
    host: parsed.hostname,
    port: Number(parsed.port) || 3306,
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database,
  };
}

async function main() {
  if (!Number.isFinite(RETENSI_HARI) || RETENSI_HARI < 1) {
    throw new Error("BACKUP_RETENTION_HARI harus bilangan positif.");
  }
  const koneksi = opsiKoneksi();
  await mkdir(DIREKTORI, { recursive: true, mode: 0o700 });

  const capWaktu = new Date().toISOString().replace(/[:.]/g, "-");
  const namaBerkas = `flexidesa-${koneksi.database}-${capWaktu}.sql.gz`;
  const tujuan = path.join(DIREKTORI, namaBerkas);

  const args = [
    `--host=${koneksi.host}`,
    `--port=${koneksi.port}`,
    `--user=${koneksi.user}`,
    "--single-transaction",
    "--routines",
    "--triggers",
    "--events",
    "--hex-blob",
    koneksi.database,
  ];
  const child = spawn("mysqldump", args, {
    env: { ...process.env, MYSQL_PWD: koneksi.password },
  });
  const keluaran = createWriteStream(tujuan, { mode: 0o600 });
  child.stdout.pipe(createGzip({ level: 9 })).pipe(keluaran);
  let galat = "";
  child.stderr.on("data", (chunk) => {
    galat += chunk.toString();
  });
  const kode = await new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("close", resolve);
    keluaran.once("error", reject);
    keluaran.once("finish", () => resolve(0));
  });
  if (kode !== 0) {
    await rm(tujuan, { force: true });
    throw new Error(`mysqldump gagal dengan kode ${kode}: ${galat.slice(0, 500)}`);
  }
  const info = await stat(tujuan);
  console.log(`Backup terjadwal selesai: ${namaBerkas} (${info.size} byte)`);

  const batas = Date.now() - RETENSI_HARI * 24 * 60 * 60 * 1000;
  const berkas = await readdir(DIREKTORI);
  let dihapus = 0;
  for (const nama of berkas) {
    if (!nama.endsWith(".sql.gz")) continue;
    const infoBerkas = await stat(path.join(DIREKTORI, nama));
    if (infoBerkas.mtimeMs < batas) {
      await rm(path.join(DIREKTORI, nama), { force: true });
      dihapus += 1;
    }
  }
  console.log(`Retensi ${RETENSI_HARI} hari: ${dihapus} berkas lama dihapus.`);
}

main().catch((error) => {
  console.error(
    `Backup terjadwal gagal: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
