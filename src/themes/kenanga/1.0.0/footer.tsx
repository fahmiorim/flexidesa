import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `kenanga@1.0.0`: penutup bergaya surat. Salam hangat dari desa
 * bertipografi miring, tagline sebagai isi surat dengan tanda tangan
 * pemerintah desa, panel kontak membulat, dan menu dua kolom. Tidak memuat
 * tautan kabupaten atau media sosial yang di-hardcode.
 */
const MENU = [
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/berita", label: "Berita" },
  { href: "/agenda", label: "Agenda" },
  { href: "/galeri", label: "Galeri" },
  { href: "/layanan", label: "Layanan" },
  { href: "/pengaduan", label: "Pengaduan" },
  { href: "/statistik", label: "Data Desa" },
  { href: "/transparansi/apbdes", label: "APBDes" },
  { href: "/kontak", label: "Kontak" },
];

export function FooterKenanga({
  villageName,
  location,
  logoUrl,
  judul,
  tagline,
  alamat,
  telepon,
  email,
}: ThemeFooterProps) {
  const nama = villageName ?? "Desa";
  return (
    <footer data-tema="kenanga" data-native="kenanga" className="ft ft-kenanga">
      <div className="ft-kenanga-isi">
        <div className="ft-kenanga-surat">
          {logoUrl ? (
            <Image src={logoUrl} alt="" width={48} height={48} unoptimized className="ft-logo" />
          ) : null}
          <p className="ft-kenanga-salam">Salam hangat dari {nama}</p>
          <p className="ft-kenanga-teks">{tagline}</p>
          <p className="ft-kenanga-ttd">— Pemerintah Desa {nama}</p>
        </div>
        <address className="ft-kenanga-kontak">
          <strong>Hubungi kami</strong>
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </address>
        <nav aria-label="Menu desa" className="ft-kenanga-nav">
          <ul>
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ft-kenanga-hak">
        © {new Date().getFullYear()} {nama} · {judul}
      </p>
    </footer>
  );
}
