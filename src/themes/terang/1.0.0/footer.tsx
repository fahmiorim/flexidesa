import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `terang@1.0.0`: kontras tinggi untuk mata yang lelah. Latar hitam,
 * huruf besar, kontak sebagai tombol lebar yang mudah disentuh, dan menu
 * sebagai kisi kotak bergaris tebal. Tidak memuat tautan kabupaten atau media
 * sosial yang di-hardcode.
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

export function FooterTerang({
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
    <footer data-tema="terang" data-native="terang" className="ft ft-terang">
      <div className="ft-terang-isi">
        <div className="ft-terang-identitas">
          <Lambang logoUrl={logoUrl} villageName={villageName} />
          <div>
            <p className="ft-terang-nama">{nama}</p>
            <p>{tagline}</p>
          </div>
        </div>
        <address className="ft-terang-kontak">
          <p>
            <strong>Alamat kantor desa:</strong>{" "}
            {alamat || location || "Alamat kantor desa belum tersedia"}
          </p>
          <div className="ft-terang-tombol">
            {telepon ? <a href={`tel:${telepon}`}>Telepon {telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>Kirim surel ke {email}</a> : null}
          </div>
        </address>
        <nav aria-label="Menu desa">
          <ul className="ft-terang-menu">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="ft-terang-hak">
          © {new Date().getFullYear()} {nama}. {judul}.
        </p>
      </div>
    </footer>
  );
}
