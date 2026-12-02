import Image from "next/image";
import Link from "next/link";

import type { ThemeBeritaData, ThemeBeritaItem } from "../../types";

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
    <div className="block w-full" data-native="songket">
      <header className="relative overflow-hidden my-0 -mx-6 pt-8.5 px-6 pb-9.5 bg-(--sk-panel-pekat) text-[#ffffff] [&_.crumb]:text-[rgba(214,232,222,0.72)] [&_.crumb_a]:text-[rgba(226,240,232,0.92)] [&_.rubrik]:mt-3.5 max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-6 max-[620px]:px-4 max-[620px]:pb-7">
        <span
          className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_88%_8%,rgba(217,119,6,0.22)_0%,transparent_44%),radial-gradient(circle_at_6%_96%,rgba(16,185,129,0.16)_0%,transparent_44%)]"
          aria-hidden="true"
        />
        <div className="relative w-[min(1180px,100%)] mx-auto">
          <nav
            className="flex items-center gap-2 mb-3.5 text-[rgba(214,232,222,0.72)] text-xs font-semibold [&_a]:text-[rgba(214,232,222,0.9)] [&_[aria-current='page']]:text-[#fbd48d] crumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Berita Desa</span>
          </nav>
          <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
            Kabar resmi desa
          </p>
          <h1 className="mt-1.5 text-[#ffffff] text-[clamp(30px,4vw,44px)] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-[#fbd48d]">
            Berita <em>{villageName ?? "Desa"}</em>
          </h1>
          <p className="mt-2 max-w-[64ch] text-[rgba(219,238,229,0.82)] text-sm leading-[1.7]">
            Informasi terbaru kegiatan, program, dan pembangunan
            {location ? ` di ${location}` : ""}.
          </p>
          <p className="inline-flex items-baseline gap-1.5 mt-3 py-[5px] px-3 border border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fde3ac] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-[13px] [&_b]:font-extrabold newsChip">
            <b>{total}</b> berita
            {tersaring ? " pada filter aktif" : " terpublikasi"}
          </p>

          <form className="max-w-130 mt-5" action="/berita" method="get" role="search">
            {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
            <label
              className="block mb-1.5 text-[rgba(214,232,222,0.8)] text-[11px] font-bold tracking-[0.08em] uppercase"
              htmlFor="songket-cari-berita"
            >
              Cari berita
            </label>
            <div className="flex gap-2 [&_input]:flex-1 [&_input]:min-w-0 [&_input]:py-3 [&_input]:px-3.5 [&_input]:border [&_input]:border-[rgba(255,255,255,0.2)] [&_input]:rounded-[12px] [&_input]:bg-[rgba(255,255,255,0.1)] [&_input]:text-[#ffffff] [&_input]:font-[inherit] [&_input]:text-sm [&_input::placeholder]:text-[rgba(226,240,232,0.55)] [&_input:focus]:border-[color-mix(in_srgb,var(--sk-emas)_60%,transparent)] [&_input:focus]:outline-none [&_input:focus]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--sk-emas)_22%,transparent)] [&_button]:inline-flex [&_button]:items-center [&_button]:gap-1.5 [&_button]:py-3 [&_button]:px-4.5 [&_button]:border-0 [&_button]:rounded-[12px] [&_button]:bg-[color-mix(in_srgb,var(--sk-emas)_55%,#fde68a)] [&_button]:text-[#14180f] [&_button]:font-(--sk-kepala) [&_button]:text-[13px] [&_button]:font-extrabold [&_button]:cursor-pointer [&_button]:whitespace-nowrap max-[620px]:flex-col max-[620px]:[&_button]:justify-center">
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

      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,0.9fr)] gap-6 w-[min(1180px,100%)] mt-7.5 mx-[auto] mb-0 items-start max-[900px]:grid-cols-1 max-[620px]:mt-5.5">
        <div className="flex flex-col gap-6.5 min-w-0">
          {unggulan ? (
            <article className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] overflow-hidden border border-[color-mix(in_srgb,var(--sk-emas)_34%,transparent)] rounded-[calc(var(--sk-radius)_+_2px)] bg-(--sk-kartu) shadow-(--sk-bayang) max-[900px]:grid-cols-1">
              <Link
                className="relative flex items-end min-h-67 p-4 bg-(--sk-panel) text-[rgba(255,255,255,0.5)] text-[11px] font-bold tracking-[0.12em] uppercase overflow-hidden [&_img]:object-cover max-[900px]:min-h-52.5"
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
              <div className="flex flex-col gap-2.5 p-6 [&_h2]:text-[clamp(20px,2.3vw,26px)] [&_h2]:font-extrabold [&_h2]:leading-[1.28] [&_h2_a:hover]:text-[#b45309]">
                <span className="self-start py-1 px-[11px] rounded-full bg-[color-mix(in_srgb,var(--sk-emas)_18%,transparent)] text-[#92580a] text-[11px] font-extrabold tracking-[0.03em]">
                  {unggulan.kategori ?? "Informasi"}
                </span>
                <h2>
                  <Link href={`/berita/${encodeURIComponent(unggulan.slug)}`}>
                    {unggulan.judul}
                  </Link>
                </h2>
                <p className="flex flex-wrap items-center gap-[7px] text-(--sk-redup) text-[11px] font-semibold">
                  <time>{unggulan.tanggal}</time>
                  <span aria-hidden="true">·</span>
                  <span>{angka(unggulan.dibaca)} kali dibaca</span>
                </p>
                {unggulan.ringkasan ? (
                  <p className="text-(--sk-redup) text-[13px] leading-[1.7]">
                    {unggulan.ringkasan}
                  </p>
                ) : null}
                <Link
                  className="inline-flex items-center gap-1.5 self-start mt-[auto] py-2.5 px-4 rounded-[12px] bg-(--sk-tombol) text-[#ffffff] font-(--sk-kepala) text-xs font-bold hover:bg-(--sk-panel-pekat)"
                  href={`/berita/${encodeURIComponent(unggulan.slug)}`}
                >
                  Baca selengkapnya <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ) : null}

          <section aria-labelledby="songket-daftar-berita">
            <header className="flex flex-wrap items-end justify-between gap-3.5 mb-5.5 max-[620px]:flex-col max-[620px]:items-start">
              <div>
                <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                  {tersaring ? "Hasil pencarian" : "Arsip berita"}
                </p>
                <h2
                  id="songket-daftar-berita"
                  className="mt-1.5 text-(--sk-tinta) text-[clamp(22px,2.8vw,32px)] font-extrabold"
                >
                  {tersaring ? "Berita yang cocok" : "Semua berita desa"}
                </h2>
              </div>
              <span className="max-w-[46ch] text-(--sk-redup) text-[13px] leading-[1.65] max-[620px]:text-xs">
                {query ? `Kata kunci “${query}”` : null}
                {query && kategori ? " · " : null}
                {kategori ? `Kategori ${namaKategori(kategoriDaftar, kategori) ?? kategori}` : null}
              </span>
            </header>

            {daftar.length ? (
              <div className="grid grid-cols-2 gap-3.5 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
                {daftar.map((item, index) => (
                  <KartuBerita key={item.id} item={item} nomor={index + 1} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2 items-start p-6.5 border border-dashed border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-[15px] [&_p]:text-(--sk-redup) [&_p]:text-[13px]">
                <strong>
                  {tersaring ? "Berita tidak ditemukan" : "Belum ada berita yang diterbitkan"}
                </strong>
                <p>
                  {tersaring
                    ? "Coba kata kunci atau kategori lain, atau kembali ke seluruh arsip."
                    : "Berita desa akan tampil di sini setelah diterbitkan pemerintah desa."}
                </p>
                {tersaring ? (
                  <Link
                    className="inline-flex items-center gap-1.5 self-start mt-[auto] py-2.5 px-4 rounded-[12px] bg-(--sk-tombol) text-[#ffffff] font-(--sk-kepala) text-xs font-bold hover:bg-(--sk-panel-pekat)"
                    href="/berita"
                  >
                    Lihat semua berita
                  </Link>
                ) : null}
              </div>
            )}

            {jumlahHalaman > 1 ? (
              <nav
                className="flex flex-wrap items-center gap-1.5 mt-5.5 [&_a]:inline-flex [&_a]:items-center [&_a]:justify-center [&_a]:min-w-9 [&_a]:h-9 [&_a]:py-0 [&_a]:px-2.5 [&_a]:border [&_a]:border-(--sk-garis) [&_a]:rounded-[10px] [&_a]:bg-(--sk-kartu) [&_a]:text-(--sk-tinta) [&_a]:font-(--sk-mono) [&_a]:text-xs [&_a]:font-bold [&_a:hover]:border-[color-mix(in_srgb,var(--sk-emas)_55%,transparent)]"
                aria-label="Paginasi berita"
              >
                <Link
                  href={urlBerita(1, query, kategori)}
                  aria-label="Halaman pertama"
                  className={halaman === 1 ? "opacity-40 pointer-events-none" : undefined}
                >
                  «
                </Link>
                <Link
                  href={urlBerita(Math.max(1, halaman - 1), query, kategori)}
                  aria-label="Halaman sebelumnya"
                  className={halaman === 1 ? "opacity-40 pointer-events-none" : undefined}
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
                    className={
                      nomor === halaman
                        ? "bg-(--sk-tombol)! border-(--sk-tombol)! text-[#ffffff]!"
                        : undefined
                    }
                  >
                    {nomor}
                  </Link>
                ))}
                <Link
                  href={urlBerita(Math.min(jumlahHalaman, halaman + 1), query, kategori)}
                  aria-label="Halaman berikutnya"
                  className={
                    halaman === jumlahHalaman ? "opacity-40 pointer-events-none" : undefined
                  }
                >
                  ›
                </Link>
                <Link
                  href={urlBerita(jumlahHalaman, query, kategori)}
                  aria-label="Halaman terakhir"
                  className={
                    halaman === jumlahHalaman ? "opacity-40 pointer-events-none" : undefined
                  }
                >
                  »
                </Link>
              </nav>
            ) : null}
          </section>
        </div>

        <aside className="flex flex-col gap-4">
          <section
            className="flex flex-col gap-3 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)"
            aria-labelledby="songket-kategori-berita"
          >
            <header className="[&_h2]:mt-1 [&_h2]:text-base">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Rubrik
              </p>
              <h2 id="songket-kategori-berita">Kategori berita</h2>
            </header>
            <ul className="flex flex-col gap-1 [&_a]:flex [&_a]:items-center [&_a]:justify-between [&_a]:gap-2.5 [&_a]:py-2 [&_a]:px-2.5 [&_a]:rounded-[10px] [&_a]:text-(--sk-tinta) [&_a]:text-[13px] [&_a]:font-semibold [&_a:hover]:bg-[color-mix(in_srgb,var(--sk-emas)_12%,transparent)] [&_b]:text-(--sk-redup) [&_b]:font-(--sk-mono) [&_b]:text-[11px] [&_b]:font-bold">
              <li>
                <Link
                  href={urlKategori("", query)}
                  className={
                    !kategori
                      ? "bg-(--sk-tombol) text-[#ffffff]! [&_b]:text-[#fbd48d] hover:bg-(--sk-panel-pekat)"
                      : undefined
                  }
                >
                  <span>Semua berita</span>
                  <b>{angka(total)}</b>
                </Link>
              </li>
              {kategoriDaftar.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={urlKategori(item.slug, query)}
                    className={
                      kategori === item.slug
                        ? "bg-(--sk-tombol) text-[#ffffff]! [&_b]:text-[#fbd48d] hover:bg-(--sk-panel-pekat)"
                        : undefined
                    }
                  >
                    <span>{item.nama}</span>
                    <b>{angka(item.jumlah)}</b>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {populer.length ? (
            <section
              className="flex flex-col gap-3 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)"
              aria-labelledby="songket-populer-berita"
            >
              <header className="[&_h2]:mt-1 [&_h2]:text-base">
                <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                  Paling dibaca
                </p>
                <h2 id="songket-populer-berita">Berita populer</h2>
              </header>
              <ol className="flex flex-col gap-2.5 [&_a]:flex [&_a]:gap-2.5 [&_b]:flex-[none] [&_b]:text-(--sk-emas) [&_b]:font-(--sk-mono) [&_b]:text-[11px] [&_b]:font-extrabold [&_strong]:block [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-[13px] [&_strong]:font-bold [&_strong]:leading-[1.4] [&_small]:text-(--sk-redup) [&_small]:text-[10px] [&_a:hover_strong]:text-[#b45309]">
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

          <section
            className="flex flex-col gap-3 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)"
            aria-labelledby="songket-agenda-berita"
          >
            <header className="[&_h2]:mt-1 [&_h2]:text-base">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Jadwal
              </p>
              <h2 id="songket-agenda-berita">Agenda mendatang</h2>
            </header>
            {agenda.length ? (
              <ul className="flex flex-col gap-3 [&_li]:flex [&_li]:flex-col [&_li]:gap-[3px] [&_li]:pb-2.5 [&_li]:border-b [&_li]:border-b-(--sk-garis) [&_li:last-child]:pb-0 [&_li:last-child]:border-b-0 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-[13px] [&_strong]:font-bold [&_strong]:leading-[1.4] [&_small]:text-(--sk-redup) [&_small]:text-[11px] [&_small]:leading-normal">
                {agenda.map((item) => (
                  <li key={item.id}>
                    <span className="self-start py-0.5 px-2 rounded-[6px] bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-[#92580a] font-(--sk-mono) text-[10px] font-bold">
                      {item.tanggal}
                    </span>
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
              <p className="text-(--sk-redup) text-xs">Belum ada agenda mendatang.</p>
            )}
            <Link
              className="inline-flex items-center gap-1.5 text-(--sk-aksen-teks) text-xs font-bold"
              href="/agenda"
            >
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
    <article className="grid grid-cols-[112px_minmax(0,1fr)] gap-3 p-3 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:translate-y-[-3px] hover:border-[color-mix(in_srgb,var(--sk-emas)_50%,transparent)] max-[620px]:grid-cols-[96px_minmax(0,1fr)]">
      <Link
        className="relative flex items-center justify-center min-h-26.5 overflow-hidden rounded-[12px] bg-(--sk-panel) text-[rgba(255,255,255,0.45)] text-[10px] font-bold tracking-[0.1em] uppercase [&_img]:object-cover"
        href={`/berita/${encodeURIComponent(item.slug)}`}
      >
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
      <div className="flex flex-col gap-1 min-w-0 [&_h3]:text-[15px] [&_h3]:leading-[1.35] [&_h3_a:hover]:text-[#b45309]">
        <span
          className="text-(--sk-emas) font-(--sk-mono) text-[10px] font-extrabold tracking-[0.1em]"
          aria-hidden="true"
        >
          {String(nomor).padStart(2, "0")}
        </span>
        <span className="text-(--sk-redup) text-[10px] font-bold tracking-[0.06em] uppercase">
          {item.kategori ?? "Informasi"}
        </span>
        <h3>
          <Link href={`/berita/${encodeURIComponent(item.slug)}`}>{item.judul}</Link>
        </h3>
        <p className="flex flex-wrap gap-1.5 text-(--sk-redup) text-[10px]">
          <time>{item.tanggal}</time>
          <span aria-hidden="true">·</span>
          <span>{angka(item.dibaca)} dibaca</span>
        </p>
        {item.ringkasan ? (
          <p className="text-(--sk-redup) text-xs leading-[1.6]">{item.ringkasan}</p>
        ) : null}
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
