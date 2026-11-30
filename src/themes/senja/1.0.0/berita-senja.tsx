import Image from "next/image";
import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeBeritaData } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Berita Desa native `senja@1.0.0`.
 *
 * Editorial hangat bernuansa senja: berita unggulan besar, indeks berita
 * berkartu, pencarian dan filter kategori, paginasi, berita populer, serta
 * agenda kegiatan. Seluruh nilai berasal dari `ThemeBeritaData` yang
 * disiapkan route; pencarian, filter, dan paginasi memakai parameter URL
 * yang sama dengan route bersama sehingga tidak ada perilaku yang hilang.
 */
export function BeritaSenja({
  villageName,
  location,
  query,
  kategori,
  total,
  halaman,
  jumlahHalaman,
  unggulan,
  daftar,
  kategoriDaftar,
  populer,
  agenda,
}: ThemeBeritaData) {
  const namaKategoriAktif = kategoriDaftar.find((item) => item.slug === kategori)?.nama ?? null;

  return (
    <div className={styles.news} data-native="senja">
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Berita Desa</span>
      </nav>

      <header className={styles.newsKepala}>
        <div>
          <p className={styles.rubrik}>Kabar desa</p>
          <h1 className={styles.newsJudul}>Berita {villageName ?? "Desa"}</h1>
          <p className={styles.newsSub}>
            {location ? `${location} · ` : ""}
            {total > 0
              ? `${formatNumber(total)} berita${namaKategoriAktif ? ` dalam kategori ${namaKategoriAktif}` : ""}${query ? ` untuk “${query}”` : ""}`
              : "Belum ada berita pada filter ini."}
          </p>
        </div>
        <form className={styles.newsCari} action="/berita" method="get" role="search">
          {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
          <label className={styles.newsCariLabel} htmlFor="senja-cari-berita">
            Cari berita
          </label>
          <div className={styles.newsCariBaris}>
            <input
              id="senja-cari-berita"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Masukkan kata kunci berita..."
            />
            <button type="submit">
              Cari <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </header>

      {unggulan ? (
        <article className={styles.newsUnggulan}>
          {unggulan.gambarUrl ? (
            <Link
              className={styles.newsUnggulanFoto}
              href={`/berita/${encodeURIComponent(unggulan.slug)}`}
              aria-label={unggulan.judul}
            >
              <Image src={unggulan.gambarUrl} alt="" fill unoptimized sizes="720px" />
            </Link>
          ) : null}
          <div className={styles.newsUnggulanIsi}>
            <p className={styles.rubrik}>Berita utama</p>
            <time dateTime={unggulan.tanggal}>{unggulan.tanggal}</time>
            <h2>
              <Link href={`/berita/${encodeURIComponent(unggulan.slug)}`}>{unggulan.judul}</Link>
            </h2>
            {unggulan.ringkasan ? <p>{unggulan.ringkasan}</p> : null}
            <p className={styles.newsMeta}>
              {unggulan.kategori ? <span>{unggulan.kategori}</span> : null}
              <span>{formatNumber(unggulan.dibaca)} kali dibaca</span>
            </p>
            <Link
              className={styles.newsTombol}
              href={`/berita/${encodeURIComponent(unggulan.slug)}`}
            >
              Baca selengkapnya <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ) : null}

      <div className={styles.newsGrid}>
        <div className={styles.newsUtama}>
          {daftar.length > 0 ? (
            <ul className={styles.newsDaftar}>
              {daftar.map((item) => (
                <li key={item.id} className={styles.newsKartu}>
                  {item.gambarUrl ? (
                    <Link
                      className={styles.newsKartuFoto}
                      href={`/berita/${encodeURIComponent(item.slug)}`}
                      aria-label={item.judul}
                    >
                      <Image src={item.gambarUrl} alt="" fill unoptimized sizes="320px" />
                    </Link>
                  ) : null}
                  <div className={styles.newsKartuIsi}>
                    <time dateTime={item.tanggal}>{item.tanggal}</time>
                    <h3>
                      <Link href={`/berita/${encodeURIComponent(item.slug)}`}>{item.judul}</Link>
                    </h3>
                    {item.ringkasan ? <p>{item.ringkasan}</p> : null}
                    <p className={styles.newsMeta}>
                      {item.kategori ? <span>{item.kategori}</span> : null}
                      <span>{formatNumber(item.dibaca)} kali dibaca</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.newsKosong}>
              <p>Tidak ada berita yang cocok dengan pencarian ini.</p>
              <Link className={styles.newsTombol} href="/berita">
                Lihat semua berita
              </Link>
            </div>
          )}

          {jumlahHalaman > 1 ? (
            <nav className={styles.newsPaginasi} aria-label="Paginasi berita">
              <Link
                href={urlBerita(1, query, kategori)}
                aria-disabled={halaman <= 1}
                aria-label="Halaman pertama"
              >
                «
              </Link>
              <Link
                href={urlBerita(Math.max(1, halaman - 1), query, kategori)}
                aria-disabled={halaman <= 1}
                aria-label="Halaman sebelumnya"
              >
                ‹
              </Link>
              {Array.from({ length: jumlahHalaman }, (_, index) => index + 1).map((nomor) => (
                <Link
                  key={nomor}
                  href={urlBerita(nomor, query, kategori)}
                  aria-current={nomor === halaman ? "page" : undefined}
                >
                  {nomor}
                </Link>
              ))}
              <Link
                href={urlBerita(Math.min(jumlahHalaman, halaman + 1), query, kategori)}
                aria-disabled={halaman >= jumlahHalaman}
                aria-label="Halaman berikutnya"
              >
                ›
              </Link>
              <Link
                href={urlBerita(jumlahHalaman, query, kategori)}
                aria-disabled={halaman >= jumlahHalaman}
                aria-label="Halaman terakhir"
              >
                »
              </Link>
            </nav>
          ) : null}
        </div>

        <aside className={styles.newsSamping}>
          <section className={styles.newsKategori} aria-label="Kategori berita">
            <strong>Kategori</strong>
            <ul>
              <li>
                <Link href={urlKategori("", query)} aria-current={!kategori ? "true" : undefined}>
                  Semua kategori
                </Link>
              </li>
              {kategoriDaftar.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={urlKategori(item.slug, query)}
                    aria-current={item.slug === kategori ? "true" : undefined}
                  >
                    {item.nama}
                    <span>{formatNumber(item.jumlah)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {populer.length > 0 ? (
            <section className={styles.newsPopuler} aria-label="Berita populer">
              <strong>Terpopuler</strong>
              <ol>
                {populer.map((item) => (
                  <li key={item.id}>
                    <Link href={`/berita/${encodeURIComponent(item.slug)}`}>{item.judul}</Link>
                    <span>{formatNumber(item.dibaca)} kali dibaca</span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {agenda.length > 0 ? (
            <section className={styles.newsAgenda} aria-label="Agenda kegiatan">
              <strong>Agenda terdekat</strong>
              <ul>
                {agenda.map((item) => (
                  <li key={item.id}>
                    <time dateTime={item.tanggal}>{item.tanggal}</time>
                    <span>{item.judul}</span>
                    {item.keterangan ? <small>{item.keterangan}</small> : null}
                  </li>
                ))}
              </ul>
              <Link className={styles.newsSemua} href="/agenda">
                Semua agenda <span aria-hidden="true">→</span>
              </Link>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function urlBerita(halaman: number, q: string, kategori: string): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (kategori) params.set("kategori", kategori);
  if (halaman > 1) params.set("page", String(halaman));
  const kueri = params.toString();
  return kueri ? `/berita?${kueri}` : "/berita";
}

function urlKategori(slug: string, q: string): string {
  return urlBerita(1, q, slug);
}
