import Image from "next/image";
import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeBeritaData } from "../../types";

/**
 * Halaman Berita Desa native `senja@1.0.0`.
 *
 * Editorial hangat bernuansa senja: berita unggulan besar, indeks berita
 * berkartu, pencarian dan filter kategori, paginasi, berita populer, serta
 * agenda kegiatan. Seluruh nilai berasal dari `ThemeBeritaData` yang
 * disiapkan route; pencarian, filter, dan paginasi memakai parameter URL
 * yang sama dengan route bersama sehingga tidak ada perilaku yang hilang.
 */
const CRUMB = "m-0 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-(--sj-redup)";
const CRUMB_TAUTAN = "text-(--sj-oranye) no-underline hover:underline";
const RUBRIK = "m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-(--sj-oranye)";
const META =
  "m-0 flex flex-wrap gap-x-[14px] gap-y-1.5 text-[13px] text-(--sj-redup) [&>span+span]:before:content-['·_']";
// Di dalam kartu berita, aturan turunan lama membuat meta 14px/leading 1.6.
const META_KARTU =
  "m-0 flex flex-wrap gap-x-[14px] gap-y-1.5 text-[14px] leading-[1.6] text-(--sj-redup) [&>span+span]:before:content-['·_']";
const CARI_INPUT =
  "min-w-60 rounded-full border border-(--sj-garis) bg-(--sj-permukaan) px-[14px] py-[11px] text-[14px] text-(--sj-teks) focus:border-(--sj-amber) focus:outline-2 focus:outline-[rgba(245,158,11,0.4)]";
const CARI_TOMBOL =
  "cursor-pointer rounded-full border-0 bg-(--sj-tombol) px-5 py-[11px] font-bold text-[#fff7ed]";
const TOMBOL =
  "inline-flex items-center gap-2 rounded-full bg-(--sj-tombol) px-5 py-[11px] font-bold text-[#fff7ed] no-underline hover:bg-(--sj-panel-pekat)";
const PAGINASI_TAUTAN =
  "grid min-w-[38px] h-[38px] place-items-center rounded-[10px] border border-(--sj-garis) bg-(--sj-permukaan) px-2.5 font-semibold text-(--sj-teks) no-underline aria-current-page:border-(--sj-tombol) aria-current-page:bg-(--sj-tombol) aria-current-page:text-[#fff7ed] aria-disabled:pointer-events-none aria-disabled:opacity-40";
const KARTU_SAMPING =
  "rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] shadow-(--sj-bayang)";
