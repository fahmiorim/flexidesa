import Image from "next/image";
import Link from "next/link";

import type { ThemeProfilData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Profil Desa native `senja@1.0.0`.
 *
 * Dossier hangat bernuansa senja: breadcrumb, daftar isi, tentang desa
 * beserta kepala desa, fakta ringkas, sejarah, visi-misi, wilayah dengan
 * peta, potensi, sarana-prasarana, dan data umum. Seluruh nilai berasal
 * dari `ThemeProfilData` yang disiapkan route dari use case tenant.
 */
const NAV = [
  { id: "tentang", label: "Tentang" },
  { id: "sejarah", label: "Sejarah" },
  { id: "visi-misi", label: "Visi & Misi" },
  { id: "wilayah", label: "Wilayah" },
  { id: "potensi", label: "Potensi" },
  { id: "sarana-prasarana", label: "Sarana" },
  { id: "data-umum", label: "Data Umum" },
];

export function ProfilSenja({
  villageName,
  location,
  heroImageUrl,
  tentang,
  fakta,
  sejarah,
  visi,
  misi,
  wilayah,
  potensi,
  sarana,
  dataUmum,
}: ThemeProfilData) {
  return (
    <div className={styles.profil} data-native="senja">
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Profil Desa</span>
      </nav>

      <header className={styles.profilKepala}>
        {heroImageUrl ? (
          <span className={styles.profilHero}>
            <Image
              src={heroImageUrl}
              alt={villageName ?? "Profil desa"}
              fill
              unoptimized
              sizes="100vw"
            />
          </span>
        ) : null}
        <div className={styles.profilJudulWrap}>
          <p className={styles.rubrik}>Profil desa</p>
          <h1 className={styles.profilJudul}>{villageName ?? "Profil Desa"}</h1>
          {location ? <p className={styles.profilLokasi}>{location}</p> : null}
        </div>
      </header>

      <nav className={styles.navProfil} aria-label="Daftar isi profil desa">
        {NAV.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>

      <section className={styles.bagianProfil} id="tentang" aria-labelledby="senja-tentang">
        <h2 id="senja-tentang" className={styles.judulBagian}>
          Tentang desa
        </h2>
        <div className={styles.tentangGrid}>
          <p className={styles.tentangTeks}>{tentang.teks}</p>
          <aside className={styles.kepalaDesa}>
            {tentang.fotoUrl ? (
              <span className={styles.kepalaFoto}>
                <Image src={tentang.fotoUrl} alt={tentang.fotoAlt} fill unoptimized sizes="160px" />
              </span>
            ) : null}
            <strong>{tentang.kepalaDesaNama ?? "Pemerintah Desa"}</strong>
            {tentang.kepalaDesaJabatan ? <small>{tentang.kepalaDesaJabatan}</small> : null}
          </aside>
        </div>
        <dl className={styles.faktaGrid}>
          <div>
            <dt>Berdiri</dt>
            <dd>{fakta.tahunBerdiri}</dd>
          </div>
          <div>
            <dt>Penduduk</dt>
            <dd>{fakta.penduduk}</dd>
          </div>
          <div>
            <dt>Keluarga</dt>
            <dd>{fakta.keluarga}</dd>
          </div>
          <div>
            <dt>Luas wilayah</dt>
            <dd>{fakta.luasWilayah}</dd>
          </div>
        </dl>
      </section>

      <section className={styles.bagianProfil} id="sejarah" aria-labelledby="senja-sejarah">
        <h2 id="senja-sejarah" className={styles.judulBagian}>
          Sejarah desa
        </h2>
        <div className={styles.sejarahGrid}>
          <p className={styles.sejarahTeks}>{sejarah.teks}</p>
          {sejarah.fotoUrl ? (
            <span className={styles.sejarahFoto}>
              <Image src={sejarah.fotoUrl} alt="Sejarah desa" fill unoptimized sizes="520px" />
            </span>
          ) : null}
        </div>
      </section>

      <section className={styles.bagianProfil} id="visi-misi" aria-labelledby="senja-visi">
        <h2 id="senja-visi" className={styles.judulBagian}>
          Visi & misi
        </h2>
        <blockquote className={styles.visi}>{visi}</blockquote>
        <ol className={styles.misi}>
          {misi.map((item, index) => (
            <li key={index}>
              <span aria-hidden="true">{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.bagianProfil} id="wilayah" aria-labelledby="senja-wilayah">
        <h2 id="senja-wilayah" className={styles.judulBagian}>
          Wilayah administratif
        </h2>
        <ul className={styles.wilayahDaftar}>
          {wilayah.kecamatan ? (
            <li>
              <span>Kecamatan</span>
              <strong>{wilayah.kecamatan}</strong>
            </li>
          ) : null}
          {wilayah.kabupaten ? (
            <li>
              <span>Kabupaten</span>
              <strong>{wilayah.kabupaten}</strong>
            </li>
          ) : null}
          {wilayah.provinsi ? (
            <li>
              <span>Provinsi</span>
              <strong>{wilayah.provinsi}</strong>
            </li>
          ) : null}
          {wilayah.dusun.length > 0 ? (
            <li>
              <span>Dusun</span>
              <strong>{wilayah.dusun.join(", ")}</strong>
            </li>
          ) : null}
        </ul>
        {wilayah.mapUrl ? (
          <iframe
            className={styles.wilayahPeta}
            title={`Peta ${villageName ?? "desa"}`}
            src={wilayah.mapUrl}
            loading="lazy"
          />
        ) : null}
      </section>

      {potensi.length > 0 ? (
        <section className={styles.bagianProfil} id="potensi" aria-labelledby="senja-potensi">
          <h2 id="senja-potensi" className={styles.judulBagian}>
            Potensi desa
          </h2>
          <ul className={styles.potensiGrid}>
            {potensi.map((item) => (
              <li key={item.judul} className={styles.potensiKartu}>
                <strong>{item.judul}</strong>
                {item.ringkasan ? <p>{item.ringkasan}</p> : null}
                {item.lokasi ? <span>{item.lokasi}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sarana.length > 0 ? (
        <section
          className={styles.bagianProfil}
          id="sarana-prasarana"
          aria-labelledby="senja-sarana"
        >
          <h2 id="senja-sarana" className={styles.judulBagian}>
            Sarana & prasarana
          </h2>
          <ul className={styles.saranaDaftar}>
            {sarana.map((item) => (
              <li key={item.nama}>
                <strong>{item.nama}</strong>
                {item.keterangan ? <p>{item.keterangan}</p> : null}
                {item.lokasi ? <span>{item.lokasi}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={styles.bagianProfil} id="data-umum" aria-labelledby="senja-data-umum">
        <h2 id="senja-data-umum" className={styles.judulBagian}>
          Data umum desa
        </h2>
        <dl className={styles.dataUmumGrid}>
          <div>
            <dt>Penduduk</dt>
            <dd>{dataUmum.penduduk}</dd>
          </div>
          <div>
            <dt>Keluarga</dt>
            <dd>{dataUmum.keluarga}</dd>
          </div>
          <div>
            <dt>Dusun</dt>
            <dd>{dataUmum.dusun}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
