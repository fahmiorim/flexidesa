import {
  Activity,
  Building2,
  Globe,
  LayoutDashboard,
  Palette,
  ScrollText,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ItemNavigasi = {
  href: string;
  label: string;
  keterangan: string;
  icon: LucideIcon;
};

export type GrupNavigasi = {
  label: string;
  items: readonly ItemNavigasi[];
};

export const MENU_SUPER_ADMIN: readonly GrupNavigasi[] = [
  {
    label: "Dashboard",
    items: [
      {
        href: "/super-admin",
        label: "Ringkasan",
        keterangan: "Kondisi platform dan hal yang perlu ditindak",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Manajemen platform",
    items: [
      {
        href: "/super-admin/desa",
        label: "Desa / Tenant",
        keterangan: "Daftar desa, paket, dan status",
        icon: Building2,
      },
      {
        href: "/super-admin/domain",
        label: "Domain",
        keterangan: "Domain desa, DNS, dan SSL",
        icon: Globe,
      },
      {
        href: "/super-admin/pengguna",
        label: "Pengguna",
        keterangan: "Akun platform dan admin desa",
        icon: Users,
      },
      {
        href: "/super-admin/tema",
        label: "Tema",
        keterangan: "Tampilan website tiap desa",
        icon: Palette,
      },
    ],
  },
  {
    label: "Operasional",
    items: [
      {
        href: "/super-admin/sistem",
        label: "Monitoring & Sistem",
        keterangan: "Kesehatan layanan dan backup",
        icon: Activity,
      },
      {
        href: "/super-admin/audit",
        label: "Audit Log",
        keterangan: "Riwayat aktivitas lintas desa",
        icon: ScrollText,
      },
    ],
  },
];

/** Aksi cepat yang bisa dipanggil dari palet perintah. */
export const AKSI_CEPAT = [
  {
    href: "/super-admin/desa/tambah",
    label: "Tambah desa baru",
    keterangan: "Buat tenant dan admin pertama",
  },
  {
    href: "/super-admin/domain",
    label: "Hubungkan domain",
    keterangan: "Tambah domain untuk desa",
  },
  { href: "/super-admin/tema", label: "Terapkan tema", keterangan: "Ganti tampilan website desa" },
  {
    href: "/super-admin/pengguna",
    label: "Tambah akun platform",
    keterangan: "Undang pengelola platform",
  },
  {
    href: "/super-admin/pengguna?tab=desa",
    label: "Cari pengguna desa",
    keterangan: "Direktori akun semua desa",
  },
  {
    href: "/super-admin/audit",
    label: "Unduh audit log",
    keterangan: "Ekspor riwayat aktivitas ke CSV",
  },
] as const;

export function semuaItemNavigasi(): ItemNavigasi[] {
  return MENU_SUPER_ADMIN.flatMap((grup) => [...grup.items]);
}

export function navigasiAktif(pathname: string, href: string): boolean {
  return href === "/super-admin"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

const LABEL_SEGMEN: Record<string, string> = {
  tambah: "Tambah",
  ekspor: "Ekspor",
};

export type RemahRoti = { href: string; label: string };

export function remahRoti(pathname: string): RemahRoti[] {
  const hasil: RemahRoti[] = [{ href: "/super-admin", label: "Super Admin" }];
  if (pathname === "/super-admin" || pathname === "/super-admin/") {
    hasil.push({ href: "/super-admin", label: "Ringkasan" });
    return hasil;
  }
  const items = semuaItemNavigasi();
  const segmen = pathname
    .replace(/^\/super-admin\/?/, "")
    .split("/")
    .filter(Boolean);
  let jalur = "/super-admin";
  for (const bagian of segmen) {
    jalur = `${jalur}/${bagian}`;
    const item = items.find((kandidat) => kandidat.href === jalur);
    hasil.push({
      href: jalur,
      label:
        item?.label ?? LABEL_SEGMEN[bagian] ?? bagian.charAt(0).toUpperCase() + bagian.slice(1),
    });
  }
  return hasil;
}
