/**
 * Slug URL dari teks bebas: huruf kecil, aksen ditransliterasi
 * (é → e), setiap run karakter non-alfanumerik jadi satu strip,
 * strip di ujung dibuang. Satu-satunya pembangun slug di codebase.
 */
export function slugify(text: string): string {
  return text
    .toString()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Inisial dua huruf dari nama (kata pertama + kedua) untuk monogram foto
 * yang belum tersedia. Nama kosong memakai "D" (desa). Dipakai hero dan
 * kartu kepala desa agar halaman publik tidak pernah menampilkan kotak
 * penanda "Belum tersedia".
 */
export function inisialNama(nama: string | null | undefined): string {
  const kata = (nama ?? "").trim().split(/\s+/).filter(Boolean);
  if (kata.length === 0) return "D";
  return kata
    .slice(0, 2)
    .map((k) => k.charAt(0).toUpperCase())
    .join("");
}
