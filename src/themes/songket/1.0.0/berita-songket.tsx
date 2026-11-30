import Image from "next/image";
import Link from "next/link";

import type { ThemeBeritaData, ThemeBeritaItem } from "../../types";
import styles from "./theme.module.css";

/**
 * Halaman Berita Desa `songket@1.0.0`.
 *
 * Ruang kabar bergaya meja redaksi: kepala halaman zamrud berpola dengan
 * pencarian, berita unggulan dua kolom berbingkai emas, daftar berita
 * berkartu bernomor, paginasi pil, serta bilah samping berisi kategori
 * berhitung, berita populer, dan agenda mendatang. Seluruh isi berasal dari
 * `ThemeBeritaData` yang disiapkan route — paket tidak menambah berita contoh
 * dan tetap mempertahankan filter, pencarian, dan paginasi.
 */
export function BeritaSongket({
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
  const tersaring = Boolean(query || kategori);

  return (
    <div className={styles.beritaHalaman} data-native="songket">
      <header className={styles.newsHero}>
        <span className={styles.profilPola} aria-hidden="true" />
        <div className={styles.newsHeroIsi}>
          <nav className={styles.crumb} aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Berita Desa</span>
          </nav>
          <p className={styles.rubrik}>Kabar resmi desa</p>
          <h1 className={styles.newsJudul}>
            Berita <em>{villageName ?? "Desa"}</em>
          </h1>
          <p className={styles.newsSub}>
            Informasi terbaru kegiatan, program, dan pembangunan
            {location ? ` di ${location}` : ""}.
          </p>
          <p className={styles.newsChip}>
            <b>{total}</b> berita
            {tersaring ? " pada filter aktif" : " terpublikasi"}
          </p>

          <form className={styles.newsCari} action="/berita" method="get" role="search">
            {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
            <label className={styles.newsCariLabel} htmlFor="songket-cari-berita">
              Cari berita
            </label>
            <div className={styles.newsCariBaris}>
              <input
                id="songket-cari-berita"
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
        </div>
      </header>

      <div className={styles.newsLayout}>
        <div className={styles.newsUtamaKolom}>
          {unggulan ? (
            <article className={styles.newsUnggulan}>
              <Link
                className={styles.newsUnggulanFoto}
                href={`/berita/${encodeURIComponent(unggulan.slug)}`}
                aria-label={unggulan.judul}
              >
                {unggulan.gambarUrl ? (
                  <Image
                    src={unggulan.gambarUrl}
                    alt=""
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 46vw"
                  />
                ) : (
                  <span aria-hidden="true">Berita desa</span>
                )}
              </Link>
              <div className={styles.newsUnggulanIsi}>
                <span className={styles.newsKategori}>{unggulan.kategori ?? "Informasi"}</span>
                <h2>
                  <Link href={`/berita/${encodeURIComponent(unggulan.slug)}`}>
                    {unggulan.judul}
                  </Link>
                </h2>
                <p className={styles.newsMeta}>
                  <time>{unggulan.tanggal}</time>
                  <span aria-hidden="true">·</span>
                  <span>{angka(unggulan.dibaca)} kali dibaca</span>
                </p>
                {unggulan.ringkasan ? (
                  <p className={styles.newsRingkas}>{unggulan.ringkasan}</p>
                ) : null}
                <Link
                  className={styles.newsTombol}
                  href={`/berita/${encodeURIComponent(unggulan.slug)}`}
                >
                  Baca selengkapnya <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ) : null}

          <section aria-labelledby="songket-daftar-berita">
            <header className={styles.bagianKepala}>
              <div>
                <p className={styles.rubrik}>{tersaring ? "Hasil pencarian" : "Arsip berita"}</p>
                <h2 id="songket-daftar-berita" className={styles.judulBagian}>
                  {tersaring ? "Berita yang cocok" : "Semua berita desa"}
                </h2>
              </div>
              <span className={styles.catatanBagian}>
                {query ? `Kata kunci “${query}”` : null}
                {query && kategori ? " · " : null}
                {kategori ? `Kategori ${namaKategori(kategoriDaftar, kategori) ?? kategori}` : null}
              </span>
            </header>

            {daftar.length ? (
              <div className={styles.newsDaftar}>
                {daftar.map((item, index) => (
                  <KartuBerita key={item.id} item={item} nomor={index + 1} />
                ))}
              </div>
            ) : (
              <div className={styles.newsKosong}>
                <strong>
                  {tersaring ? "Berita tidak ditemukan" : "Belum ada berita yang diterbitkan"}
                </strong>
                <p>
                  {tersaring
                    ? "Coba kata kunci atau kategori lain, atau kembali ke seluruh arsip."
                    : "Berita desa akan tampil di sini setelah diterbitkan pemerintah desa."}
                </p>
                {tersaring ? (
                  <Link className={styles.newsTombol} href="/berita">
                    Lihat semua berita
                  </Link>
                ) : null}
              </div>
            )}

            {jumlahHalaman > 1 ? (
              <nav className={styles.newsPaginasi} aria-label="Paginasi berita">
                <Link
                  href={urlBerita(1, query, kategori)}
                  aria-label="Halaman pertama"
                  className={halaman === 1 ? styles.newsHalamanMati : undefined}
                >
                  «
                </Link>
                <Link
                  href={urlBerita(Math.max(1, halaman - 1), query, kategori)}
                  aria-label="Halaman sebelumnya"
                  className={halaman === 1 ? styles.newsHalamanMati : undefined}
                >
                  ‹
                </Link>
                {Array.from(
                  { length: Math.min(5, jumlahHalaman) },
                  (_, i) => Math.max(1, Math.min(jumlahHalaman - 4, halaman - 2)) + i,
                ).map((nomor) => (
                  <Link
                    key={nomor}
                    href={urlBerita(nomor, query, kategori)}
                    aria-current={nomor === halaman ? "page" : undefined}
                    className={nomor === halaman ? styles.newsHalamanAktif : undefined}
                  >
                    {nomor}
                  </Link>
                ))}
                <Link
                  href={urlBerita(Math.min(jumlahHalaman, halaman + 1), query, kategori)}
                  aria-label="Halaman berikutnya"
                  className={halaman === jumlahHalaman ? styles.newsHalamanMati : undefined}
                >
                  ›
                </Link>
                <Link
                  href={urlBerita(jumlahHalaman, query, kategori)}
                  aria-label="Halaman terakhir"
                  className={halaman === jumlahHalaman ? styles.newsHalamanMati : undefined}
                >
                  »
                </Link>
              </nav>
            ) : null}
          </section>
        </div>

        <aside className={styles.newsSisi}>
          <section className={styles.newsPanel} aria-labelledby="songket-kategori-berita">
            <header className={styles.newsPanelKepala}>
              <p className={styles.rubrik}>Rubrik</p>
              <h2 id="songket-kategori-berita">Kategori berita</h2>
            </header>
            <ul className={styles.newsKategoriDaftar}>
              <li>
                <Link
                  href={urlKategori("", query)}
                  className={!kategori ? styles.newsKategoriAktif : undefined}
                >
                  <span>Semua berita</span>
                  <b>{angka(total)}</b>
                </Link>
              </li>
              {kategoriDaftar.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={urlKategori(item.slug, query)}
                    className={kategori === item.slug ? styles.newsKategoriAktif : undefined}
                  >
                    <span>{item.nama}</span>
                    <b>{angka(item.jumlah)}</b>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {populer.length ? (
            <section className={styles.newsPanel} aria-labelledby="songket-populer-berita">
              <header className={styles.newsPanelKepala}>
                <p className={styles.rubrik}>Paling dibaca</p>
                <h2 id="songket-populer-berita">Berita populer</h2>
              </header>
              <ol className={styles.newsPopuler}>
                {populer.map((item, index) => (
                  <li key={item.id}>
                    <Link href={`/berita/${encodeURIComponent(item.slug)}`}>
                      <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                      <span>
                        <strong>{item.judul}</strong>
                        <small>
                          {item.tanggal} · {angka(item.dibaca)} dibaca
                        </small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className={styles.newsPanel} aria-labelledby="songket-agenda-berita">
            <header className={styles.newsPanelKepala}>
              <p className={styles.rubrik}>Jadwal</p>
              <h2 id="songket-agenda-berita">Agenda mendatang</h2>
            </header>
            {agenda.length ? (
              <ul className={styles.newsAgenda}>
                {agenda.map((item) => (
                  <li key={item.id}>
                    <span className={styles.newsAgendaTanggal}>{item.tanggal}</span>
                    <strong>{item.judul}</strong>
                    {item.keterangan ? <small>{item.keterangan}</small> : null}
                    <small>
                      {item.jam ? `${item.jam} WIB` : "Waktu belum ditentukan"}
                      {item.lokasi ? ` · ${item.lokasi}` : ""}
                    </small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.newsKosongKecil}>Belum ada agenda mendatang.</p>
            )}
            <Link className={styles.newsSemua} href="/agenda">
              Lihat semua agenda <span aria-hidden="true">→</span>
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}

function KartuBerita({ item, nomor }: { item: ThemeBeritaItem; nomor: number }) {
  return (
    <article className={styles.newsKartu}>
      <Link className={styles.newsKartuFoto} href={`/berita/${encodeURIComponent(item.slug)}`}>
        {item.gambarUrl ? (
          <Image
            src={item.gambarUrl}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 700px) 96px, 148px"
          />
        ) : (
          <span aria-hidden="true">Info</span>
        )}
      </Link>
      <div className={styles.newsKartuIsi}>
        <span className={styles.newsKartuNomor} aria-hidden="true">
          {String(nomor).padStart(2, "0")}
        </span>
        <span className={styles.newsKartuTag}>{item.kategori ?? "Informasi"}</span>
        <h3>
          <Link href={`/berita/${encodeURIComponent(item.slug)}`}>{item.judul}</Link>
        </h3>
        <p className={styles.newsKartuMeta}>
          <time>{item.tanggal}</time>
          <span aria-hidden="true">·</span>
          <span>{angka(item.dibaca)} dibaca</span>
        </p>
        {item.ringkasan ? <p className={styles.newsKartuTeks}>{item.ringkasan}</p> : null}
      </div>
    </article>
  );
}

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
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

function namaKategori(daftar: { nama: string; slug: string }[], slug: string): string | null {
  return daftar.find((item) => item.slug === slug)?.nama ?? null;
}
