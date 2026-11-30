import Image from "next/image";
import Link from "next/link";

import type { ThemeHeroProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Hero beranda `senja@1.0.0`.
 *
 * Panel senja bergradasi (sienna pekat ke amber) dengan cakram matahari
 * terbenam, sorotan amber pada nama desa, dua aksi (amber penuh dan garis
 * kaca), lalu kartu kaca berisi potret serta identitas kepala desa. Bila
 * foto tidak tersedia, panel memakai gradasi bertoken agar kontras tetap
 * aman. Seluruh nilai berasal dari `ThemeHeroProps`, sehingga tidak ada
 * field hero bersama yang hilang.
 */
export function HeroSenja({
  villageName,
  location,
  leaderName,
  leaderRole,
  leaderPhotoUrl,
  heroImageUrl,
  judulHero,
  subHero,
  ctaUtama,
  ctaSekunder,
}: ThemeHeroProps) {
  return (
    <section
      className={styles.hero}
      data-hero="senja"
      data-native="senja"
      aria-label="Sambutan beranda"
    >
      <span className={styles.heroMatahari} aria-hidden="true" />
      {heroImageUrl ? (
        <Image
          src={heroImageUrl}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className={styles.heroFoto}
        />
      ) : null}
      <span className={styles.heroTirai} aria-hidden="true" />

      <div className={styles.heroIsi}>
        <div className={styles.heroTeks}>
          <p className={styles.heroChip}>
            <i className={styles.heroTitik} aria-hidden="true" />
            <span>
              Portal digital resmi
              {villageName ? ` · ${villageName}` : ""}
              {location ? ` · ${location}` : ""}
            </span>
          </p>

          <h1 className={styles.heroJudul}>
            {judulHero} <em className={styles.heroSorot}>{villageName ?? "Desa"}</em>
          </h1>

          <p className={styles.heroSub}>{subHero}</p>

          <div className={styles.heroAksi}>
            <Link className={styles.tombolAmber} href={ctaUtama.href}>
              {ctaUtama.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.tombolGaris} href={ctaSekunder.href}>
              {ctaSekunder.label}
            </Link>
          </div>
        </div>

        <aside className={styles.heroKartu} aria-label="Pemerintah desa">
          <div className={styles.kartuKepala}>
            <span className={styles.kartuLabel}>Pemerintah desa</span>
            <span className={styles.kartuStatus}>
              <i aria-hidden="true" />
              Aktif melayani
            </span>
          </div>

          <div className={styles.kartuProfil}>
            {leaderPhotoUrl ? (
              <span className={styles.heroPotret}>
                <Image
                  src={leaderPhotoUrl}
                  alt={leaderName ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="112px"
                  className={styles.heroPotretFoto}
                />
              </span>
            ) : (
              <span className={styles.heroPotret} aria-hidden="true">
                <b>{(leaderName ?? villageName ?? "D").trim().charAt(0)}</b>
              </span>
            )}

            <span className={styles.kartuIdentitas}>
              <small>{leaderRole ?? "Kepala Desa"}</small>
              <strong>{leaderName ?? "Pemerintah Desa"}</strong>
              {location ? <span className={styles.kartuWilayah}>{location}</span> : null}
            </span>
          </div>

          <div className={styles.kartuAksi}>
            <Link href="/profil">
              Profil lengkap <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pemerintahan">Struktur perangkat</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
