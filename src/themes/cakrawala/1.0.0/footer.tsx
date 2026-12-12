import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `cakrawala@1.0.0`: bilah status dasbor. Satu baris padat berisi
 * identitas desa, menu sebagai pil, dan kontak sebagai cip, lalu baris kecil
 * hak cipta. Tidak memuat tautan kabupaten atau media sosial yang
 * di-hardcode.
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

function Lambang({ logoUrl, villageName }: Pick<ThemeFooterProps, "logoUrl" | "villageName">) {
  return logoUrl ? (
    <Image src={logoUrl} alt="" width={56} height={56} unoptimized className="ft-logo" />
  ) : (
    <span aria-hidden="true" className="ft-logo ft-logo-huruf">
      {(villageName ?? "D").slice(0, 1)}
    </span>
  );
}

export function FooterCakrawala({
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
    <footer data-tema="cakrawala" data-native="cakrawala" className="ft ft-cakrawala">
      <div className="ft-cakrawala-bilah">
        <div className="ft-cakrawala-identitas">
          <Lambang logoUrl={logoUrl} villageName={villageName} />
          <span>
            <strong>{nama}</strong>
            <small>{tagline}</small>
          </span>
        </div>
        <nav aria-label="Menu desa">
          <ul className="ft-cakrawala-menu">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="ft-cakrawala-kontak">
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </address>
      </div>
      <p className="ft-cakrawala-hak">
        <span>
          © {new Date().getFullYear()} {nama}
        </span>
        <span>{judul}</span>
      </p>
    </footer>
  );
}
