import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/app/(auth)/masuk/login-form";
import { hostPlatform } from "@/features/info-desa/desa/application/platform-host";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { adalahHostPlatform } from "@/features/info-desa/desa/domain/host";
import { urlMediaDesa } from "@/features/info-desa/publik/application/media-url";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { isSuperAdminUser } from "@/features/multi-desa/application/provisioning-use-cases";
import { getCurrentUser } from "@/lib/dal";
import { safeNextPath } from "@/lib/safe-next-path";

import styles from "./masuk-admin.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host");
  const adalahPlatform = adalahHostPlatform(host, hostPlatform);
  return {
    title: adalahPlatform ? "Masuk Super Admin" : "Masuk Admin Desa",
    description: adalahPlatform
      ? "Akses konsol Super Admin FlexiDesa."
      : "Akses ruang kerja administrasi desa.",
    robots: { index: false, follow: false },
  };
}

type SearchParams = Promise<{ next?: string | string[] }>;

export default async function AdminLoginPage({ searchParams }: { searchParams: SearchParams }) {
  const host = (await headers()).get("host");
  // Host platform bukan tenant: jangan panggil getIdentitasFromRequest() di sini,
  // resolver itu melempar 404 untuk host platform sehingga halaman ini tidak
  // bisa dibuka dari flexidesa.id. Di host platform tampilkan branding
  // FlexiDesa; di host desa tetap pakai identitas desa seperti biasa.
  const adalahPlatform = adalahHostPlatform(host, hostPlatform);
  const [user, desa] = await Promise.all([
    getCurrentUser(),
    adalahPlatform ? Promise.resolve(null) : getIdentitasFromRequest(),
  ]);
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);
  const namaDesa = desa?.namaDesa ?? "FlexiDesa";
  const logoDesa = desa ? urlMediaDesa(desa.logo, desa.id) : "/images/flexidesa-icon.svg";
  const inisialDesa = namaDesa.trim().charAt(0).toUpperCase();

  if (user) {
    if (user.residentId !== null) redirect("/layanan-mandiri");
    // Super admin masuk lewat halaman yang sama; arahkan ke konsol, bukan
    // beranda desa. Tautan dalam konsol (`next=/super-admin/...`) dihormati.
    if (user.villageId === null && (await isSuperAdminUser(user))) {
      redirect(nextPath.startsWith("/super-admin") ? nextPath : "/super-admin");
    }
    redirect(nextPath);
  }

  // Tema publik desa ikut mewarnai halaman masuk; gagal memuat tema tidak
  // boleh menghalangi staf masuk, jadi jatuh ke tampilan netral.
  const tema = desa ? await muatTemaPublik(desa.id).catch(() => null) : null;

  return (
    <main className={styles.screen} data-login="admin" data-tema={tema?.slug}>
      <section
        className={styles.visual}
        data-lg="visual"
        aria-label={
          adalahPlatform ? "Konsol Super Admin FlexiDesa" : `Ruang kerja Admin Desa ${namaDesa}`
        }
      >
        <div className={styles.photo} data-lg="foto" aria-hidden="true" />

        <header className={styles.brand} data-lg="merek">
          {logoDesa ? (
            <Image src={logoDesa} alt="" width={44} height={44} priority unoptimized />
          ) : (
            <span className={styles.brandMark} aria-hidden="true">
              {inisialDesa}
            </span>
          )}
          <span>
            <strong>{namaDesa}</strong>
            <small>{adalahPlatform ? "Platform FlexiDesa" : "Pemerintah Desa"}</small>
          </span>
        </header>

        <div className={styles.content} data-lg="isi">
          <span className={styles.eyebrow} data-lg="label">
            <i /> {adalahPlatform ? "AREA PENGELOLA PLATFORM" : "AREA ADMINISTRASI DESA"}
          </span>
          <h1 data-lg="judul">
            {adalahPlatform ? (
              <>
                Konsol Super Admin, <em>lebih tertata.</em>
              </>
            ) : (
              <>
                Ruang kerja desa, <em>lebih tertata.</em>
              </>
            )}
          </h1>
          <p data-lg="desk">
            {adalahPlatform
              ? "Kelola semua desa, domain, tema, dan pengguna platform."
              : "Kelola data, surat, keuangan, dan layanan desa."}
          </p>

          {!adalahPlatform && (
            <div className={styles.featureList} data-lg="fitur-daftar">
              <div className={styles.feature} data-lg="fitur">
                <span className={styles.featureIcon} data-lg="ikon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 8h4M19 6v4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span>
                  <b>Data kependudukan</b>
                  <small>Penduduk, keluarga, dan wilayah</small>
                </span>
              </div>
              <div className={styles.feature} data-lg="fitur">
                <span className={styles.featureIcon} data-lg="ikon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 3.5h7l3 3v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 3.5v3h3M9 12h5M9 16h5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span>
                  <b>Persuratan &amp; layanan</b>
                  <small>Proses surat dan permohonan warga</small>
                </span>
              </div>
              <div className={styles.feature} data-lg="fitur">
                <span className={styles.featureIcon} data-lg="ikon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 19.5V10l8-5.5 8 5.5v9.5M2.8 19.5h18.4M9 19.5v-5h6v5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M12 8.5v3M10.5 10h3" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <span>
                  <b>Keuangan desa</b>
                  <small>APBDes dan laporan transparan</small>
                </span>
              </div>
            </div>
          )}
        </div>

        <footer className={styles.visualFooter} data-lg="kaki">
          <span>{adalahPlatform ? "PENGELOLA PLATFORM" : "ADMINISTRASI DESA"}</span>
          <span>TERBATAS · TERCATAT · AMAN</span>
        </footer>
      </section>

      <section className={styles.panel} data-lg="panel" aria-labelledby="admin-login-title">
        <div className={styles.cardArea} data-lg="area-kartu">
          <div className={styles.card} data-lg="kartu">
            <div className={styles.cardIcon} data-lg="ikon-kartu" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M8 39.5V20l16-10 16 10v19.5M4 39.5h40"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 39.5V29h14v10.5M19 21h3M26 21h3M19 25.5h3M26 25.5h3"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className={styles.cardEyebrow}>
              {adalahPlatform ? "AKSES PENGELOLA PLATFORM" : "AKSES STAF DESA"}
            </span>
            <h2 id="admin-login-title" data-lg="judul-kartu">
              Masuk ke ruang kerja
            </h2>
            <p className={styles.cardIntro}>
              {adalahPlatform
                ? "Gunakan akun pengelola platform untuk masuk ke konsol Super Admin."
                : "Gunakan akun Admin Desa atau operator yang diberikan oleh pemerintah desa."}
            </p>

            <div className={styles.formArea}>
              <LoginForm nextPath={nextPath} />
            </div>

            <div className={styles.securityNote} data-lg="catatan">
              <span aria-hidden="true">✓</span>
              <p>
                <strong>
                  {adalahPlatform
                    ? "Akses terbatas untuk pengelola platform"
                    : "Akses terbatas untuk staf desa"}
                </strong>
                <small>Jangan bagikan nama pengguna dan kata sandi Anda.</small>
              </p>
            </div>

            {!adalahPlatform && (
              <p className={styles.switch}>
                Warga desa?{" "}
                <Link href="/masuk">
                  Masuk ke layanan warga <span aria-hidden="true">→</span>
                </Link>
              </p>
            )}

            <p className={styles.backRow}>
              <Link href="/" className={styles.backLink}>
                ← {adalahPlatform ? "Kembali ke beranda" : "Kembali ke website desa"}
              </Link>
            </p>
          </div>
        </div>

        <footer className={styles.panelFooter} data-lg="kaki-panel">
          {adalahPlatform ? (
            <>
              © {new Date().getFullYear()} FlexiDesa <span>·</span> Platform Sistem Informasi Desa
            </>
          ) : (
            <>
              © {new Date().getFullYear()} Pemerintah {namaDesa} <span>·</span> Sistem Informasi
              Desa
            </>
          )}
        </footer>
      </section>
    </main>
  );
}
