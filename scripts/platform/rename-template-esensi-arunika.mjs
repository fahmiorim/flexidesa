#!/usr/bin/env node
/**
 * Rename template "Esensi" menjadi "Arunika" beserta seluruh pemakainya.
 *
 * Latar: katalog (`website_templates`) masih berisi baris seed lama slug
 * `esensi`, sementara paket kode untuk slug itu tidak pernah ada — paket yang
 * ada adalah `arunika@1.0.0`. Akibatnya 14 dari 16 desa yang tema aktifnya
 * `esensi` dirender tanpa renderer native tema mana pun (`resolveTema`
 * mengembalikan null). Rename ini menyelaraskan data dengan paket kode.
 *
 * Yang diubah, dalam satu transaksi:
 * 1. `website_templates` id esensi: slug -> `arunika`, name -> `Arunika`,
 *    description + tokens -> token Arunika (ungu/lavender).
 * 2. `website_template_versions` milik template itu: tokens -> token Arunika.
 * 3. `theme` semua baris slug `esensi`: slug -> `arunika`, nama -> `Arunika`,
 *    dan `opsi` diisi `{templateSlug, templateTokens}` (di-merge dengan opsi
 *    yang sudah ada, bila ada) — persis seperti yang dilakukan alur ganti
 *    tema di konsol, supaya desa langsung dirender dengan palet Arunika.
 *
 * Idempotent: bila tidak ada baris `esensi` di katalog, tidak melakukan apa
 * pun. Berhenti dengan error bila `arunika` sudah ada di katalog (jangan
 * digabung diam-diam) atau bila ada baris `theme` berslug `arunika`.
 * Dijalankan: node scripts/platform/rename-template-esensi-arunika.mjs
 */
import nextEnv from "@next/env";
import mysql from "mysql2/promise";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL belum diisi.");

const tokensArunika = {
  primary: "#7c3aed",
  secondary: "#5b21b6",
  accent: "#f59e0b",
  background: "#faf9fd",
  surface: "#ffffff",
  text: "#2b2440",
  fontHeading: "sans",
  radius: "besar",
  style: "terang",
  layout: "modern",
  judulHero: "Sistem Informasi Desa",
  subHero:
    "Informasi, layanan, dan transparansi desa dalam satu pintu — dikemas dengan tampilan modern dan profesional yang mudah dibaca.",
  taglineFooter:
    "Pemerintah desa yang terbuka: informasi, layanan, dan data pembangunan dalam satu kanal.",
};

const deskripsiArunika =
  "Tema bawaan platform yang dipakai tenant baru. Komposisi bersih dan modern dengan aksen ungu, hero besar, dan kartu informasi yang mudah dipindai.";

const conn = await mysql.createConnection(url);
try {
  const [katalogEsensi] = await conn.query(
    "SELECT id, slug, name FROM website_templates WHERE slug = ?",
    ["esensi"],
  );
  if (katalogEsensi.length === 0) {
    console.log("Tidak ada template esensi di katalog, tidak ada yang diubah.");
    process.exit(0);
  }
  const templateId = katalogEsensi[0].id;

  const [katalogArunika] = await conn.query("SELECT id FROM website_templates WHERE slug = ?", [
    "arunika",
  ]);
  if (katalogArunika.length > 0) {
    throw new Error(
      "Template arunika sudah ada di katalog (id=" +
        katalogArunika[0].id +
        "). Batalkan rename agar tidak ada duplikat.",
    );
  }

  const [temaArunika] = await conn.query("SELECT COUNT(*) AS n FROM theme WHERE slug = ?", [
    "arunika",
  ]);
  if (temaArunika[0].n > 0) {
    throw new Error("Sudah ada baris theme berslug arunika. Batalkan rename.");
  }

  const [temaEsensi] = await conn.query(
    "SELECT id, village_id, slug, nama, aktif, opsi FROM theme WHERE slug = ?",
    ["esensi"],
  );

  await conn.beginTransaction();
  try {
    await conn.query(
      `UPDATE website_templates
       SET slug = ?, name = ?, description = ?, tokens = ?
       WHERE id = ? AND slug = ?`,
      ["arunika", "Arunika", deskripsiArunika, JSON.stringify(tokensArunika), templateId, "esensi"],
    );
    await conn.query(`UPDATE website_template_versions SET tokens = ? WHERE template_id = ?`, [
      JSON.stringify(tokensArunika),
      templateId,
    ]);

    for (const row of temaEsensi) {
      let root = {};
      try {
        const parsed = JSON.parse(row.opsi ?? "{}");
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) root = parsed;
      } catch {
        root = {};
      }
      const opsi = JSON.stringify({
        ...root,
        templateSlug: "arunika",
        templateTokens: tokensArunika,
      });
      await conn.query(`UPDATE theme SET slug = ?, nama = ?, opsi = ? WHERE id = ? AND slug = ?`, [
        "arunika",
        "Arunika",
        opsi,
        row.id,
        "esensi",
      ]);
    }
    await conn.commit();
  } catch (error) {
    await conn.rollback();
    throw error;
  }

  const [cekKatalog] = await conn.query(
    "SELECT id, slug, name, version, status FROM website_templates WHERE id = ?",
    [templateId],
  );
  const [cekTema] = await conn.query(
    "SELECT COUNT(*) AS n, SUM(aktif = 1) AS aktif FROM theme WHERE slug = ?",
    ["arunika"],
  );
  const [sisaEsensi] = await conn.query(
    "SELECT (SELECT COUNT(*) FROM website_templates WHERE slug = ?) + (SELECT COUNT(*) FROM theme WHERE slug = ?) AS n",
    ["esensi", "esensi"],
  );
  console.log("Rename selesai:");
  console.log("  katalog:", JSON.stringify(cekKatalog[0]));
  console.log("  baris theme arunika: " + cekTema[0].n + " (aktif: " + cekTema[0].aktif + ")");
  console.log("  sisa baris esensi: " + sisaEsensi[0].n);
} finally {
  await conn.end();
}
