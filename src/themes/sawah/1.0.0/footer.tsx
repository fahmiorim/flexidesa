import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `sawah@1.0.0`: tiga petak sawah berpematang. Identitas desa, kontak
 * kantor desa, dan menu masing-masing menempati satu petak hijau yang
 * dipisah celah seperti pematang. Tidak memuat tautan kabupaten atau media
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

export function FooterSawah({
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
    <footer data-tema="sawah" data-native="sawah" className="ft ft-sawah">
      <div className="ft-sawah-petak">
        <section aria-label="Identitas desa">
          <Lambang logoUrl={logoUrl} villageName={villageName} />
          <h2>{nama}</h2>
          <p>{tagline}</p>
        </section>
        <section aria-label="Kontak kantor desa">
          <h2>Kantor desa</h2>
          <address>
            <span>{alamat || location || "Alamat kantor desa belum tersedia"}</span>
            {telepon ? <a href={`tel:${telepon}`}>{telepon}</a> : null}
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          </address>
        </section>
        <nav aria-label="Menu desa">
          <h2>Jelajahi</h2>
          <ul>
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ft-sawah-hak">
        © {new Date().getFullYear()} {nama} · {judul}
      </p>
    </footer>
  );
}
