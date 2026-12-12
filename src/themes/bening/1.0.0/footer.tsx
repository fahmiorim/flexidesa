import Link from "next/link";

import type { ThemeFooterProps } from "../../types";

/**
 * Footer `bening@1.0.0`: indeks teks polos tanpa lambang di atas kolam toska
 * muda yang dibuka tepi gelombang (motif "mata air" Bening). Tiga baris yang
 * dipisah garis rambut — nama dan tagline, kontak kantor desa, lalu menu
 * sebagai tautan teks — mengikuti kolom sempit halaman Bening. Tidak memuat
 * tautan kabupaten atau media sosial yang di-hardcode.
 */
const MENU = [
  { href: "/profil", label: "Profil" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/berita", label: "Berita" },
  { href: "/agenda", label: "Agenda" },
  { href: "/galeri", label: "Galeri" },
  { href: "/layanan", label: "Layanan" },
  { href: "/pengaduan", label: "Pengaduan" },
  { href: "/statistik", label: "Data" },
  { href: "/transparansi/apbdes", label: "APBDes" },
  { href: "/kontak", label: "Kontak" },
];

export function FooterBening({
  villageName,
  location,
  judul,
  tagline,
  alamat,
  telepon,
  email,
}: ThemeFooterProps) {
  const nama = villageName ?? "Desa";
  return (
    <footer data-tema="bening" data-native="bening" className="ft ft-bening-luar">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="ft-bening-tepi block h-8 w-full"
      >
        <path d="M0 24c120 18 240 18 360 0s240-18 360 0 240 18 360 0 240-18 360 0V0H0z" />
      </svg>
      <div className="ft-bening">
        <dl className="ft-bening-baris">
          <div>
            <dt>{nama}</dt>
            <dd>{tagline}</dd>
          </div>
          <div>
            <dt>Kantor desa</dt>
            <dd>
              {alamat || location || "Alamat kantor desa belum tersedia"}
              {telepon ? (
                <>
                  {" · "}
                  <a href={`tel:${telepon}`}>{telepon}</a>
                </>
              ) : null}
              {email ? (
                <>
                  {" · "}
                  <a href={`mailto:${email}`}>{email}</a>
                </>
              ) : null}
            </dd>
          </div>
        </dl>
        <nav aria-label="Menu desa" className="ft-bening-menu">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href}>
              {m.label}
            </Link>
          ))}
        </nav>
        <small className="ft-bening-hak">
          © {new Date().getFullYear()} {nama} — {judul}
        </small>
      </div>
    </footer>
  );
}
