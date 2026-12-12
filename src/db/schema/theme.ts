import { boolean, int, mysqlTable, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

import { villages } from "./village";

/**
 * `theme` — tema situs publik per desa.
 *
 * Tema adalah paket kode di `src/themes/<slug>/` yang sudah dikompilasi saat
 * build. Tabel ini hanya menyimpan pilihan tema per desa; nama dan token
 * tampilan dibaca dari registry paket, bukan dari database. Slug asing ditolak
 * saat dibaca sehingga tidak ada kode tak tepercaya yang dieksekusi.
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
