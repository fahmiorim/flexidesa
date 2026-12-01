/**
 * Judul halaman konsol platform.
 *
 * Top bar konsol menampilkan identitas halaman (eyebrow, judul, deskripsi) milik
 * rute aktif. Karena layout Next.js tidak menerima metadata milik halaman, isi
 * top bar disimpan di sini sebagai sumber tunggal dan dipetakan dari pathname.
 *
 * Setiap tautan di `MENU_PLATFORM` harus punya entri di sini; test memastikan
 * keduanya tidak melenceng saat menu ditambah.
 */

interface RemahPlatform {
  readonly label: string;
  readonly href?: string;
}

interface HeaderPlatform {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  /** Induk navigasi yang ditampilkan sebelum judul halaman. */
  readonly remah?: readonly RemahPlatform[];
  /** Aksi utama halaman, bila ada. */
  readonly aksi?: { readonly label: string; readonly href: string };
}

export const HEADER_PLATFORM: Readonly<Record<string, HeaderPlatform>> = {
  "/super-admin": {
    eyebrow: "Konsol platform",
    title: "Ringkasan",
    description: "Pantau desa, domain, tema, pengguna, dan aktivitas platform dalam satu tempat.",
  },
  "/super-admin/desa": {
    eyebrow: "Desa",
    title: "Desa",
    description: "Kelola desa: status, kuota media, domain, akses administrator, dan ekspor data.",
    remah: [{ label: "Desa" }],
  },
  "/super-admin/desa/tambah": {
    eyebrow: "Desa",
    title: "Tambah desa",
    description: "Daftarkan desa baru beserta domain dan akun administratornya.",
    remah: [{ label: "Desa", href: "/super-admin/desa" }],
  },
  "/super-admin/domain": {
    eyebrow: "Desa",
    title: "Domain",
    description: "Kelola domain dan alamat website publik seluruh desa beserta status DNS dan SSL.",
    remah: [{ label: "Domain" }],
  },
  "/super-admin/tema": {
    eyebrow: "Katalog",
    title: "Tema",
    description:
      "Katalog tema website: token tampilan, status publikasi, dan penggunaan tiap desa.",
  },
  "/super-admin/tema/baru": {
    eyebrow: "Katalog",
    title: "Tambah tema",
    description:
      "Buat metadata tema baru dari token tampilan yang tervalidasi. Tema tersimpan sebagai draf sampai diterbitkan.",
  },
  "/super-admin/pengguna": {
    eyebrow: "Akses",
    title: "Pengguna",
    description:
      "Akun platform dan pengguna desa: tambah akun platform, nonaktifkan, reset sandi, dan cabut sesi.",
  },
  "/super-admin/audit": {
    eyebrow: "Akses",
    title: "Audit",
    description:
      "Rekaman aksi sensitif dari seluruh desa dan tingkat platform: aktor, waktu, alamat IP, dan sumber daya yang berubah.",
  },
  "/super-admin/sistem": {
    eyebrow: "Sistem",
    title: "Sistem",
    description: "Kesehatan basis data, SSL, dan DNS, serta jadwal backup dan pemulihan sistem.",
    remah: [{ label: "Sistem" }],
  },
};

const BAWAAN = HEADER_PLATFORM["/super-admin"] as HeaderPlatform;

/**
 * Header untuk pathname aktif.
 *
 * Sub-rute memakai header menu induknya (mis. `/super-admin/desa/sukamaju` memakai
 * header `/super-admin/desa`). Pathname yang tidak dikenal memakai ringkasan
 * agar top bar tidak pernah kosong.
 */
export function headerPlatform(pathname: string): HeaderPlatform {
  const persis = HEADER_PLATFORM[pathname];
  if (persis) return persis;

  // Detail desa (`/super-admin/desa/sukamaju`) memakai konteks menu Desa.
  if (/^\/super-admin\/desa\/[a-z0-9-]+$/.test(pathname)) {
    return {
      eyebrow: "Desa",
      title: "Detail Desa",
      description: "Profil desa, domain, pengguna, kuota, dan riwayat audit desa.",
      remah: [{ label: "Desa", href: "/super-admin/desa" }],
    };
  }

  // Detail tema (`/super-admin/tema/12`) memakai konteks menu Tema.
  if (/^\/super-admin\/tema\/\d+$/.test(pathname)) {
    return {
      eyebrow: "Katalog",
      title: "Detail Tema",
      description: "Token tampilan, versi, status publikasi, dan desa yang memakai tema ini.",
      remah: [{ label: "Tema", href: "/super-admin/tema" }],
    };
  }

  const induk = Object.keys(HEADER_PLATFORM)
    .filter((href) => href !== "/super-admin" && pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];

  return induk ? (HEADER_PLATFORM[induk] as HeaderPlatform) : BAWAAN;
}
