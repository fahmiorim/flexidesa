import Image from "next/image";
import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeGaleriData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Galeri Desa native `senja@1.0.0`.
 *
 * Kanvas hangat bernuansa senja: spanduk sampul, tab jenis galeri
 * (semua/foto/album/video), pencarian, filter kategori, kartu album, grid
 * foto, dan daftar video. Seluruh nilai berasal dari `ThemeGaleriData`
 * yang disiapkan route; filter memakai parameter URL yang sama dengan
 * route bersama sehingga tidak ada perilaku yang hilang.
 */
const TAB = [
  { tipe: "semua", label: "Semua galeri" },
  { tipe: "foto", label: "Foto" },
  { tipe: "album", label: "Album" },
  { tipe: "video", label: "Video" },
] as const;

export function GaleriSenja({
  villageName,
  location,
  query,
  tipe,
  kategori,
  heroCoverUrl,
  album,
  kategoriDaftar,
  foto,
  totalFoto,
  video,
}: ThemeGaleriData) {
  return (
    <div className={styles.gal} data-native="senja">
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Galeri</span>
      </nav>

      <header className={styles.galKepala}>
        {heroCoverUrl ? (
          <span className={styles.galBanner}>
            <Image src={heroCoverUrl} alt="" fill unoptimized sizes="100vw" />
            <span className={styles.galBannerTirai} aria-hidden="true" />
            <span className={styles.galBannerTeks}>
              <strong>Galeri {villageName ?? "Desa"}</strong>
              <span>
                {location ? `${location} · ` : ""}
                {formatNumber(totalFoto)} foto dokumentasi
              </span>
            </span>
          </span>
        ) : (
          <div>
            <p className={styles.rubrik}>Dokumentasi</p>
            <h1 className={styles.galJudul}>Galeri {villageName ?? "Desa"}</h1>
            <p className={styles.galSub}>
              {location ? `${location} · ` : ""}
              {formatNumber(totalFoto)} foto dokumentasi
            </p>
          </div>
        )}
      </header>

      <form className={styles.galCari} action="/galeri" method="get" role="search">
        <label className={styles.galCariLabel} htmlFor="senja-cari-galeri">
          Cari galeri
        </label>
        <div className={styles.galCariBaris}>
          <input
            id="senja-cari-galeri"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Cari foto, album, atau video..."
          />
          {tipe !== "semua" ? <input type="hidden" name="tipe" value={tipe} /> : null}
          {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
          <button type="submit">
            Cari <span aria-hidden="true">→</span>
          </button>
          {query ? <Link href={`/galeri?tipe=${tipe === "semua" ? "" : tipe}`}>×</Link> : null}
        </div>
      </form>

      <nav className={styles.galTab} aria-label="Jenis galeri">
        {TAB.map((tab) => (
          <Link
            key={tab.tipe}
            href={tab.tipe === "semua" ? "/galeri" : `/galeri?tipe=${tab.tipe}`}
            aria-current={tipe === tab.tipe ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      <div className={styles.galGrid}>
        <div className={styles.galUtama}>
          {album.length > 0 && tipe !== "foto" && tipe !== "video" ? (
            <section aria-labelledby="senja-galeri-album">
              <h2 id="senja-galeri-album" className={styles.judulBagian}>
                Album kegiatan
              </h2>
              <ul className={styles.galAlbumGrid}>
                {album.map((item) => (
                  <li key={item.id} className={styles.galAlbumKartu}>
                    <Link href={`/galeri/${encodeURIComponent(item.slug)}`}>
                      {item.sampulUrl ? (
                        <span className={styles.galAlbumSampul}>
                          <Image src={item.sampulUrl} alt="" fill unoptimized sizes="360px" />
                        </span>
                      ) : (
                        <span className={styles.galAlbumSampul} aria-hidden="true" />
                      )}
                      <strong>{item.nama}</strong>
                      <span>
                        {item.kategori ? `${item.kategori} · ` : ""}
                        {formatNumber(item.jumlahFoto)} foto
                        {item.tanggal ? ` · ${item.tanggal}` : ""}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {foto.length > 0 && tipe !== "album" && tipe !== "video" ? (
            <section aria-labelledby="senja-galeri-foto">
              <h2 id="senja-galeri-foto" className={styles.judulBagian}>
                Foto
              </h2>
              <ul className={styles.galFotoGrid}>
                {foto.map((item) => (
                  <li key={item.id} className={styles.galFotoKartu}>
                    <Link href={`/galeri/${encodeURIComponent(item.albumSlug)}`}>
                      {item.url ? (
                        <span className={styles.galFotoBingkai}>
                          <Image src={item.url} alt={item.judul} fill unoptimized sizes="300px" />
                        </span>
                      ) : null}
                      <strong>{item.judul}</strong>
                      <span>{item.albumNama}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {video.length > 0 && tipe !== "album" && tipe !== "foto" ? (
            <section aria-labelledby="senja-galeri-video">
              <h2 id="senja-galeri-video" className={styles.judulBagian}>
                Video
              </h2>
              <ul className={styles.galVideoDaftar}>
                {video.map((item) => (
                  <li key={item.id}>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      <strong>{item.judul}</strong>
                      {item.keterangan ? <span>{item.keterangan}</span> : null}
                      <small>
                        {item.provider}
                        {item.tanggal ? ` · ${item.tanggal}` : ""}
                      </small>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {album.length === 0 && foto.length === 0 && video.length === 0 ? (
            <div className={styles.galKosong}>
              <p>Belum ada galeri pada filter ini.</p>
              <Link className={styles.galBannerTautan} href="/galeri">
                Lihat semua galeri
              </Link>
            </div>
          ) : null}
        </div>

        <aside className={styles.galSamping}>
          <section className={styles.galKategori} aria-label="Kategori galeri">
            <strong>Kategori</strong>
            <ul>
              <li>
                <Link href="/galeri" className={!kategori ? styles.galKategoriAktif : undefined}>
                  Semua kategori
                </Link>
              </li>
              {kategoriDaftar.map((row) => (
                <li key={row.nama}>
                  <Link
                    href={`/galeri?kategori=${encodeURIComponent(row.nama)}`}
                    className={kategori === row.nama ? styles.galKategoriAktif : undefined}
                  >
                    {row.nama}
                    <span>{formatNumber(row.jumlah)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
