import Image from "next/image";
import Link from "next/link";

import type { ThemeAlbumDetailData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman detail album galeri native `senja@1.0.0`.
 *
 * Sampul album besar dengan gradasi senja, keterangan album, grid foto,
 * keadaan kosong, dan tautan kembali ke indeks galeri.
 */
export function AlbumGaleriSenja({ villageName, location, album, foto }: ThemeAlbumDetailData) {
  return (
    <div className={styles.alb} data-native="senja">
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <Link href="/galeri">Galeri</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{album.nama}</span>
      </nav>

      <header className={styles.albKepala}>
        {album.sampulUrl ? (
          <span className={styles.albSampul}>
            <Image src={album.sampulUrl} alt="" fill unoptimized sizes="100vw" />
            <span className={styles.albTirai} aria-hidden="true" />
          </span>
        ) : null}
        <div className={styles.albJudulWrap}>
          <p className={styles.rubrik}>Album galeri</p>
          <h1 className={styles.albJudul}>{album.nama}</h1>
          <p className={styles.albSub}>
            {location ? `${location} · ` : ""}
            {album.kategori ? `${album.kategori} · ` : ""}
            {foto.length} foto
            {album.tanggal ? ` · ${album.tanggal}` : ""}
          </p>
          {album.keterangan ? <p className={styles.albKeterangan}>{album.keterangan}</p> : null}
        </div>
      </header>

      <Link className={styles.albKembali} href="/galeri">
        ← Kembali ke galeri
      </Link>

      {foto.length > 0 ? (
        <ul className={styles.albFotoGrid}>
          {foto.map((item) => (
            <li key={item.id} className={styles.albFotoKartu}>
              {item.url ? (
                <span className={styles.albFotoBingkai}>
                  <Image
                    src={item.url}
                    alt={item.judul ?? album.nama}
                    fill
                    unoptimized
                    sizes="320px"
                  />
                </span>
              ) : null}
              {item.judul ? <strong>{item.judul}</strong> : null}
              {item.keterangan ? <span>{item.keterangan}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.galKosong}>
          <p>Album ini belum berisi foto.</p>
          <Link className={styles.galBannerTautan} href="/galeri">
            Lihat semua galeri
          </Link>
        </div>
      )}

      <p className={styles.albPenutup}>
        Album {album.nama} · {villageName ?? "Pemerintah Desa"}
      </p>
    </div>
  );
}
