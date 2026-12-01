import Image from "next/image";
import Link from "next/link";

import styles from "./platform-landing.module.css";

/**
 * Landing page platform pada host induk FlexiDesa.
 * Halaman ini statis dan tidak membaca data tenant.
 *
 * Desain baru: kanvas terang, kartu bersih dengan garis halus dan bayangan
 * lembut, satu aksen biru brand — sejalan dengan bahasa visual aplikasi.
 */

const PILAR = [
  {
    nomor: "01",
    judul: "Website desa",
    isi: "Publikasikan profil, berita, agenda, galeri, dan informasi transparansi desa melalui portal resmi yang mudah diakses warga.",
    ikon: "⌂",
  },
  {
    nomor: "02",
    judul: "Layanan warga",
    isi: "Bantu warga mengajukan layanan administrasi, memantau proses, dan menyampaikan pengaduan secara lebih praktis.",
    ikon: "▤",
  },
  {
    nomor: "03",
    judul: "Administrasi desa",
    isi: "Kelola data kependudukan, surat, keuangan, inventaris, dan aktivitas pemerintahan dalam satu sistem.",
    ikon: "▦",
  },
] as const;

const FITUR = [
  {
    nomor: "01",
    judul: "Data penduduk",
    isi: "Kelola data warga dan keluarga dengan ruang kerja yang terstruktur.",
    ikon: "♙",
  },
  {
    nomor: "02",
    judul: "Layanan surat",
    isi: "Catat pengajuan, proses verifikasi, dan pantau status surat.",
    ikon: "▤",
  },
  {
    nomor: "03",
    judul: "Administrasi desa",
    isi: "Dukung pekerjaan operator melalui modul administrasi terpadu.",
    ikon: "▣",
  },
  {
    nomor: "04",
    judul: "Keuangan desa",
    isi: "Sajikan informasi dan pencatatan keuangan desa secara tertata.",
    ikon: "◫",
  },
  {
    nomor: "05",
    judul: "Website publik",
    isi: "Tampilkan profil, berita, agenda, galeri, dan informasi desa.",
    ikon: "⌂",
  },
  {
    nomor: "06",
    judul: "Inventaris",
    isi: "Catat aset dan inventaris desa agar lebih mudah dipantau.",
    ikon: "▧",
  },
  {
    nomor: "07",
    judul: "Audit aktivitas",
    isi: "Telusuri aktivitas operator melalui jejak audit sistem.",
    ikon: "◷",
  },
  {
    nomor: "08",
    judul: "Multi-tenant",
    isi: "Satu platform untuk banyak desa dengan pemisahan data tiap tenant.",
    ikon: "⬡",
  },
] as const;

const PERAN = [
  {
    ikon: "♙",
    judul: "Warga desa",
    isi: "Ajukan layanan dan pantau pengajuan.",
    href: "/masuk",
    tautan: "Masuk layanan warga",
  },
  {
    ikon: "▦",
    judul: "Operator desa",
    isi: "Kelola data dan administrasi desa.",
    href: "/masuk",
    tautan: "Masuk staf desa",
  },
  {
    ikon: "⬡",
    judul: "Pengelola platform",
    isi: "Kelola tenant dan domain desa.",
    href: "/super-admin",
    tautan: "Masuk Super Admin",
  },
] as const;

