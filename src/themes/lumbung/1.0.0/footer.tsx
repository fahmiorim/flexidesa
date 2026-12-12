import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `lumbung@1.0.0`: hangat seperti halaman terakhir jurnal desa.
 * Tagline tampil sebagai kutipan besar di kiri, kartu kontak kantor desa di
 * kanan, dan menu sebagai deretan pil di bawahnya. Tidak memuat tautan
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

export function FooterLumbung({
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
    <footer data-tema="lumbung" data-native="lumbung" className="ft ft-lumbung">
      <div className="ft-lumbung-isi">
        <div className="ft-lumbung-cerita">
          <div className="ft-lumbung-identitas">
            <Lambang logoUrl={logoUrl} villageName={villageName} />
            <span>
              <strong>{nama}</strong>
              {location ? <small>{location}</small> : null}
            </span>
          </div>
          <blockquote className="ft-lumbung-kutipan">
            <p>&ldquo;{tagline}&rdquo;</p>
          </blockquote>
        </div>
        <address className="ft-lumbung-kartu">
          <strong>Mampir ke kantor desa</strong>
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>Telepon {telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </address>
        <nav aria-label="Menu desa" className="ft-lumbung-nav">
          <ul>
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ft-lumbung-hak">
        © {new Date().getFullYear()} {nama} — {judul}
      </p>
    </footer>
  );
}
