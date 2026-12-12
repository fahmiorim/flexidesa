import Image from "next/image";
import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `praja@1.0.0`: portal resmi transparansi. Baris atas berisi lambang
 * dan nama pemerintah desa dengan tombol layanan cepat, lalu kontak dalam
 * bentuk tabel definisi dan menu berkolom, ditutup bilah aksen. Tidak memuat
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

const CEPAT = [
  { href: "/layanan", label: "Ajukan layanan" },
  { href: "/pengaduan", label: "Sampaikan aduan" },
  { href: "/transparansi/apbdes", label: "Lihat APBDes" },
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

export function FooterPraja({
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
    <footer data-tema="praja" data-native="praja" className="ft ft-praja">
      <div className="ft-praja-atas">
        <div className="ft-praja-identitas">
          <Lambang logoUrl={logoUrl} villageName={villageName} />
          <div>
            <small>Pemerintah Desa</small>
            <strong>{nama}</strong>
          </div>
        </div>
        <div className="ft-praja-cepat">
          {CEPAT.map((c) => (
            <Link key={c.href} href={c.href}>
              {c.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="ft-praja-isi">
        <p className="ft-praja-tagline">{tagline}</p>
        <dl className="ft-praja-kontak">
          <div>
            <dt>Alamat</dt>
            <dd>{alamat || location || "Alamat kantor desa belum tersedia"}</dd>
          </div>
          {telepon ? (
            <div>
              <dt>Telepon</dt>
              <dd>
                <a href={`tel:${telepon}`}>{telepon}</a>
              </dd>
            </div>
          ) : null}
          {email ? (
            <div>
              <dt>Surel</dt>
              <dd>
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
          ) : null}
        </dl>
        <nav aria-label="Menu desa">
          <ul className="ft-praja-menu">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ft-praja-hak">
        © {new Date().getFullYear()} {nama} — {judul}
      </p>
    </footer>
  );
}
