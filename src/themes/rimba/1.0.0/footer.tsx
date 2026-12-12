import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `rimba@1.0.0`: papan penanda di tepi hutan. Kontak kantor desa
 * berjajar mendatar di pita atas bergaris putus-putus, lalu nama desa dan
 * menu dalam satu baris rendah bergaya catatan lapangan. Tidak memuat tautan
 * kabupaten atau media sosial yang di-hardcode.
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

export function FooterRimba({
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
    <footer data-tema="rimba" data-native="rimba" className="ft ft-rimba">
      <address className="ft-rimba-kontak">
        <span>
          <small>Kantor desa</small>
          {alamat || location || "Alamat kantor desa belum tersedia"}
        </span>
        {telepon ? (
          <a href={`tel:${telepon}`}>
            <small>Telepon</small>
            {telepon}
          </a>
        ) : null}
        {email ? (
          <a href={`mailto:${email}`}>
            <small>Surel</small>
            {email}
          </a>
        ) : null}
      </address>
      <div className="ft-rimba-isi">
        <div className="ft-rimba-identitas">
          <Lambang logoUrl={logoUrl} villageName={villageName} />
          <span>
            <strong>{nama}</strong>
            <small>{tagline}</small>
          </span>
        </div>
        <nav aria-label="Menu desa">
          <ul className="ft-rimba-menu">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ft-rimba-hak">
        © {new Date().getFullYear()} {nama} / {judul}
      </p>
    </footer>
  );
}
