import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `keraton@1.0.0`: simetris seperti gapura pendopo. Pita ornamen emas,
 * lambang dan nama desa di sumbu tengah, menu satu baris dengan pemisah
 * belah ketupat, lalu kontak kantor desa rata tengah. Tidak memuat tautan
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

export function FooterKeraton({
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
    <footer data-tema="keraton" data-native="keraton" className="ft ft-keraton">
      <div aria-hidden="true" className="ft-keraton-pita" />
      <div className="ft-keraton-isi">
        <Lambang logoUrl={logoUrl} villageName={villageName} />
        <p className="ft-keraton-sapa">Pemerintah Desa</p>
        <p className="ft-keraton-nama">{nama}</p>
        <p className="ft-keraton-tagline">{tagline}</p>
        <nav aria-label="Menu desa">
          <ul className="ft-keraton-menu">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="ft-keraton-kontak">
          <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
          {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </address>
      </div>
      <p className="ft-keraton-hak">
        © {new Date().getFullYear()} {nama} · {judul}
      </p>
    </footer>
  );
}
