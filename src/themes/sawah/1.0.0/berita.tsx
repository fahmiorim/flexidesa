import Image from "next/image";
import Link from "next/link";

import type { ThemeBeritaData, ThemeBeritaItem } from "../../types";
import {
  angka,
  FOTO_DESA,
  HURUF_JUDUL,
  IKON,
  Ikon,
  INPUT,
  KARTU,
  Kosong,
  PIL,
  PIL_AKTIF,
  PIL_PASIF,
  REDUP,
  SpandukHalaman,
  TAUTAN,
  TOMBOL_UTAMA,
} from "./ui";

/**
 * Berita Desa `sawah@1.0.0`: spanduk, pencarian + kategori berbentuk pil,
 * berita unggulan besar, kisi berita, paginasi, serta kolom samping berisi
 * berita terpopuler dan agenda. Parameter URL sama dengan halaman bersama
 * (`q`, `kategori`, `page`).
 */

function urlBerita(halaman: number, q: string, kategori: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (kategori) params.set("kategori", kategori);
  if (halaman > 1) params.set("page", String(halaman));
  const query = params.toString();
  return query ? `/berita?${query}` : "/berita";
}

function hrefBerita(item: ThemeBeritaItem) {
  return `/berita/${encodeURIComponent(item.slug)}`;
}

function Meta({ item }: { item: ThemeBeritaItem }) {
  return (
    <p className={`m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] ${REDUP}`}>
      {item.kategori ? (
        <span className="rounded-[10px] bg-[#f1f5e4] px-2.5 py-0.5 text-[12px] font-bold text-[#2f6b2a]">
          {item.kategori}
        </span>
      ) : null}
      <span>{item.tanggal}</span>
      <span className="inline-flex items-center gap-1">
        <Ikon d={IKON.mata} className="size-3.5" /> {angka(item.dibaca)}
        <span className="sr-only">kali dibaca</span>
      </span>
    </p>
  );
}

function KartuBerita({ item }: { item: ThemeBeritaItem }) {
  return (
    <article className={`${KARTU} group flex flex-col overflow-hidden`}>
      <Link
        href={hrefBerita(item)}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] bg-[#e6edd2]"
      >
        <Image
          src={item.gambarUrl ?? FOTO_DESA}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 700px) 100vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Meta item={item} />
        <h3 className={`m-0 ${HURUF_JUDUL} text-[19px] font-bold leading-snug`}>
          <Link href={hrefBerita(item)} className="text-inherit no-underline hover:text-[#2f6b2a]">
            {item.judul}
          </Link>
        </h3>
        {item.ringkasan ? (
          <p className={`m-0 line-clamp-3 text-sm leading-relaxed ${REDUP}`}>{item.ringkasan}</p>
        ) : null}
      </div>
    </article>
  );
}

