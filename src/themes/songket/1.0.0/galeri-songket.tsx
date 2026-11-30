import Image from "next/image";
import Link from "next/link";

import type { ThemeGaleriData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Galeri Desa `songket@1.0.0`.
 *
 * Ruang pamer bernuansa malam: kepala halaman zamrud dengan sampul album
 * berbingkai emas, tab Semua/Foto/Album/Video, galeri album (sampul, jumlah
 * foto, tanggal), kisi foto berjudul, tayangan video tertanam, dan bilah
 * samping berisi pencarian, kategori berhitung, serta daftar video. Seluruh
 * isi berasal dari `ThemeGaleriData`; filter `tipe`, pencarian, dan kategori
 * tetap berupa tautan nyata sehingga fitur halaman tidak hilang.
 */
const TAB = [
  { tipe: "semua", label: "Semua galeri" },
  { tipe: "foto", label: "Foto" },
  { tipe: "album", label: "Album" },
  { tipe: "video", label: "Video" },
] as const;

export function GaleriSongket({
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
    <div className={styles.galHalaman} data-native="songket">
      <header className={styles.galHero}>
        <span className={styles.profilPola} aria-hidden="true" />
        <div className={styles.galHeroIsi}>
          <nav className={styles.crumb} aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Galeri Desa</span>
          </nav>
          <p className={styles.rubrik}>Dokumentasi desa</p>
          <h1 className={styles.newsJudul}>
            Galeri <em>{villageName ?? "Desa"}</em>
          </h1>
          <p className={styles.newsSub}>
            Dokumentasi kegiatan, pembangunan, dan potensi
            {location ? ` ${location}` : ""}.
          </p>

          <div className={styles.galHeroBawah}>
            <p className={styles.galChips}>
              <span className={styles.newsChip}>
                <b>{totalFoto}</b> foto
              </span>
              <span className={styles.newsChip}>
                <b>{album.length}</b> album
              </span>
              <span className={styles.newsChip}>
                <b>{video.length}</b> video
              </span>
            </p>
            {heroCoverUrl ? (
              <figure className={styles.galHeroCover}>
                <Image
                  src={heroCoverUrl}
                  alt=""
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 620px) 100vw, 280px"
                />
              </figure>
            ) : (
              <span className={styles.galCoverKosong} aria-hidden="true">
                ▧
              </span>
            )}
          </div>
        </div>
      </header>

      <nav className={styles.galTabs} aria-label="Jenis galeri">
        {TAB.map((tab) => (
          <Link
            key={tab.tipe}
            href={tab.tipe === "semua" ? "/galeri" : `/galeri?tipe=${tab.tipe}`}
            aria-current={tipe === tab.tipe ? "page" : undefined}
            className={tipe === tab.tipe ? styles.galTabAktif : undefined}
          >
            {tab.label}
          </Link>
        ))}
        {kategori ? (
          <span className={styles.galFilterAktif}>
            Kategori: {kategori}{" "}
            <Link href={`/galeri?tipe=${tipe === "semua" ? "" : tipe}`}>×</Link>
          </span>
        ) : null}
      </nav>

      <div className={styles.galLayout}>
        <div className={styles.galMain}>
          {tipe === "video" ? (
            <section className={styles.galBagian} aria-labelledby="songket-video">
              <header className={styles.galBagianKepala}>
                <div>
                  <p className={styles.rubrik}>Tayangan</p>
                  <h2 id="songket-video">Video kegiatan</h2>
                </div>
                <span className={styles.galCount}>{video.length} video</span>
              </header>
              {video.length ? (
                <div className={styles.galVideoGrid}>
                  {video.map((item) => (
                    <article className={styles.galVideo} key={item.id}>
                      <span className={styles.galVideoFrame}>
                        <iframe
                          src={item.url}
                          title={item.judul}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </span>
                      <h3>{item.judul}</h3>
                      <p>{item.keterangan ?? "Video kegiatan desa."}</p>
                      <small>{item.tanggal ?? item.provider.toUpperCase()}</small>
                    </article>
                  ))}
                </div>
              ) : (
                <p className={styles.galKosong}>
                  Video belum tersedia. Video akan ditampilkan setelah ditambahkan dan
                  dipublikasikan melalui Admin Desa.
                </p>
              )}
            </section>
          ) : null}

          {tipe !== "foto" && tipe !== "video" ? (
            <section className={styles.galBagian} aria-labelledby="songket-album">
              <header className={styles.galBagianKepala}>
                <div>
                  <p className={styles.rubrik}>Album</p>
                  <h2 id="songket-album">Album kegiatan desa</h2>
                </div>
                <span className={styles.galCount}>{album.length} album</span>
              </header>
              {album.length ? (
                <div className={styles.galAlbumGrid}>
                  {album.slice(0, 8).map((item) => (
                    <Link
                      className={styles.galAlbum}
                      href={`/galeri/${encodeURIComponent(item.slug)}`}
                      key={item.id}
                    >
                      <span className={styles.galAlbumCover}>
                        {item.sampulUrl ? (
                          <Image
                            src={item.sampulUrl}
                            alt={item.nama}
                            fill
                            unoptimized
                            sizes="(max-width: 620px) 45vw, 220px"
                          />
                        ) : (
                          <i aria-hidden="true">▧</i>
                        )}
                        <b>{item.jumlahFoto} foto</b>
                      </span>
                      <strong>{item.nama}</strong>
                      <small>{item.tanggal ?? "Tanggal belum diatur"}</small>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className={styles.galKosong}>
                  {query
                    ? "Album tidak ditemukan. Coba kata kunci lain."
                    : "Album akan ditampilkan setelah dibuat dan dipublikasikan oleh pengelola desa."}
                </p>
              )}
            </section>
          ) : null}

          {tipe !== "album" && tipe !== "video" ? (
            <section className={styles.galBagian} aria-labelledby="songket-foto">
              <header className={styles.galBagianKepala}>
                <div>
                  <p className={styles.rubrik}>Foto</p>
                  <h2 id="songket-foto">Foto terbaru</h2>
                </div>
                <span className={styles.galCount}>{totalFoto} foto</span>
              </header>
              {foto.length ? (
                <div className={styles.galFotoGrid}>
                  {foto.map((item) => (
                    <Link
                      className={styles.galFoto}
                      href={`/galeri/${encodeURIComponent(item.albumSlug)}`}
                      key={item.id}
                    >
                      {item.url ? (
                        <Image
                          src={item.url}
                          alt={item.judul}
                          fill
                          unoptimized
                          sizes="(max-width: 620px) 45vw, 240px"
                        />
                      ) : (
                        <span aria-hidden="true">▧</span>
                      )}
                      <b>{item.judul}</b>
                      <small>{item.albumNama}</small>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className={styles.galKosong}>
                  Foto kegiatan akan tampil di sini setelah diunggah dan diaktifkan pada album.
                </p>
              )}
            </section>
          ) : null}

          <section className={styles.galBanner}>
            <span className={styles.galBannerIkon} aria-hidden="true">
              ▧
            </span>
            <div>
              <h2>Jelajahi dokumentasi pembangunan dan kegiatan desa</h2>
              <p>
                Lihat dokumentasi foto kegiatan masyarakat, program pembangunan, serta potensi{" "}
                {villageName ?? "desa"}.
              </p>
            </div>
            <Link className={styles.galBannerTautan} href="/galeri">
              Lihat semua album <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>

        <aside className={styles.galSisi}>
          <section className={styles.galPanel} aria-labelledby="songket-cari-galeri">
            <header className={styles.galPanelKepala}>
              <p className={styles.rubrik}>Telusuri</p>
              <h2 id="songket-cari-galeri">Cari di galeri</h2>
            </header>
            <form className={styles.galCari} action="/galeri" method="get" role="search">
              {tipe !== "semua" ? <input type="hidden" name="tipe" value={tipe} /> : null}
              {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Masukkan kata kunci..."
                aria-label="Cari galeri"
              />
              <button type="submit">Cari</button>
            </form>
          </section>

          <section className={styles.galPanel} aria-labelledby="songket-kategori-galeri">
            <header className={styles.galPanelKepala}>
              <p className={styles.rubrik}>Kategori</p>
              <h2 id="songket-kategori-galeri">Kategori galeri</h2>
            </header>
            <ul className={styles.galKategori}>
              <li>
                <Link href="/galeri" className={!kategori ? styles.galKategoriAktif : undefined}>
                  <span>Semua galeri</span>
                  <b>{album.length}</b>
                </Link>
              </li>
              {kategoriDaftar.map((row) => (
                <li key={row.nama}>
                  <Link
                    href={`/galeri?kategori=${encodeURIComponent(row.nama)}`}
                    className={kategori === row.nama ? styles.galKategoriAktif : undefined}
                  >
                    <span>{row.nama}</span>
                    <b>{row.jumlah}</b>
                  </Link>
                </li>
              ))}
            </ul>
            <p className={styles.galPanelCatatan}>Kategori dikelola oleh Admin Desa.</p>
          </section>

          <section className={styles.galPanel} aria-labelledby="songket-video-sisi">
            <header className={styles.galPanelKepala}>
              <p className={styles.rubrik}>Tayangan</p>
              <h2 id="songket-video-sisi">Video kegiatan</h2>
            </header>
            {video.length ? (
              <ul className={styles.galVideoSisi}>
                {video.slice(0, 3).map((item) => (
                  <li key={item.id}>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      <i aria-hidden="true">▷</i>
                      <span>
                        <strong>{item.judul}</strong>
                        <small>{item.provider.toUpperCase()}</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.galKosong}>
                Belum ada video. Video akan muncul setelah diterbitkan oleh Admin Desa.
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