export function PlatformLanding() {
  return (
    <main className={styles.site}>
      <header className={styles.header}>
        <div className={styles.container + " " + styles.headerInner}>
          <Link className={styles.brand} href="/" aria-label="FlexiDesa beranda">
            <Image
              src="/images/logo.png"
              alt=""
              width={44}
              height={44}
              className={styles.brandMark}
              priority
            />
            <span className={styles.brandCopy}>
              <strong>
                FlexiDesa<span>.id</span>
              </strong>
              <small>Sistem Informasi Desa Terpadu</small>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Navigasi utama">
            <a className={styles.navActive} href="#beranda">
              Beranda
            </a>
            <a href="#fitur">Fitur</a>
            <a href="#pilar">Solusi</a>
            <a href="#akses">Akses</a>
          </nav>

          <div className={styles.headerActions}>
            <Link className={styles.loginButton} href="/masuk">
              Masuk
            </Link>
            <Link className={styles.demoButton} href="/masuk">
              Coba Demo <span aria-hidden="true">↗</span>
            </Link>
            <details className={styles.mobileNav}>
              <summary className={styles.mobileNavToggle} aria-label="Buka menu navigasi">
                <span aria-hidden="true">☰</span> Menu
              </summary>
              <nav className={styles.mobileNavPanel} aria-label="Navigasi seluler">
                <a className={styles.navActive} href="#beranda">
                  Beranda
                </a>
                <a href="#fitur">Fitur</a>
                <a href="#pilar">Solusi</a>
                <a href="#akses">Akses</a>
                <Link href="/masuk">Masuk</Link>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <section className={styles.hero} id="beranda">
        <div className={styles.container + " " + styles.heroGrid}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <i aria-hidden="true" /> Platform digital desa
            </span>
            <h1>
              Sistem Informasi Desa
              <br />
              <em>Modern, Terpadu,</em> dan
              <br />
              Mudah Digunakan.
            </h1>
            <p className={styles.heroDescription}>
              Platform terpadu data, layanan, dan informasi desa.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/masuk">
                Coba FlexiDesa <span aria-hidden="true">↗</span>
              </Link>
              <a className={styles.secondaryButton} href="#fitur">
                <span aria-hidden="true">▦</span> Jelajahi fitur
              </a>
            </div>
            <div className={styles.trustPoints}>
              <span>
                <i aria-hidden="true">✓</i> Mudah digunakan
              </span>
              <span>
                <i aria-hidden="true">✓</i> Data terisolasi
              </span>
              <span>
                <i aria-hidden="true">✓</i> Akses berbasis peran
              </span>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.browserFrame}>
              <div className={styles.browserBar}>
                <span className={styles.browserDot} aria-hidden="true" />
                <span className={styles.browserDot} aria-hidden="true" />
                <span className={styles.browserDot} aria-hidden="true" />
                <span className={styles.browserUrl}>app.flexidesa.id</span>
              </div>
              <Image
                src="/images/platform-dashboard-preview.svg"
                alt="Ilustrasi dashboard FlexiDesa pada laptop dan ponsel"
                width={1120}
                height={760}
                priority
                className={styles.dashboardPreview}
              />
            </div>
            <div className={styles.floatingNote}>
              <span className={styles.floatingIcon} aria-hidden="true">
                ✓
              </span>
              <span>
                <strong>Terintegrasi</strong>
                <small>Website dan administrasi desa</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.valueBand} aria-label="Keunggulan platform">
        <div className={styles.container + " " + styles.valueGrid}>
          <div className={styles.valueIntro}>
            <span className={styles.kicker}>Satu ekosistem</span>
            <strong>Dirancang untuk kebutuhan desa</strong>
          </div>
          <div className={styles.valueItem}>
            <b>01</b>
            <span>
              <strong>Multi-desa</strong>
              <small>Satu platform terpusat</small>
            </span>
          </div>
          <div className={styles.valueItem}>
            <b>02</b>
            <span>
              <strong>Domain sendiri</strong>
              <small>Identitas digital tiap desa</small>
            </span>
          </div>
          <div className={styles.valueItem}>
            <b>03</b>
            <span>
              <strong>Data terpisah</strong>
              <small>Ruang data tiap tenant</small>
            </span>
          </div>
          <div className={styles.valueItem}>
            <b>04</b>
            <span>
              <strong>Berbasis peran</strong>
              <small>Akses sesuai tanggung jawab</small>
            </span>
          </div>
        </div>
      </section>

      <section className={styles.section} id="pilar">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.kicker}>Satu platform, banyak kemudahan</span>
              <h2>
                Seluruh kebutuhan desa,
                <br />
                <em>dalam satu alur kerja.</em>
              </h2>
            </div>
            <p>
              Mulai dari informasi publik hingga pekerjaan administrasi harian, terhubung dalam satu
              ekosistem digital.
            </p>
          </div>
          <div className={styles.pilarGrid}>
            {PILAR.map((item) => (
              <article className={styles.pilarCard} key={item.nomor}>
                <div className={styles.pilarTop}>
                  <span className={styles.pilarIcon} aria-hidden="true">
                    {item.ikon}
                  </span>
                  <span className={styles.pilarNumber}>{item.nomor}</span>
                </div>
                <h3>{item.judul}</h3>
                <p>{item.isi}</p>
                <a href="#fitur">
                  Pelajari fitur <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.featureSection} id="fitur">
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.kicker}>Fitur unggulan FlexiDesa</span>
            <h2>
              Lebih praktis untuk <em>melayani warga.</em>
            </h2>
            <p>
              Modul yang mendukung tata kelola pemerintahan desa secara lebih efektif dan
              transparan.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {FITUR.map((item) => (
              <article className={styles.featureCard} key={item.nomor}>
                <span className={styles.featureIcon} aria-hidden="true">
                  {item.ikon}
                </span>
                <span className={styles.featureNumber}>{item.nomor}</span>
                <h3>{item.judul}</h3>
                <p>{item.isi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="akses">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.kicker}>Akses FlexiDesa</span>
              <h2>
                Satu aplikasi.
                <br />
                <em>Peran yang saling terhubung.</em>
              </h2>
            </div>
            <p>
              Setiap pengguna mendapatkan ruang kerja sesuai perannya, sementara data tiap desa
              tetap terpisah.
            </p>
          </div>
          <div className={styles.accessGrid}>
            {PERAN.map((item) => (
              <article className={styles.accessCard} key={item.judul}>
                <span className={styles.accessIcon} aria-hidden="true">
                  {item.ikon}
                </span>
                <h3>{item.judul}</h3>
                <p>{item.isi}</p>
                <Link href={item.href}>
                  {item.tautan} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaPanel}>
            <div className={styles.ctaCopy}>
              <span className={styles.kicker}>Langkah menuju desa digital</span>
              <h2>
                Siap membawa desa
                <br />
                melangkah lebih maju?
              </h2>
              <p>Kenali bagaimana FlexiDesa dapat mendukung pelayanan dan administrasi desa.</p>
              <div className={styles.heroActions}>
                <Link className={styles.ctaPrimary} href="/masuk">
                  Mulai Sekarang <span aria-hidden="true">↗</span>
                </Link>
                <a className={styles.ctaSecondary} href="#fitur">
                  Lihat Fitur
                </a>
              </div>
            </div>
            <div className={styles.ctaVisual}>
              <Image
                src="/images/platform-village-landscape.svg"
                alt="Ilustrasi lanskap desa"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.ctaImage}
              />
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerMain}>
            <div className={styles.footerBrand}>
              <Link className={styles.brand} href="/">
                <Image src="/images/logo.png" alt="" width={40} height={40} />
                <span className={styles.brandCopy}>
                  <strong>
                    FlexiDesa<span>.id</span>
                  </strong>
                  <small>Sistem Informasi Desa Terpadu</small>
                </span>
              </Link>
              <p>Teknologi untuk mendukung pelayanan publik dan tata kelola pemerintahan desa.</p>
            </div>
            <div className={styles.footerLinks}>
              <strong>Jelajahi</strong>
              <a href="#pilar">Solusi</a>
              <a href="#fitur">Fitur</a>
              <a href="#akses">Akses pengguna</a>
            </div>
            <div className={styles.footerLinks}>
              <strong>Akses</strong>
              <Link href="/masuk">Login</Link>
              <Link href="/super-admin">Super Admin</Link>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© {new Date().getFullYear()} FlexiDesa. Seluruh hak cipta dilindungi.</span>
            <span>Platform Sistem Informasi Desa</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
