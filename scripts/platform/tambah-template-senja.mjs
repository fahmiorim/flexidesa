#!/usr/bin/env node
/**
 * Tambah template "Senja" (published, varian senja oranye + amber).
 * Idempotent: bila slug sudah ada, tidak menambah lagi.
 * Dijalankan: node scripts/platform/tambah-template-senja.mjs
 */
import nextEnv from "@next/env";
import mysql from "mysql2/promise";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL belum diisi.");

const tokens = {
  primary: "#c2410c",
  secondary: "#7c2d12",
  accent: "#f59e0b",
  background: "#fff7ed",
  surface: "#ffffff",
  text: "#292524",
  fontHeading: "serif",
  radius: "besar",
  style: "terang",
  layout: "modern",
  judulHero: "Sistem Informasi Desa",
  subHero:
    "Informasi, layanan, dan transparansi desa dalam satu pintu — dikemas dengan nuansa senja yang hangat, modern, dan mudah dibaca.",
  taglineFooter:
    "Pemerintah desa yang terbuka: informasi, layanan, dan data pembangunan dalam satu kanal.",
};

const conn = await mysql.createConnection(url);
try {
  const [rows] = await conn.query("SELECT id FROM website_templates WHERE slug = ?", ["senja"]);
  if (rows.length > 0) {
    console.log("Template sudah ada (id=" + rows[0].id + "), dilewati.");
    process.exit(0);
  }

  const [res] = await conn.query(
    `INSERT INTO website_templates (slug, name, category, description, version, status, tokens, tags, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)`,
    [
      "senja",
      "Senja",
      "modern",
      "Varian senja: gradasi oranye hangat dengan matahari terbenam, kartu kaca, bento layanan, serta halaman profil, berita, statistik, galeri, dan layanan surat bergaya sendiri — paket kode `senja@1.0.0`.",
      "1.0.0",
      "published",
      JSON.stringify(tokens),
      JSON.stringify(["senja", "hangat", "oranye", "modern"]),
    ],
  );
  const id = res.insertId;
  await conn.query(
    `INSERT INTO website_template_versions (template_id, version, changelog, tokens) VALUES (?, ?, ?, ?)`,
    [id, "1.0.0", "Versi awal template.", JSON.stringify(tokens)],
  );
  console.log("Template dibuat: senja (id=" + id + ", published)");
} finally {
  await conn.end();
}