const JUDUL_SAMPING = "mb-3 block font-(--sj-kepala) text-[18px]";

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
    <div className="flex flex-col gap-5" data-native="senja">
      <nav className={CRUMB} aria-label="Breadcrumb">
        <Link href="/" className={CRUMB_TAUTAN}>
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Berita Desa</span>
      </nav>

      <header className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className={RUBRIK}>Kabar desa</p>
          <h1 className="m-0 font-(--sj-kepala) text-[34px] text-balance">
            Berita {villageName ?? "Desa"}
          </h1>
          <p className="mt-2 leading-[1.6] text-(--sj-redup)">
            {location ? `${location} · ` : ""}
            {total > 0
              ? `${formatNumber(total)} berita${namaKategoriAktif ? ` dalam kategori ${namaKategoriAktif}` : ""}${query ? ` untuk “${query}”` : ""}`
              : "Belum ada berita pada filter ini."}
          </p>
        </div>
        <form className="flex flex-col gap-1.5" action="/berita" method="get" role="search">
          {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
          <label className="text-[13px] font-semibold" htmlFor="senja-cari-berita">
            Cari berita
          </label>
          <div className="flex gap-2">
            <input
              id="senja-cari-berita"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Masukkan kata kunci berita..."
              className={CARI_INPUT}
            />
            <button type="submit" className={CARI_TOMBOL}>
              Cari <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </header>

      {unggulan ? (
        <article className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] overflow-hidden rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) shadow-(--sj-bayang) max-[900px]:grid-cols-1">
          {unggulan.gambarUrl ? (
            <Link
              className="relative block min-h-[280px] overflow-hidden"
              href={`/berita/${encodeURIComponent(unggulan.slug)}`}
              aria-label={unggulan.judul}
            >
              <Image
                src={unggulan.gambarUrl}
                alt=""
                fill
                unoptimized
                sizes="720px"
                className="object-cover"
              />
            </Link>
          ) : null}
          <div className="flex flex-col items-start gap-2.5 p-7">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em] leading-[1.65] text-(--sj-redup)">
              Berita utama
            </p>
            <time
              dateTime={unggulan.tanggal}
              className="text-[13px] font-semibold text-(--sj-oranye)"
            >
              {unggulan.tanggal}
            </time>
            <h2 className="m-0 font-(--sj-kepala) text-[26px] leading-[1.3] text-balance">
              <Link
                href={`/berita/${encodeURIComponent(unggulan.slug)}`}
                className="text-(--sj-teks) no-underline hover:text-(--sj-oranye)"
              >
                {unggulan.judul}
              </Link>
            </h2>
            {unggulan.ringkasan ? (
              <p className="m-0 leading-[1.65] text-(--sj-redup)">{unggulan.ringkasan}</p>
            ) : null}
            <p className={META}>
              {unggulan.kategori ? <span>{unggulan.kategori}</span> : null}
              <span>{formatNumber(unggulan.dibaca)} kali dibaca</span>
            </p>
            <Link className={TOMBOL} href={`/berita/${encodeURIComponent(unggulan.slug)}`}>
              Baca selengkapnya <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ) : null}

      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)] items-start gap-7 max-[900px]:grid-cols-1">
        <div className="flex flex-col gap-6">
          {daftar.length > 0 ? (
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {daftar.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-[200px_minmax(0,1fr)] overflow-hidden rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) shadow-(--sj-bayang) max-[900px]:grid-cols-[160px_minmax(0,1fr)] max-[620px]:grid-cols-1"
                >
                  {item.gambarUrl ? (
                    <Link
                      className="relative block min-h-[150px] overflow-hidden max-[620px]:min-h-[180px]"
                      href={`/berita/${encodeURIComponent(item.slug)}`}
                      aria-label={item.judul}
                    >
                      <Image
                        src={item.gambarUrl}
                        alt=""
                        fill
                        unoptimized
                        sizes="320px"
                        className="object-cover"
                      />
                    </Link>
                  ) : null}
                  <div className="flex flex-col gap-1.5 px-5 py-[18px]">
                    <time
                      dateTime={item.tanggal}
                      className="text-[13px] font-semibold text-(--sj-oranye)"
                    >
                      {item.tanggal}
                    </time>
                    <h3 className="m-0 font-(--sj-kepala) text-[19px] leading-[1.35] text-balance">
                      <Link
                        href={`/berita/${encodeURIComponent(item.slug)}`}
                        className="text-(--sj-teks) no-underline hover:text-(--sj-oranye)"
                      >
                        {item.judul}
                      </Link>
                    </h3>
                    {item.ringkasan ? (
                      <p className="m-0 text-[14px] leading-[1.6] text-(--sj-redup)">
                        {item.ringkasan}
                      </p>
                    ) : null}
                    <p className={META_KARTU}>
                      {item.kategori ? <span>{item.kategori}</span> : null}
                      <span>{formatNumber(item.dibaca)} kali dibaca</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-(--sj-radius) border border-dashed border-(--sj-garis) bg-(--sj-permukaan) p-8 text-center">
              <p className="m-0 mb-4 text-(--sj-redup)">
                Tidak ada berita yang cocok dengan pencarian ini.
              </p>
              <Link className={TOMBOL} href="/berita">
                Lihat semua berita
              </Link>
            </div>
          )}

          {jumlahHalaman > 1 ? (
            <nav className="flex flex-wrap justify-center gap-1.5" aria-label="Paginasi berita">
              <Link
                href={urlBerita(1, query, kategori)}
                aria-disabled={halaman <= 1}
                aria-label="Halaman pertama"
                className={PAGINASI_TAUTAN}
              >
                «
              </Link>
              <Link
                href={urlBerita(Math.max(1, halaman - 1), query, kategori)}
                aria-disabled={halaman <= 1}
                aria-label="Halaman sebelumnya"
                className={PAGINASI_TAUTAN}
              >
                ‹
              </Link>
              {Array.from({ length: jumlahHalaman }, (_, index) => index + 1).map((nomor) => (
                <Link
                  key={nomor}
                  href={urlBerita(nomor, query, kategori)}
                  aria-current={nomor === halaman ? "page" : undefined}
                  className={PAGINASI_TAUTAN}
                >
                  {nomor}
                </Link>
              ))}
              <Link
                href={urlBerita(Math.min(jumlahHalaman, halaman + 1), query, kategori)}
                aria-disabled={halaman >= jumlahHalaman}
                aria-label="Halaman berikutnya"
                className={PAGINASI_TAUTAN}
              >
                ›
              </Link>
              <Link
                href={urlBerita(jumlahHalaman, query, kategori)}
                aria-disabled={halaman >= jumlahHalaman}
                aria-label="Halaman terakhir"
                className={PAGINASI_TAUTAN}
              >
                »
              </Link>
            </nav>
          ) : null}
        </div>

        <aside className="flex flex-col gap-5">
          <section className={KARTU_SAMPING} aria-label="Kategori berita">
            <strong className={JUDUL_SAMPING}>Kategori</strong>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <Link
                  href={urlKategori("", query)}
                  aria-current={!kategori ? "true" : undefined}
                  className="flex items-center justify-between gap-2.5 rounded-[10px] px-3 py-2 text-[14px] text-(--sj-teks) no-underline hover:bg-(--sj-krem) hover:font-semibold hover:text-(--sj-oranye) aria-current-true:bg-(--sj-krem) aria-current-true:font-semibold aria-current-true:text-(--sj-oranye)"
                >
                  Semua kategori
                </Link>
              </li>
              {kategoriDaftar.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={urlKategori(item.slug, query)}
                    aria-current={item.slug === kategori ? "true" : undefined}
                    className="flex items-center justify-between gap-2.5 rounded-[10px] px-3 py-2 text-[14px] text-(--sj-teks) no-underline hover:bg-(--sj-krem) hover:font-semibold hover:text-(--sj-oranye) aria-current-true:bg-(--sj-krem) aria-current-true:font-semibold aria-current-true:text-(--sj-oranye)"
                  >
                    {item.nama}
                    <span className="rounded-full bg-[#ffedd5] px-2 py-0.5 text-[12px] font-bold text-[#9a3412]">
                      {formatNumber(item.jumlah)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {populer.length > 0 ? (
            <section className={KARTU_SAMPING} aria-label="Berita populer">
              <strong className={JUDUL_SAMPING}>Terpopuler</strong>
              <ol className="m-0 flex list-none flex-col gap-2 p-0">
                {populer.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-0.5 border-b border-b-(--sj-garis) pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <Link
                      href={`/berita/${encodeURIComponent(item.slug)}`}
                      className="font-semibold leading-[1.45] text-(--sj-teks) no-underline hover:text-(--sj-oranye)"
                    >
                      {item.judul}
                    </Link>
                    <span className="text-[13px] text-(--sj-redup)">
                      {formatNumber(item.dibaca)} kali dibaca
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {agenda.length > 0 ? (
            <section className={KARTU_SAMPING} aria-label="Agenda kegiatan">
              <strong className={JUDUL_SAMPING}>Agenda terdekat</strong>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {agenda.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-0.5 border-b border-b-(--sj-garis) pb-2.5 text-[14px] last:border-b-0 last:pb-0"
                  >
                    <time
                      dateTime={item.tanggal}
                      className="text-[13px] font-semibold text-(--sj-oranye)"
                    >
                      {item.tanggal}
                    </time>
                    <span>{item.judul}</span>
                    {item.keterangan ? (
                      <small className="text-(--sj-redup)">{item.keterangan}</small>
                    ) : null}
                  </li>
                ))}
              </ul>
              <Link
                className="mt-[14px] inline-block font-semibold text-(--sj-oranye) no-underline hover:underline"
                href="/agenda"
              >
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
