import { boolean, int, mysqlTable, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

import { villages } from "./village";

/**
 * `theme` — tema situs publik per desa.
 *
 * Tema **dikompilasi saat build** di `src/themes/<slug>` (lihat
 * `src/themes/registry.ts`); tabel ini hanya menyimpan pilihan tema per desa.
 * Desa tidak dapat mengatur warna/opsi: tampilan sepenuhnya ditentukan paket
 * tema dan token katalog (`website_templates`).
 *
 * `slug` merujuk tema yang benar-benar ada di registry; slug asing ditolak saat
 * dibaca sehingga tidak ada kode/aset tak tepercaya yang dieksekusi (unggah ZIP
 * tema saat runtime memang tidak didukung).
 */
export const theme = mysqlTable(
  "theme",
  {
    id: int("id").autoincrement().primaryKey(),
    villageId: int("village_id")
      .notNull()
      .references(() => villages.id, { onDelete: "cascade" }),

    /** Slug tema terpasang, mis. `arunika`. */
    slug: varchar("slug", { length: 50 }).notNull(),
    /** Nama tampilan tema (cache dari manifest agar mudah ditampilkan). */
    nama: varchar("nama", { length: 100 }).notNull(),
    /** Versi tema saat baris terakhir disimpan (informasional). */
    versi: varchar("versi", { length: 20 }).notNull().default("1.0.0"),
    /** Asal tema: `bawaan` (kompilasi) — cadangan untuk sumber lain kelak. */
    sumber: varchar("sumber", { length: 20 }).notNull().default("bawaan"),

    /** Hanya boleh ada satu tema aktif per desa, dijaga di lapisan aplikasi. */
    aktif: boolean("aktif").notNull().default(true),

    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [uniqueIndex("theme_village_slug_unique").on(table.villageId, table.slug)],
);
