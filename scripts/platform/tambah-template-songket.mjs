#!/usr/bin/env node
/**
 * Tambah template "Songket" (published, varian Melayu zamrud + emas).
 * Idempotent: bila slug sudah ada, tidak menambah lagi.
 * Dijalankan: node scripts/platform/tambah-template-songket.mjs
 */
import nextEnv from "@next/env";
import mysql from "mysql2/promise";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL belum diisi.");

const tokens = {
  primary: "#062c24",
  secondary: "#041e18",
  accent: "#f59e0b",
  background: "#f4f7f2",
  surface: "#ffffff",
  text: "#0d231c",
  fontHeading: "sans",
  radius: "besar",
  style: "terang",
  layout: "modern",
  judulHero: "Sistem Informasi Desa",
  subHero:
    "Informasi, layanan, dan transparansi desa dalam satu pintu — dikemas dengan nuansa Melayu yang hangat dan mudah dibaca.",
  taglineFooter:
    "Pemerintah desa yang terbuka: informasi, layanan, dan data pembangunan dalam satu kanal.",
};

const conn = await mysql.createConnection(url);
try {
  const [rows] = await conn.query("SELECT id FROM website_templates WHERE slug = ?", ["songket"]);
  if (rows.length > 0) {
    console.log("Template sudah ada (id=" + rows[0].id + "), dilewati.");
    process.exit(0);
  }

  const [res] = await conn.query(
    `INSERT INTO website_templates (slug, name, category, description, version, status, tokens, tags, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)`,
    [
      "songket",
      "Songket",
      "budaya",
      "Varian Melayu: hijau zamrud pekat dengan aksen emas, pola geometris halus, kartu kaca, bento layanan, serta halaman profil, berita, statistik, galeri, dan layanan surat bergaya sendiri — paket kode `songket@1.0.0`.",
      "1.0.0",
      "published",
      JSON.stringify(tokens),
      JSON.stringify(["melayu", "budaya", "zamrud", "emas"]),
    ],
  );
  const id = res.insertId;
  await conn.query(
    `INSERT INTO website_template_versions (template_id, version, changelog, tokens) VALUES (?, ?, ?, ?)`,
    [id, "1.0.0", "Versi awal template.", JSON.stringify(tokens)],
  );
  console.log("Template dibuat: songket (id=" + id + ", published)");
} finally {
  await conn.end();
}
