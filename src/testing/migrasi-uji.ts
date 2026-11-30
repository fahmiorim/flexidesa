import { migrate } from "drizzle-orm/mysql2/migrator";
import mysql from "mysql2/promise";

import { validasiDatabaseUji } from "./db-test-guard";

/**
 * Menjalankan migrasi basis data uji setelah memvalidasi ulang target.
 *
 * Serialisasi antar-file integration test dikonfigurasi pada
 * `vitest.integration.config.mts`. Lock MySQL dari koneksi terpisah tidak
 * melindungi migrator Drizzle yang memakai koneksi pool lain, sehingga
 * sinkronisasi dilakukan oleh runner test, bukan lock yang memberi rasa aman
 * palsu.
 *
 * Guard environment lengkap dijalankan ulang di sini **sebelum** migrasi:
 * `NODE_ENV=test`, `TEST_DATABASE_ACK=1`, dan `TEST_DATABASE_URL` valid.
 * `DATABASE_URL` yang dipakai pool Drizzle juga wajib sama dengan DSN
 * tervalidasi agar migrasi tidak menulis ke database lain.
 */
export async function jalankanMigrasiUji(
  db: Parameters<typeof migrate>[0],
  opsi: { dsn: string; migrationsFolder: string },
): Promise<void> {
  const konfigurasi = validasiDatabaseUji(process.env);

  if (opsi.dsn !== konfigurasi.dsn) {
    throw new Error(
      "[integration-db] DSN migrasi berbeda dari TEST_DATABASE_URL yang divalidasi. Migrasi dibatalkan.",
    );
  }

  if (process.env.DATABASE_URL !== konfigurasi.dsn) {
    throw new Error(
      "[integration-db] DATABASE_URL berbeda dari TEST_DATABASE_URL. Migrasi dibatalkan agar tidak menyentuh database lain.",
    );
  }

  await migrate(db, { migrationsFolder: opsi.migrationsFolder });
}

/**
 * Siapkan database integration test secara lengkap: validasi environment,
 * buat database (hanya nama yang diizinkan), lalu migrasi.
 *
 * Semua validasi dijalankan **sebelum** operasi tulis pertama. Kegagalan
 * koneksi/migrasi sengaja dilempar ke pemanggil sehingga suite gagal, bukan
 * dilewati diam-diam.
 */
export async function siapkanDatabaseUji(
  db: Parameters<typeof migrate>[0],
  opsi: { migrationsFolder: string },
): Promise<{ dsn: string; database: string }> {
  const { dsn, database, opsiKoneksi } = validasiDatabaseUji(process.env);

  // Koneksi server dibuat dari field eksplisit tanpa nama database. String URL
  // tidak pernah diberikan ke mysql2 agar query param/fragment tidak dapat
  // menyelundupkan opsi koneksi.
  const server = await mysql.createConnection({
    host: opsiKoneksi.host,
    port: opsiKoneksi.port,
    user: opsiKoneksi.user,
    password: opsiKoneksi.password,
  });
  try {
    await server.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
  } finally {
    await server.end();
  }

  await jalankanMigrasiUji(db, { dsn, migrationsFolder: opsi.migrationsFolder });

  return { dsn, database };
}
