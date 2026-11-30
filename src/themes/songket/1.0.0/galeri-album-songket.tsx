import Image from "next/image";
import Link from "next/link";

import type { ThemeAlbumDetailData } from "../../types";
import styles from "./theme.module.css";

/**
 * Detail album galeri `songket@1.0.0`.
 *
 * Lembar album: kepala halaman memakai sampul album sebagai latar berlapis
 * emas (atau pola songket bila tanpa sampul), dilengkapi keterangan album
 * serta chip kategori, tanggal, dan jumlah foto. Isi album tampil sebagai
 * kisi foto berbingkai gelap dengan keterangan, tetap menyediakan keadaan
 * kosong dan tautan kembali ke indeks galeri.
 */
export function AlbumGaleriSongket({ villageName, location, album, foto }: ThemeAlbumDetailData) {
  return (
    <div className={styles.albHalaman} data-native="songket">
      <header className={styles.albHero}>
        {album.sampulUrl ? (
          <span className={styles.albHeroMedia} aria-hidden="true">
            <Image src={album.sampulUrl} alt="" fill priority unoptimized sizes="100vw" />
          </span>
        ) : (
          <span className={styles.profilPola} aria-hidden="true" />
        )}
        <div className={styles.albHeroIsi}>
          <nav className={styles.crumb} aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/galeri">Galeri</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{album.nama}</span>
          </nav>
          <p className={styles.rubrik}>Album dokumentasi</p>
          <h1 className={styles.newsJudul}>{album.nama}</h1>
          <p className={styles.newsSub}>
            {album.keterangan || `Dokumentasi kegiatan di ${villageName ?? "desa"}.`}
          </p>
          <p className={styles.albChips}>
            <span className={styles.newsChip}>
              <b>{foto.length}</b> foto
            </span>
            {album.kategori ? <span className={styles.newsChip}>{album.kategori}</span> : null}
            {album.tanggal ? <span className={styles.newsChip}>{album.tanggal}</span> : null}
            {location ? <span className={styles.newsChip}>{location}</span> : null}
          </p>
        </div>
      </header>

      <section className={styles.albIsi} aria-labelledby="songket-isi-album">
        <header className={styles.albKepala}>
          <div>
            <p className={styles.rubrik}>Foto kegiatan</p>
            <h2 id="songket-isi-album">{foto.length} foto</h2>
          </div>
          <Link className={styles.albKembali} href="/galeri">
            <span aria-hidden="true">←</span> Semua album
          </Link>
        </header>

        {foto.length ? (
          <div className={styles.albGrid}>
            {foto.map((item) => {
              const caption = item.judul || item.keterangan;
              return (
                <figure className={styles.albFoto} key={item.id}>
                  <span className={styles.albFotoMedia}>
                    {item.url ? (
                      <Image
                        src={item.url}
                        alt={item.judul || album.nama}
                        fill
                        unoptimized
                        sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
                      />
                    ) : (
                      <i aria-hidden="true">▧</i>
                    )}
                  </span>
                  {caption ? <figcaption>{caption}</figcaption> : null}
                </figure>
              );
            })}
          </div>
        ) : (
          <p className={styles.albKosong}>
            Belum ada foto di album ini. Foto akan muncul setelah ditambahkan dan dipublikasikan.
          </p>
        )}

        <div className={styles.albCta}>
          <div>
            <strong>Album lain di galeri desa</strong>
            <small>
              Telusuri dokumentasi kegiatan, pembangunan, dan potensi {villageName ?? "desa"}.
            </small>
          </div>
          <Link className={styles.galBannerTautan} href="/galeri">
            Buka indeks galeri <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
