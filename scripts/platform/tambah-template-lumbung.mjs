#!/usr/bin/env node
/**
 * Daftarkan paket `lumbung@1.0.0` ke katalog `website_templates`.
 *
 * Paket kode sudah terdaftar di `src/themes/registry.ts`; skrip ini hanya
 * menambah baris katalog beserta snapshot token versi 1.0.0 agar Super Admin
 * dan desa dapat memilih tema Lumbung. Token mengikuti palet paket (hijau
 * hutan, krem, kunyit) dan tidak dapat diubah per desa.
 *
 * Idempoten: bila slug `lumbung` sudah ada di katalog, tidak ada yang diubah.
 * Status awal `published`; jalankan dengan `--draft` untuk menyimpan sebagai draft.
 * Dijalankan: node scripts/platform/tambah-template-lumbung.mjs [--draft]
 */
import nextEnv from "@next/env";
import mysql from "mysql2/promise";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL belum diisi.");

const SLUG = "lumbung";
const VERSI = "1.0.0";
const status = process.argv.includes("--draft") ? "draft" : "published";

const tokensLumbung = {
  primary: "#2e6a46",
  secondary: "#1f3a2a",
  accent: "#e8b04a",
  background: "#faf6ee",
  surface: "#fffdf8",
  text: "#2f241b",
  fontHeading: "serif",
  radius: "besar",
  style: "terang",
  layout: "klasik",
  judulHero: "Sistem Informasi Desa",
  subHero:
    "Media informasi dan layanan publik desa. Ajukan surat, sampaikan aspirasi, dan pantau pembangunan desa dengan mudah dan terbuka.",
  taglineFooter:
    "Rumah informasi warga: layanan, kabar, dan keterbukaan anggaran desa dalam satu tempat.",
};

const deskripsi =
  "Tema hangat bernuansa lokal: hijau hutan, krem, dan kunyit. Hero foto desa besar dengan judul serif, akses cepat layanan, kabar desa dengan agenda, serta ringkasan data dan APBDes.";

const conn = await mysql.createConnection(url);
try {
  const [ada] = await conn.query(
    "SELECT id, version, status FROM website_templates WHERE slug = ?",
    [SLUG],
  );
  if (ada.length > 0) {
    console.log("Template lumbung sudah ada di katalog:", JSON.stringify(ada[0]));
    process.exit(0);
  }

  await conn.beginTransaction();
  try {
    const [hasil] = await conn.query(
      `INSERT INTO website_templates (slug, name, category, description, version, status, tokens, tags)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        SLUG,
        "Lumbung",
        "pedesaan",
        deskripsi,
        VERSI,
        status,
        JSON.stringify(tokensLumbung),
        JSON.stringify(["hangat", "lokal", "serif", "hijau"]),
      ],
    );
    await conn.query(
      `INSERT INTO website_template_versions (template_id, version, changelog, tokens)
       VALUES (?, ?, ?, ?)`,
      [hasil.insertId, VERSI, "Rilis awal tema Lumbung.", JSON.stringify(tokensLumbung)],
    );
    await conn.commit();
    console.log(`Template lumbung@${VERSI} ditambahkan (id=${hasil.insertId}, status=${status}).`);
  } catch (error) {
    await conn.rollback();
    throw error;
  }
} finally {
  await conn.end();
}