export function BeritaSawah(props: ThemeBeritaData) {
  const nama = props.villageName ?? "desa";
  const kategoriAktif = props.kategoriDaftar.find((k) => k.slug === props.kategori);
  const adaFilter = Boolean(props.query || props.kategori);
  const halamanDaftar = Array.from({ length: props.jumlahHalaman }, (_, i) => i + 1);

  return (
    <div className="grid min-w-0 gap-8 [&>*]:min-w-0">
      <SpandukHalaman
        gambarUrl={props.unggulan?.gambarUrl ?? null}
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita Desa" }]}
        eyebrow="Kabar Desa"
        judul="Berita"
        aksen={nama}
        deskripsi={`Kegiatan, program, dan pembangunan terbaru dari ${nama}.`}
      />

      <div className="grid gap-4">
        <form action="/berita" method="get" role="search" className="relative">
          {props.kategori ? <input type="hidden" name="kategori" value={props.kategori} /> : null}
          <label htmlFor="cari-berita" className="sr-only">
            Cari berita
          </label>
          <span className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-[#4b5641]">
            <Ikon d={IKON.cari} />
          </span>
          <input
            id="cari-berita"
            name="q"
            type="search"
            defaultValue={props.query}
            placeholder="Cari judul atau isi berita"
            className={`${INPUT} min-h-13 pr-32 pl-13`}
          />
          <button
            type="submit"
            className={`${TOMBOL_UTAMA} absolute top-1/2 right-1.5 min-h-10 -translate-y-1/2`}
          >
            Cari
          </button>
        </form>
        <nav aria-label="Kategori berita" className="overflow-x-auto pb-1">
          <ul className="m-0 flex w-max list-none gap-2 p-0">
            {props.kategoriDaftar.map((k) => {
              const aktif = k.slug === props.kategori;
              return (
                <li key={k.slug || "semua"}>
                  <Link
                    href={urlBerita(1, props.query, k.slug)}
                    aria-current={aktif ? "page" : undefined}
                    className={`${PIL} ${aktif ? PIL_AKTIF : PIL_PASIF}`}
                  >
                    {k.nama}
                    <span className={`text-[12px] ${aktif ? "text-[#f1f5e4]" : REDUP}`}>
                      {angka(k.jumlah)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_320px] items-start gap-8 max-[960px]:grid-cols-1">
        <div className="grid min-w-0 gap-6">
          {adaFilter ? (
            <p className="m-0 flex flex-wrap items-center gap-3 text-sm" aria-live="polite">
              <span>
                <strong>{angka(props.total)}</strong> berita
                {props.query ? (
                  <>
                    {" "}
                    untuk &ldquo;<strong>{props.query}</strong>&rdquo;
                  </>
                ) : null}
                {kategoriAktif && props.kategori ? <> di {kategoriAktif.nama}</> : null}
              </span>
              <Link href="/berita" className={TAUTAN}>
                Hapus filter
              </Link>
            </p>
          ) : null}

          {props.unggulan ? (
            <article
              className={`${KARTU} group grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] overflow-hidden max-[760px]:grid-cols-1`}
            >
              <Link
                href={hrefBerita(props.unggulan)}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block min-h-[300px] bg-[#e6edd2] max-[760px]:aspect-[16/10] max-[760px]:min-h-0"
              >
                <Image
                  src={props.unggulan.gambarUrl ?? FOTO_DESA}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 760px) 100vw, 520px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-col justify-center gap-3 p-7 max-[700px]:p-5">
                <span className="w-max rounded-[10px] bg-[#f1f5e4] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-[#2f6b2a]">
                  Sorotan
                </span>
                <h2
                  className={`m-0 ${HURUF_JUDUL} text-[clamp(22px,2.4vw,28px)] font-bold leading-tight`}
                >
                  <Link
                    href={hrefBerita(props.unggulan)}
                    className="text-inherit no-underline hover:text-[#2f6b2a]"
                  >
                    {props.unggulan.judul}
                  </Link>
                </h2>
                {props.unggulan.ringkasan ? (
                  <p className={`m-0 line-clamp-4 leading-relaxed ${REDUP}`}>
                    {props.unggulan.ringkasan}
                  </p>
                ) : null}
                <Meta item={props.unggulan} />
              </div>
            </article>
          ) : null}

          {props.daftar.length ? (
            <ul className="m-0 grid list-none grid-cols-2 gap-5 p-0 max-[600px]:grid-cols-1">
              {props.daftar.map((item) => (
                <li key={item.id} className="grid">
                  <KartuBerita item={item} />
                </li>
              ))}
            </ul>
          ) : !props.unggulan ? (
            <Kosong judul={adaFilter ? "Berita tidak ditemukan" : "Belum ada berita"}>
              {adaFilter ? (
                <>
                  Coba kata kunci lain atau{" "}
                  <Link href="/berita" className={TAUTAN}>
                    lihat semua berita
                  </Link>
                  .
                </>
              ) : (
                "Berita desa akan tampil di sini setelah diterbitkan."
              )}
            </Kosong>
          ) : null}

          {props.jumlahHalaman > 1 ? (
            <nav
              aria-label="Halaman berita"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {props.halaman > 1 ? (
                <Link
                  href={urlBerita(props.halaman - 1, props.query, props.kategori)}
                  className={`${PIL} ${PIL_PASIF}`}
                >
                  <span aria-hidden="true">←</span> Sebelumnya
                </Link>
              ) : null}
              {halamanDaftar.map((n) => (
                <Link
                  key={n}
                  href={urlBerita(n, props.query, props.kategori)}
                  aria-current={n === props.halaman ? "page" : undefined}
                  aria-label={`Halaman ${n}`}
                  className={`${PIL} min-w-10 justify-center px-0 ${n === props.halaman ? PIL_AKTIF : PIL_PASIF}`}
                >
                  {n}
                </Link>
              ))}
              {props.halaman < props.jumlahHalaman ? (
                <Link
                  href={urlBerita(props.halaman + 1, props.query, props.kategori)}
                  className={`${PIL} ${PIL_PASIF}`}
                >
                  Berikutnya <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>

        <aside className="grid gap-5">
          {props.populer.length ? (
            <section aria-labelledby="judul-populer" className={`${KARTU} p-6`}>
              <h2 id="judul-populer" className={`m-0 ${HURUF_JUDUL} text-[20px] font-bold`}>
                Paling banyak dibaca
              </h2>
              <ol className="m-0 mt-4 grid list-none gap-4 p-0">
                {props.populer.map((item, i) => (
                  <li key={item.id} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className={`${HURUF_JUDUL} text-[28px] leading-none font-bold text-[#e8c35a]`}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <Link
                        href={hrefBerita(item)}
                        className="font-bold leading-snug text-inherit no-underline hover:text-[#2f6b2a]"
                      >
                        {item.judul}
                      </Link>
                      <p className={`m-0 mt-1 text-[13px] ${REDUP}`}>
                        {item.tanggal} · {angka(item.dibaca)} kali dibaca
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section
            aria-labelledby="judul-agenda"
            className="rounded-[16px] bg-[#17351a] p-6 text-[#ffffff] [--public-accent:#f3dc95]"
          >
            <h2
              id="judul-agenda"
              className={`m-0 ${HURUF_JUDUL} text-[20px] font-bold text-[#ffffff]`}
            >
              Agenda terdekat
            </h2>
            {props.agenda.length ? (
              <ul className="m-0 mt-4 grid list-none gap-3 p-0">
                {props.agenda.map((item) => (
                  <li key={item.id} className="rounded-lg bg-white/8 p-4">
                    <p className="m-0 text-[12px] font-bold uppercase tracking-[0.1em] text-[#e8c35a]">
                      {item.tanggal}
                      {item.jam ? ` · ${item.jam}` : ""}
                    </p>
                    <Link
                      href={`/agenda/${item.id}`}
                      className="mt-1 block font-bold text-[#ffffff] no-underline hover:underline"
                    >
                      {item.judul}
                    </Link>
                    {item.lokasi ? (
                      <p className="m-0 mt-1 text-[13px] text-[#dfe3cf]">{item.lokasi}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 mt-3 text-sm text-[#dfe3cf]">Belum ada agenda terjadwal.</p>
            )}
            <Link
              href="/agenda"
              className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#e8c35a] no-underline hover:underline"
            >
              Lihat kalender <span aria-hidden="true">→</span>
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
