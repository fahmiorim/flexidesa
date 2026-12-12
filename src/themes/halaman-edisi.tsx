import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type {
  ThemeAlbumDetailData,
  ThemeAlbumGaleri,
  ThemeBarisStatistik,
  ThemeBeritaData,
  ThemeBeritaItem,
  ThemeGaleriData,
  ThemeProfilData,
  ThemeStatistikData,
} from "./types";

/**
 * Blok bersama halaman dalam (Profil, Berita, Statistik, Galeri, detail
 * album) untuk ke-16 paket tema.
 *
 * Blok hanya memegang isi dan perilaku: parameter URL (`q`, `kategori`,
 * `page`, `tipe`), anchor bab profil, pesan kosong, dan tautan aplikasi.
 * Susunan halaman — urutan blok, pembagian kolom, letak kolom samping, dan
 * varian tiap blok — ditentukan oleh `berita.tsx`, `profil.tsx`,
 * `statistik.tsx`, dan `galeri.tsx` di folder paket. Warna mengikuti token
 * `--ed-*` yang dibatasi pada `[data-tema="<slug>"]`, dan gaya khas tiap
 * paket ditulis di `globals.css` dengan awalan `.hal-<slug>`.
 */

export function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}

function persen(bagian: number, total: number) {
  return total ? Math.round((bagian / total) * 100) : 0;
}

export function Ikon({ d, className = "hal-ikon" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const IKON = {
  cari: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",
  lokasi: "M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
  mata: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
  foto: "M4 6h16v13H4zM4 15l4-4 4 4 3-3 5 5M15.5 9.5v.01",
  album: "M5 7h14v12H5zM8 4h8M7 10l3 3 2-2 5 5",
  video: "M4 6h12v12H4zM16 10l4-2v8l-4-2",
  semua: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  peta: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
  daun: "M12 21V11M12 11c0-4 3-7 8-7 0 5-3 8-8 7zM12 14c0-3-2.5-5.5-7-5.5 0 4 2.5 6.5 7 5.5z",
  kalender: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4",
};

/* ---------------------------------------------------------------- wadah */

/** Pembungkus halaman; `kelas` adalah identitas susunan paket, mis. `hal-wastra-berita`. */
export function Halaman({ kelas, children }: { kelas: string; children: ReactNode }) {
  return <div className={`hal ${kelas}`}>{children}</div>;
}

export type VarianKepala =
  "garis" | "pita" | "foto" | "tengah" | "kop" | "panel" | "label" | "bingkai";

export function Kepala({
  varian,
  jejak,
  eyebrow,
  judul,
  aksen,
  deskripsi,
  aksi,
  gambarUrl,
  samping,
}: {
  varian: VarianKepala;
  jejak: { href?: string; label: string }[];
  eyebrow: string;
  judul: string;
  aksen?: string | null;
  deskripsi?: ReactNode;
  aksi?: ReactNode;
  gambarUrl?: string | null;
  samping?: ReactNode;
}) {
  const pakaiFoto = (varian === "foto" || varian === "panel") && gambarUrl;
  return (
    <header className="hal-kepala" data-varian={varian} data-foto={pakaiFoto ? "ada" : undefined}>
      {pakaiFoto ? (
        <div className="hal-kepala-foto" aria-hidden="true">
          <Image src={gambarUrl} alt="" fill unoptimized sizes="100vw" className="object-cover" />
        </div>
      ) : null}
      <div className="hal-kepala-isi">
        <nav aria-label="Breadcrumb">
          <ol className="hal-jejak">
            {jejak.map((item, i) => (
              <li key={`${item.label}-${i}`}>
                {item.href ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  <span aria-current="page">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="hal-eyebrow">{eyebrow}</p>
        <h1 className="hal-h1">
          {judul}
          {aksen ? (
            <>
              {" "}
              <span className="hal-aksen">{aksen}</span>
            </>
          ) : null}
        </h1>
        {deskripsi ? <p className="hal-deskripsi">{deskripsi}</p> : null}
        {aksi ? <div className="hal-kepala-aksi">{aksi}</div> : null}
      </div>
      {samping ? <div className="hal-kepala-samping">{samping}</div> : null}
    </header>
  );
}

export function Judul({
  id,
  eyebrow,
  judul,
  aksi,
}: {
  id?: string;
  eyebrow?: string;
  judul: string;
  aksi?: ReactNode;
}) {
  return (
    <div className="hal-judul">
      <div>
        {eyebrow ? <p className="hal-eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className="hal-h2">
          {judul}
        </h2>
      </div>
      {aksi ? <div className="hal-judul-aksi">{aksi}</div> : null}
    </div>
  );
}

export function Kosong({ judul, children }: { judul: string; children?: ReactNode }) {
  return (
    <div className="hal-kosong">
      <span aria-hidden="true" className="hal-kosong-ikon">
        <Ikon d="M4 7h16M4 12h10M4 17h7" />
      </span>
      <p className="hal-kosong-judul">{judul}</p>
      {children ? <div className="hal-kosong-isi">{children}</div> : null}
    </div>
  );
}

function Panah() {
  return <span aria-hidden="true">→</span>;
}

/* --------------------------------------------------------------- berita */

export function urlBerita(halaman: number, q: string, kategori: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (kategori) params.set("kategori", kategori);
  if (halaman > 1) params.set("page", String(halaman));
  const query = params.toString();
  return query ? `/berita?${query}` : "/berita";
}

export function hrefBerita(item: ThemeBeritaItem) {
  return `/berita/${encodeURIComponent(item.slug)}`;
}

function MetaBerita({ item, ringkas }: { item: ThemeBeritaItem; ringkas?: boolean }) {
  return (
    <p className="hal-meta">
      {item.kategori && !ringkas ? <span className="hal-label">{item.kategori}</span> : null}
      <span>{item.tanggal}</span>
      <span className="hal-meta-baca">
        <Ikon d={IKON.mata} className="hal-ikon-kecil" /> {angka(item.dibaca)}
        <span className="sr-only">kali dibaca</span>
      </span>
    </p>
  );
}

export function BeritaCari({ p, label = "Cari" }: { p: ThemeBeritaData; label?: string }) {
  return (
    <form action="/berita" method="get" role="search" className="hal-cari">
      {p.kategori ? <input type="hidden" name="kategori" value={p.kategori} /> : null}
      <label htmlFor="cari-berita" className="sr-only">
        Cari berita
      </label>
      <Ikon d={IKON.cari} className="hal-cari-ikon" />
      <input
        id="cari-berita"
        name="q"
        type="search"
        defaultValue={p.query}
        placeholder="Cari judul atau isi berita"
        className="hal-input"
      />
      <button type="submit" className="hal-tombol">
        {label}
      </button>
    </form>
  );
}

export function BeritaKategori({
  p,
  varian,
  judul,
}: {
  p: ThemeBeritaData;
  varian: "pil" | "daftar" | "tab";
  judul?: string;
}) {
  return (
    <nav aria-label="Kategori berita" className="hal-kategori" data-varian={varian}>
      {judul ? <p className="hal-kategori-judul">{judul}</p> : null}
      <ul>
        {p.kategoriDaftar.map((k) => {
          const aktif = k.slug === p.kategori;
          return (
            <li key={k.slug || "semua"}>
              <Link
                href={urlBerita(1, p.query, k.slug)}
                aria-current={aktif ? "page" : undefined}
                className="hal-pil"
              >
                {k.nama}
                <span className="hal-pil-jumlah">{angka(k.jumlah)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function BeritaFilter({ p }: { p: ThemeBeritaData }) {
  if (!p.query && !p.kategori) return null;
  const aktif = p.kategoriDaftar.find((k) => k.slug === p.kategori);
  return (
    <p className="hal-filter" aria-live="polite">
      <span>
        <strong>{angka(p.total)}</strong> berita
        {p.query ? (
          <>
            {" "}
            untuk &ldquo;<strong>{p.query}</strong>&rdquo;
          </>
        ) : null}
        {aktif && p.kategori ? <> di {aktif.nama}</> : null}
      </span>
      <Link href="/berita" className="hal-tautan">
        Hapus filter
      </Link>
    </p>
  );
}

export function BeritaUnggulan({
  p,
  foto,
  varian,
  label = "Sorotan",
}: {
  p: ThemeBeritaData;
  foto: string;
  varian: "split" | "lebar" | "overlay" | "teks" | "potret";
  label?: string;
}) {
  const u = p.unggulan;
  if (!u) return null;
  return (
    <article className="hal-unggulan" data-varian={varian}>
      {varian !== "teks" ? (
        <Link href={hrefBerita(u)} tabIndex={-1} aria-hidden="true" className="hal-unggulan-foto">
          <Image
            src={u.gambarUrl ?? foto}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 760px) 100vw, 760px"
            className="object-cover"
          />
        </Link>
      ) : null}
      <div className="hal-unggulan-isi">
        <span className="hal-label hal-label-kuat">{label}</span>
        <h2 className="hal-unggulan-judul">
          <Link href={hrefBerita(u)}>{u.judul}</Link>
        </h2>
        {u.ringkasan ? <p className="hal-ringkasan">{u.ringkasan}</p> : null}
        <MetaBerita item={u} />
      </div>
    </article>
  );
}

export type VarianDaftarBerita =
  | "kisi"
  | "kisi3"
  | "daftar"
  | "garis-waktu"
  | "kolom"
  | "ringkas"
  | "mozaik"
  | "judul"
  | "kartu-besar";

export function BeritaDaftar({
  p,
  foto,
  varian,
}: {
  p: ThemeBeritaData;
  foto: string;
  varian: VarianDaftarBerita;
}) {
  const adaFilter = Boolean(p.query || p.kategori);
  if (!p.daftar.length) {
    return p.unggulan ? null : (
      <Kosong judul={adaFilter ? "Berita tidak ditemukan" : "Belum ada berita"}>
        {adaFilter ? (
          <>
            Coba kata kunci lain atau{" "}
            <Link href="/berita" className="hal-tautan">
              lihat semua berita
            </Link>
            .
          </>
        ) : (
          "Berita desa akan tampil di sini setelah diterbitkan."
        )}
      </Kosong>
    );
  }
  const tanpaFoto = varian === "judul" || varian === "garis-waktu" || varian === "ringkas";
  return (
    <ul className="hal-berita-daftar" data-varian={varian}>
      {p.daftar.map((item, i) => (
        <li key={item.id} className="hal-berita">
          {!tanpaFoto ? (
            <Link
              href={hrefBerita(item)}
              tabIndex={-1}
              aria-hidden="true"
              className="hal-berita-foto"
            >
              <Image
                src={item.gambarUrl ?? foto}
                alt=""
                fill
                unoptimized
                sizes="(max-width: 700px) 100vw, 380px"
                className="object-cover"
              />
            </Link>
          ) : null}
          {varian === "garis-waktu" ? (
            <span className="hal-berita-titik" aria-hidden="true">
              {item.tanggal}
            </span>
          ) : null}
          {varian === "judul" ? (
            <span className="hal-berita-nomor" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
          ) : null}
          <div className="hal-berita-isi">
            <MetaBerita item={item} ringkas={varian === "garis-waktu"} />
            <h3 className="hal-berita-judul">
              <Link href={hrefBerita(item)}>{item.judul}</Link>
            </h3>
            {item.ringkasan && varian !== "ringkas" && varian !== "judul" ? (
              <p className="hal-ringkasan">{item.ringkasan}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BeritaPaginasi({ p }: { p: ThemeBeritaData }) {
  if (p.jumlahHalaman <= 1) return null;
  const nomor = Array.from({ length: p.jumlahHalaman }, (_, i) => i + 1);
  return (
    <nav aria-label="Halaman berita" className="hal-paginasi">
      {p.halaman > 1 ? (
        <Link href={urlBerita(p.halaman - 1, p.query, p.kategori)} className="hal-pil">
          <span aria-hidden="true">←</span> Sebelumnya
        </Link>
      ) : null}
      {nomor.map((n) => (
        <Link
          key={n}
          href={urlBerita(n, p.query, p.kategori)}
          aria-current={n === p.halaman ? "page" : undefined}
          aria-label={`Halaman ${n}`}
          className="hal-pil hal-pil-nomor"
        >
          {n}
        </Link>
      ))}
      {p.halaman < p.jumlahHalaman ? (
        <Link href={urlBerita(p.halaman + 1, p.query, p.kategori)} className="hal-pil">
          Berikutnya <Panah />
        </Link>
      ) : null}
    </nav>
  );
}

export function BeritaPopuler({
  p,
  judul = "Paling banyak dibaca",
}: {
  p: ThemeBeritaData;
  judul?: string;
}) {
  if (!p.populer.length) return null;
  return (
    <section aria-labelledby="judul-populer" className="hal-panel hal-populer">
      <h2 id="judul-populer" className="hal-h3">
        {judul}
      </h2>
      <ol>
        {p.populer.map((item, i) => (
          <li key={item.id}>
            <span aria-hidden="true" className="hal-populer-nomor">
              {i + 1}
            </span>
            <div>
              <Link href={hrefBerita(item)} className="hal-populer-judul">
                {item.judul}
              </Link>
              <p className="hal-meta">
                {item.tanggal} · {angka(item.dibaca)} kali dibaca
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function BeritaAgenda({
  p,
  varian,
  judul = "Agenda terdekat",
}: {
  p: ThemeBeritaData;
  varian: "gelap" | "kartu" | "baris";
  judul?: string;
}) {
  return (
    <section aria-labelledby="judul-agenda" className="hal-panel hal-agenda" data-varian={varian}>
      <h2 id="judul-agenda" className="hal-h3">
        {judul}
      </h2>
      {p.agenda.length ? (
        <ul>
          {p.agenda.map((item) => (
            <li key={item.id}>
              <p className="hal-agenda-waktu">
                {item.tanggal}
                {item.jam ? ` · ${item.jam}` : ""}
              </p>
              <Link href={`/agenda/${item.id}`} className="hal-agenda-judul">
                {item.judul}
              </Link>
              {item.lokasi ? <p className="hal-meta">{item.lokasi}</p> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="hal-redup">Belum ada agenda terjadwal.</p>
      )}
      <Link href="/agenda" className="hal-tautan">
        Lihat kalender <Panah />
      </Link>
    </section>
  );
}

/* --------------------------------------------------------------- profil */

const BAB = [
  { href: "#tentang", label: "Tentang" },
  { href: "#sejarah", label: "Sejarah" },
  { href: "#visi-misi", label: "Visi & Misi" },
  { href: "#wilayah", label: "Wilayah" },
  { href: "#potensi", label: "Potensi" },
  { href: "#sarana-prasarana", label: "Sarana" },
  { href: "#data-umum", label: "Data Umum" },
];

export function ProfilBab({
  varian,
  judul,
  kecuali = [],
}: {
  varian: "pita" | "samping" | "daftar-isi" | "nomor";
  judul?: string;
  /** Anchor bab yang tidak dipasang paket ini, mis. `["#data-umum"]`. */
  kecuali?: string[];
}) {
  return (
    <nav aria-label="Bab profil desa" className="hal-bab" data-varian={varian}>
      {judul ? <p className="hal-bab-judul">{judul}</p> : null}
      <ol>
        {BAB.filter((bab) => !kecuali.includes(bab.href)).map((bab, i) => (
          <li key={bab.href}>
            <a href={bab.href}>
              {varian === "nomor" || varian === "daftar-isi" ? (
                <span className="hal-bab-nomor" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              {bab.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ProfilFakta({
  p,
  varian,
}: {
  p: ThemeProfilData;
  varian: "kartu" | "pita" | "daftar";
}) {
  const daftar = [
    { label: "Tahun berdiri", nilai: p.fakta.tahunBerdiri },
    { label: "Penduduk", nilai: p.fakta.penduduk },
    { label: "Kepala keluarga", nilai: p.fakta.keluarga },
    { label: "Luas wilayah", nilai: p.fakta.luasWilayah },
  ];
  return (
    <dl className="hal-fakta" data-varian={varian}>
      {daftar.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.nilai}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProfilKades({ p, foto }: { p: ThemeProfilData; foto: string }) {
  const nama = p.villageName ?? "Desa";
  return (
    <figure className="hal-kades">
      <div className="hal-kades-foto">
        <Image
          src={p.tentang.fotoUrl ?? foto}
          alt={p.tentang.fotoAlt}
          fill
          unoptimized
          sizes="320px"
          className="object-cover"
        />
      </div>
      <figcaption>
        <strong>{p.tentang.kepalaDesaNama ?? "Pemerintah Desa"}</strong>
        <span>{p.tentang.kepalaDesaJabatan ?? nama}</span>
      </figcaption>
    </figure>
  );
}

export function ProfilTentang({
  p,
  fotoKades,
  varian,
  eyebrow = "Tentang Desa",
  judul,
  fakta = "kartu",
}: {
  p: ThemeProfilData;
  fotoKades: string;
  varian: "foto-kanan" | "foto-kiri" | "tengah" | "tanpa-foto";
  eyebrow?: string;
  judul?: string;
  fakta?: "kartu" | "pita" | "daftar" | null;
}) {
  const nama = p.villageName ?? "Desa";
  return (
    <section
      id="tentang"
      aria-labelledby="judul-tentang"
      className="hal-bagian hal-tentang"
      data-varian={varian}
    >
      <div className="hal-tentang-teks">
        <Judul id="judul-tentang" eyebrow={eyebrow} judul={judul ?? `Selayang pandang ${nama}`} />
        <p className="hal-paragraf">{p.tentang.teks}</p>
        {fakta ? <ProfilFakta p={p} varian={fakta} /> : null}
      </div>
      {varian !== "tanpa-foto" ? <ProfilKades p={p} foto={fotoKades} /> : null}
    </section>
  );
}

export function ProfilSejarah({
  p,
  foto,
  varian,
  eyebrow = "Sejarah Desa",
  judul = "Dari mana kami berasal",
}: {
  p: ThemeProfilData;
  foto: string;
  varian: "split" | "kutipan" | "garis-waktu" | "teks";
  eyebrow?: string;
  judul?: string;
}) {
  const paragraf = p.sejarah.teks
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <section
      id="sejarah"
      aria-labelledby="judul-sejarah"
      className="hal-bagian hal-sejarah"
      data-varian={varian}
    >
      <Judul id="judul-sejarah" eyebrow={eyebrow} judul={judul} />
      <div className="hal-sejarah-isi">
        {varian === "split" ? (
          <div className="hal-sejarah-foto">
            <Image
              src={p.sejarah.fotoUrl ?? foto}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 760px) 100vw, 460px"
              className="object-cover"
            />
          </div>
        ) : null}
        {!paragraf.length ? (
          <p className="hal-redup">Sejarah desa belum dituliskan oleh pemerintah desa.</p>
        ) : varian === "garis-waktu" ? (
          <ol className="hal-linimasa">
            {paragraf.map((teks, i) => (
              <li key={`${i}-${teks.slice(0, 16)}`}>
                <span className="hal-linimasa-titik" aria-hidden="true">
                  {i + 1}
                </span>
                <p>{teks}</p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="hal-sejarah-teks">
            {paragraf.map((teks, i) => (
              <p key={`${i}-${teks.slice(0, 16)}`} className="hal-paragraf">
                {teks}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ProfilVisiMisi({
  p,
  varian,
  eyebrow = "Visi & Misi",
  judul = "Arah pembangunan desa",
}: {
  p: ThemeProfilData;
  varian: "dua" | "tumpuk" | "kartu" | "kutipan";
  eyebrow?: string;
  judul?: string;
}) {
  return (
    <section
      id="visi-misi"
      aria-labelledby="judul-visi"
      className="hal-bagian hal-visimisi"
      data-varian={varian}
    >
      <Judul id="judul-visi" eyebrow={eyebrow} judul={judul} />
      <div className="hal-visimisi-isi">
        <div className="hal-visi">
          <p className="hal-eyebrow">Visi</p>
          <span aria-hidden="true" className="hal-visi-kutip">
            &ldquo;
          </span>
          <p className="hal-visi-teks">{p.visi || "Visi desa belum diisi."}</p>
        </div>
        <div className="hal-misi">
          <p className="hal-eyebrow">Misi</p>
          {p.misi.length ? (
            <ol>
              {p.misi.map((misi, i) => (
                <li key={`${i}-${misi.slice(0, 20)}`}>
                  <span aria-hidden="true" className="hal-misi-nomor">
                    {i + 1}
                  </span>
                  <span>{misi}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="hal-redup">Misi desa belum diisi.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProfilWilayah({
  p,
  varian,
  eyebrow = "Wilayah Desa",
  judul = "Letak dan pembagian wilayah",
}: {
  p: ThemeProfilData;
  varian: "dua" | "daftar" | "kartu";
  eyebrow?: string;
  judul?: string;
}) {
  const { wilayah } = p;
  const admin = [
    { label: "Kecamatan", nilai: wilayah.kecamatan },
    { label: "Kabupaten", nilai: wilayah.kabupaten },
    { label: "Provinsi", nilai: wilayah.provinsi },
  ];
  return (
    <section
      id="wilayah"
      aria-labelledby="judul-wilayah"
      className="hal-bagian hal-wilayah"
      data-varian={varian}
    >
      <Judul
        id="judul-wilayah"
        eyebrow={eyebrow}
        judul={judul}
        aksi={
          wilayah.mapUrl ? (
            <a
              href={wilayah.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hal-tautan"
            >
              <Ikon d={IKON.peta} className="hal-ikon-kecil" /> Buka di peta
              <span className="sr-only"> (tab baru)</span>
            </a>
          ) : null
        }
      />
      <div className="hal-wilayah-isi">
        <dl className="hal-panel hal-admin">
          {admin.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.nilai ?? "Belum tersedia"}</dd>
            </div>
          ))}
        </dl>
        <div className="hal-panel hal-dusun">
          <p className="hal-dusun-judul">
            {wilayah.dusun.length ? `${wilayah.dusun.length} dusun` : "Dusun"}
          </p>
          {wilayah.dusun.length ? (
            <ul>
              {wilayah.dusun.map((dusun) => (
                <li key={dusun}>{dusun}</li>
              ))}
            </ul>
          ) : (
            <p className="hal-redup">Data dusun belum diisi.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProfilPotensi({
  p,
  varian,
  eyebrow = "Potensi Desa",
  judul = "Kekayaan yang kami jaga",
}: {
  p: ThemeProfilData;
  varian: "kisi" | "daftar" | "ubin";
  eyebrow?: string;
  judul?: string;
}) {
  return (
    <section
      id="potensi"
      aria-labelledby="judul-potensi"
      className="hal-bagian hal-potensi"
      data-varian={varian}
    >
      <Judul
        id="judul-potensi"
        eyebrow={eyebrow}
        judul={judul}
        aksi={
          <Link href="/potensi" className="hal-tautan">
            Semua potensi <Panah />
          </Link>
        }
      />
      {p.potensi.length ? (
        <ul className="hal-potensi-daftar">
          {p.potensi.map((item, i) => (
            <li key={`${item.judul}-${i}`}>
              <span aria-hidden="true" className="hal-potensi-ikon">
                <Ikon d={IKON.daun} />
              </span>
              <div>
                <h3 className="hal-h3">{item.judul}</h3>
                {item.ringkasan ? <p className="hal-redup">{item.ringkasan}</p> : null}
                {item.lokasi ? (
                  <p className="hal-lokasi">
                    <Ikon d={IKON.lokasi} className="hal-ikon-kecil" /> {item.lokasi}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Potensi desa belum dicatat">
          Pemerintah desa akan menambahkan potensi unggulan di sini.
        </Kosong>
      )}
    </section>
  );
}

export function ProfilSarana({
  p,
  varian,
  eyebrow = "Sarana & Prasarana",
  judul = "Fasilitas untuk warga",
}: {
  p: ThemeProfilData;
  varian: "dua" | "tabel" | "chip";
  eyebrow?: string;
  judul?: string;
}) {
  return (
    <section
      id="sarana-prasarana"
      aria-labelledby="judul-sarana"
      className="hal-bagian hal-sarana"
      data-varian={varian}
    >
      <Judul id="judul-sarana" eyebrow={eyebrow} judul={judul} />
      {!p.sarana.length ? (
        <Kosong judul="Data sarana belum tersedia" />
      ) : varian === "tabel" ? (
        <div className="hal-tabel-wadah">
          <table className="hal-tabel">
            <caption className="sr-only">Daftar sarana dan prasarana desa</caption>
            <thead>
              <tr>
                <th scope="col">Fasilitas</th>
                <th scope="col">Keterangan</th>
                <th scope="col">Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {p.sarana.map((item, i) => (
                <tr key={`${item.nama}-${i}`}>
                  <th scope="row">{item.nama}</th>
                  <td>{item.keterangan ?? "—"}</td>
                  <td>{item.lokasi ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ul className="hal-sarana-daftar">
          {p.sarana.map((item, i) => (
            <li key={`${item.nama}-${i}`}>
              <span aria-hidden="true" className="hal-sarana-titik" />
              <div>
                <p className="hal-sarana-nama">{item.nama}</p>
                {item.keterangan || item.lokasi ? (
                  <p className="hal-redup">
                    {[item.keterangan, item.lokasi].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ProfilDataUmum({
  p,
  varian,
  eyebrow = "Data Umum",
  judul = "Desa dalam angka",
}: {
  p: ThemeProfilData;
  varian: "kartu" | "pita" | "besar";
  eyebrow?: string;
  judul?: string;
}) {
  return (
    <section
      id="data-umum"
      aria-labelledby="judul-data"
      className="hal-bagian hal-dataumum"
      data-varian={varian}
    >
      <Judul
        id="judul-data"
        eyebrow={eyebrow}
        judul={judul}
        aksi={
          <Link href="/statistik" className="hal-tautan">
            Statistik lengkap <Panah />
          </Link>
        }
      />
      <dl className="hal-angka">
        {[
          { label: "Penduduk", nilai: p.dataUmum.penduduk },
          { label: "Kepala keluarga", nilai: p.dataUmum.keluarga },
          { label: "Dusun", nilai: p.dataUmum.dusun },
        ].map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.nilai}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------ statistik */

export function StatCetak({ p }: { p: ThemeStatistikData }) {
  return p.aksiCetak ? <div className="hal-cetak print:hidden">{p.aksiCetak}</div> : null;
}

export function StatRingkas({
  p,
  varian,
  eyebrow = "Kependudukan",
  judul = "Warga desa dalam angka",
}: {
  p: ThemeStatistikData;
  varian: "kartu" | "pita" | "besar" | "daftar";
  eyebrow?: string;
  judul?: string;
}) {
  const { penduduk } = p;
  const laki = persen(penduduk.lakiLaki, penduduk.lakiLaki + penduduk.perempuan);
  const perempuan = penduduk.lakiLaki + penduduk.perempuan ? 100 - laki : 0;
  return (
    <section
      aria-labelledby="judul-penduduk"
      className="hal-bagian hal-ringkas"
      data-varian={varian}
    >
      <Judul id="judul-penduduk" eyebrow={eyebrow} judul={judul} />
      <dl className="hal-angka">
        {[
          { label: "Penduduk", nilai: penduduk.total },
          { label: "Kepala keluarga", nilai: penduduk.keluarga },
          { label: "Laki-laki", nilai: penduduk.lakiLaki },
          { label: "Perempuan", nilai: penduduk.perempuan },
        ].map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{angka(item.nilai)}</dd>
          </div>
        ))}
      </dl>
      <div className="hal-gender">
        <div className="hal-gender-label">
          <span>Laki-laki {laki}%</span>
          <span>Perempuan {perempuan}%</span>
        </div>
        <div
          role="img"
          aria-label={`Laki-laki ${laki} persen, perempuan ${perempuan} persen`}
          className="hal-gender-batang"
        >
          <span className="hal-gender-l" style={{ width: `${laki}%` }} />
          <span className="hal-gender-p" style={{ width: `${perempuan}%` }} />
        </div>
      </div>
    </section>
  );
}

export function StatAnggaran({
  p,
  varian,
  judul = "Anggaran desa",
}: {
  p: ThemeStatistikData;
  varian: "gelap" | "tabel" | "kartu";
  judul?: string;
}) {
  const { keuangan } = p;
  const baris = [
    { label: "Pendapatan", nilai: keuangan.pendapatan },
    { label: "Belanja", nilai: keuangan.belanja },
    { label: "Realisasi belanja", nilai: keuangan.realisasiBelanja },
  ];
  return (
    <section
      aria-labelledby="judul-anggaran"
      className="hal-panel hal-anggaran"
      data-varian={varian}
    >
      <p className="hal-eyebrow">APBDes {keuangan.tahun}</p>
      <h2 id="judul-anggaran" className="hal-h2">
        {judul}
      </h2>
      {keuangan.tersedia ? (
        <dl className="hal-anggaran-daftar">
          {baris.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.nilai}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="hal-redup">Ringkasan anggaran tahun ini belum diterbitkan.</p>
      )}
      <Link href="/transparansi/apbdes" className="hal-tautan print:hidden">
        Lihat transparansi anggaran <Panah />
      </Link>
    </section>
  );
}

export function StatBantuan({ p }: { p: ThemeStatistikData }) {
  return (
    <section aria-label="Program bantuan sosial" className="hal-panel hal-bantuan">
      <p className="hal-redup">Program bantuan sosial</p>
      <p className="hal-bantuan-angka">{angka(p.bantuan.program)}</p>
      <p>
        <strong>{angka(p.bantuan.peserta)}</strong> peserta penerima
      </p>
    </section>
  );
}

function siapkan(baris: ThemeBarisStatistik[], urutkan?: boolean) {
  return (urutkan ? [...baris].sort((a, b) => b.total - a.total) : baris)
    .filter((row) => row.label)
    .slice(0, 10);
}

function Grafik({
  judul,
  baris,
  varian,
  urutkan,
  warna,
}: {
  judul: string;
  baris: ThemeBarisStatistik[];
  varian: "batang" | "kolom" | "tabel";
  urutkan?: boolean;
  warna: 1 | 2 | 3;
}) {
  const data = siapkan(baris, urutkan);
  const maks = Math.max(1, ...data.map((row) => row.total));
  const total = data.reduce((sum, row) => sum + row.total, 0);
  return (
    <section
      aria-label={judul}
      className="hal-panel hal-grafik"
      data-varian={varian}
      data-warna={warna}
    >
      <h3 className="hal-h3">{judul}</h3>
      {!data.length || total <= 0 ? (
        <p className="hal-redup">Data belum tersedia.</p>
      ) : varian === "tabel" ? (
        <table className="hal-tabel">
          <caption className="sr-only">{judul}</caption>
          <tbody>
            {data.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{angka(row.total)}</td>
                <td>{persen(row.total, total)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ul className="hal-batang-daftar">
          {data.map((row) => (
            <li key={row.label}>
              <span className="hal-batang-label" title={row.label}>
                {row.label}
              </span>
              <strong className="hal-batang-nilai">{angka(row.total)}</strong>
              <span className="hal-batang-jalur" aria-hidden="true">
                <span
                  className="hal-batang-isi"
                  style={
                    varian === "kolom"
                      ? { height: `${Math.max(3, (row.total / maks) * 100)}%` }
                      : { width: `${Math.max(2, (row.total / maks) * 100)}%` }
                  }
                />
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function StatRincian({
  p,
  varian,
  eyebrow = "Rincian",
  judul = "Usia, pendidikan, dan pekerjaan",
}: {
  p: ThemeStatistikData;
  varian: "batang" | "kolom" | "tabel";
  eyebrow?: string;
  judul?: string;
}) {
  return (
    <section
      aria-labelledby="judul-rincian"
      className="hal-bagian hal-rincian"
      data-varian={varian}
    >
      <Judul id="judul-rincian" eyebrow={eyebrow} judul={judul} />
      <div className="hal-rincian-isi">
        <Grafik judul="Kelompok usia" baris={p.kelompokUsia} varian={varian} warna={1} />
        <Grafik judul="Pendidikan" baris={p.pendidikan} varian={varian} urutkan warna={2} />
        <Grafik judul="Pekerjaan" baris={p.pekerjaan} varian={varian} urutkan warna={3} />
      </div>
    </section>
  );
}

export function StatDusun({
  p,
  varian,
  eyebrow = "Per Dusun",
  judul = "Sebaran penduduk",
}: {
  p: ThemeStatistikData;
  varian: "tabel" | "kartu";
  eyebrow?: string;
  judul?: string;
}) {
  const maks = Math.max(1, ...p.perDusun.map((d) => d.total));
  return (
    <section aria-labelledby="judul-dusun" className="hal-bagian hal-perdusun" data-varian={varian}>
      <Judul id="judul-dusun" eyebrow={eyebrow} judul={judul} />
      {!p.perDusun.length ? (
        <Kosong judul="Data per dusun belum tersedia" />
      ) : varian === "kartu" ? (
        <ul className="hal-dusun-kartu">
          {p.perDusun.map((row) => (
            <li key={row.label} className="hal-panel">
              <p className="hal-dusun-nama">{row.label}</p>
              <p className="hal-dusun-total">{angka(row.total)}</p>
              <span className="hal-batang-jalur" aria-hidden="true">
                <span
                  className="hal-batang-isi"
                  style={{ width: `${(row.total / maks) * 100}%` }}
                />
              </span>
              <dl>
                <div>
                  <dt>Laki-laki</dt>
                  <dd>{angka(row.lakiLaki)}</dd>
                </div>
                <div>
                  <dt>Perempuan</dt>
                  <dd>{angka(row.perempuan)}</dd>
                </div>
                <div>
                  <dt>Keluarga</dt>
                  <dd>{angka(row.keluarga)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      ) : (
        <div className="hal-tabel-wadah">
          <table className="hal-tabel">
            <caption className="sr-only">Jumlah penduduk per dusun</caption>
            <thead>
              <tr>
                <th scope="col">Dusun</th>
                <th scope="col">Laki-laki</th>
                <th scope="col">Perempuan</th>
                <th scope="col">Keluarga</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {p.perDusun.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{angka(row.lakiLaki)}</td>
                  <td>{angka(row.perempuan)}</td>
                  <td>{angka(row.keluarga)}</td>
                  <td className="hal-tabel-total">{angka(row.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function StatPeta({
  p,
  varian,
  eyebrow = "Wilayah",
}: {
  p: ThemeStatistikData;
  varian: "samping" | "lebar";
  eyebrow?: string;
}) {
  if (!p.wilayah.length) return null;
  const peta = p.wilayah.filter((area) => area.pathD);
  return (
    <section aria-labelledby="judul-peta" className="hal-bagian hal-peta" data-varian={varian}>
      <Judul
        id="judul-peta"
        eyebrow={eyebrow}
        judul={`${angka(p.penduduk.areaGis)} area terpetakan`}
        aksi={
          <Link href="/wilayah" className="hal-tautan print:hidden">
            Wilayah desa <Panah />
          </Link>
        }
      />
      <div className="hal-panel hal-peta-isi">
        {peta.length ? (
          <svg
            viewBox="0 0 400 260"
            role="img"
            aria-label={`Peta ${peta.length} area wilayah desa`}
            className="hal-peta-svg"
          >
            {peta.map((area, i) => (
              <path
                key={`${area.nama}-${i}`}
                d={area.pathD ?? ""}
                className={`hal-peta-area hal-peta-${i % 4}`}
              >
                <title>{area.nama}</title>
              </path>
            ))}
          </svg>
        ) : (
          <p className="hal-redup">Batas area belum digambar di peta.</p>
        )}
        <ul className="hal-peta-legenda">
          {(peta.length ? peta : p.wilayah).map((area, i) => (
            <li key={`${area.nama}-${i}`}>
              <span aria-hidden="true" className={`hal-peta-kotak hal-peta-${i % 4}`} />
              {area.nama}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- galeri */

type Tipe = ThemeGaleriData["tipe"];

export function urlGaleri(tipe: Tipe, q: string, kategori: string) {
  const params = new URLSearchParams();
  if (tipe !== "semua") params.set("tipe", tipe);
  if (q) params.set("q", q);
  if (kategori) params.set("kategori", kategori);
  const query = params.toString();
  return query ? `/galeri?${query}` : "/galeri";
}

const TAB: { tipe: Tipe; label: string; ikon: string }[] = [
  { tipe: "semua", label: "Semua", ikon: IKON.semua },
  { tipe: "foto", label: "Foto", ikon: IKON.foto },
  { tipe: "album", label: "Album", ikon: IKON.album },
  { tipe: "video", label: "Video", ikon: IKON.video },
];

function kosongSemua(p: ThemeGaleriData) {
  return !p.album.length && !p.foto.length && !p.video.length;
}

export function ringkasGaleri(p: ThemeGaleriData) {
  return `${angka(p.album.length)} album · ${angka(p.totalFoto)} foto · ${angka(p.video.length)} video`;
}

export function GaleriTab({
  p,
  varian,
}: {
  p: ThemeGaleriData;
  varian: "segmen" | "garis" | "pil" | "samping";
}) {
  return (
    <nav aria-label="Jenis media" className="hal-tab" data-varian={varian}>
      <ul>
        {TAB.map((tab) => (
          <li key={tab.tipe}>
            <Link
              href={urlGaleri(tab.tipe, p.query, p.kategori)}
              aria-current={tab.tipe === p.tipe ? "page" : undefined}
              className="hal-pil"
            >
              <Ikon d={tab.ikon} className="hal-ikon-kecil" /> {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function GaleriCari({ p }: { p: ThemeGaleriData }) {
  return (
    <form action="/galeri" method="get" role="search" className="hal-cari hal-cari-kecil">
      {p.tipe !== "semua" ? <input type="hidden" name="tipe" value={p.tipe} /> : null}
      {p.kategori ? <input type="hidden" name="kategori" value={p.kategori} /> : null}
      <label htmlFor="cari-galeri" className="sr-only">
        Cari album
      </label>
      <Ikon d={IKON.cari} className="hal-cari-ikon" />
      <input
        id="cari-galeri"
        name="q"
        type="search"
        defaultValue={p.query}
        placeholder="Cari album"
        className="hal-input"
      />
      <button type="submit" className="hal-tombol">
        Cari
      </button>
    </form>
  );
}

export function GaleriKategori({
  p,
  varian,
}: {
  p: ThemeGaleriData;
  varian: "pil" | "daftar" | "tab";
}) {
  if (!p.kategoriDaftar.length) return null;
  const daftar = [
    { nama: "Semua kategori", jumlah: null as number | null, slug: "" },
    ...p.kategoriDaftar.map((k) => ({ ...k, slug: k.nama })),
  ];
  return (
    <nav aria-label="Kategori album" className="hal-kategori" data-varian={varian}>
      <ul>
        {daftar.map((k) => (
          <li key={k.slug || "semua"}>
            <Link
              href={urlGaleri(p.tipe, p.query, k.slug)}
              aria-current={k.slug === p.kategori ? "page" : undefined}
              className="hal-pil"
            >
              {k.nama}
              {k.jumlah !== null ? <span className="hal-pil-jumlah">{angka(k.jumlah)}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function GaleriKosong({ p }: { p: ThemeGaleriData }) {
  if (!kosongSemua(p)) return null;
  const adaFilter = Boolean(p.query || p.kategori);
  return (
    <Kosong judul={adaFilter ? "Tidak ada yang cocok" : "Galeri masih kosong"}>
      {adaFilter ? (
        <Link href="/galeri" className="hal-tautan">
          Lihat semua galeri
        </Link>
      ) : (
        "Dokumentasi kegiatan desa akan tampil di sini."
      )}
    </Kosong>
  );
}

function KartuAlbum({ album, foto }: { album: ThemeAlbumGaleri; foto: string }) {
  return (
    <Link href={`/galeri/${encodeURIComponent(album.slug)}`} className="hal-album">
      <span className="hal-album-foto">
        <Image
          src={album.sampulUrl ?? foto}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 700px) 100vw, 400px"
          className="object-cover"
        />
      </span>
      <span className="hal-album-isi">
        {album.kategori ? <span className="hal-label">{album.kategori}</span> : null}
        <strong className="hal-album-nama">{album.nama}</strong>
        <span className="hal-album-meta">
          {angka(album.jumlahFoto)} foto{album.tanggal ? ` · ${album.tanggal}` : ""}
        </span>
      </span>
    </Link>
  );
}

export function GaleriAlbum({
  p,
  foto,
  varian,
  eyebrow = "Album",
  judul = "Cerita dari kegiatan desa",
  batas = 6,
}: {
  p: ThemeGaleriData;
  foto: string;
  varian: "overlay" | "polaroid" | "daftar" | "bingkai" | "lebar";
  eyebrow?: string;
  judul?: string;
  batas?: number;
}) {
  const semua = p.tipe === "semua";
  const tampil = (semua && p.album.length > 0) || p.tipe === "album";
  if (!tampil || kosongSemua(p)) return null;
  const daftar = semua ? p.album.slice(0, batas) : p.album;
  return (
    <section
      aria-labelledby="judul-album"
      className="hal-bagian hal-galeri-album"
      data-varian={varian}
    >
      <Judul
        id="judul-album"
        eyebrow={eyebrow}
        judul={judul}
        aksi={
          semua && p.album.length > daftar.length ? (
            <Link href={urlGaleri("album", p.query, p.kategori)} className="hal-tautan">
              Semua album <Panah />
            </Link>
          ) : null
        }
      />
      {daftar.length ? (
        <ul className="hal-album-daftar">
          {daftar.map((album) => (
            <li key={album.id}>
              <KartuAlbum album={album} foto={foto} />
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Belum ada album" />
      )}
    </section>
  );
}

export function GaleriFoto({
  p,
  foto,
  varian,
  eyebrow = "Foto",
  judul = "Momen terbaru",
}: {
  p: ThemeGaleriData;
  foto: string;
  varian: "mozaik" | "kisi" | "pita" | "kontak" | "besar";
  eyebrow?: string;
  judul?: string;
}) {
  const tampil = (p.tipe === "semua" && p.foto.length > 0) || p.tipe === "foto";
  if (!tampil || kosongSemua(p)) return null;
  return (
    <section
      aria-labelledby="judul-foto"
      className="hal-bagian hal-galeri-foto"
      data-varian={varian}
    >
      <Judul id="judul-foto" eyebrow={eyebrow} judul={judul} />
      {p.foto.length ? (
        <ul className="hal-foto-daftar">
          {p.foto.map((f) => (
            <li key={f.id}>
              <Link href={`/galeri/${encodeURIComponent(f.albumSlug)}`} className="hal-foto">
                <span className="hal-foto-gambar">
                  <Image
                    src={f.url ?? foto}
                    alt={f.judul}
                    fill
                    unoptimized
                    sizes="(max-width: 600px) 50vw, 300px"
                    className="object-cover"
                  />
                </span>
                <span className="hal-foto-isi">
                  <span className="hal-foto-judul">{f.judul}</span>
                  <span className="hal-foto-album">{f.albumNama}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Belum ada foto" />
      )}
    </section>
  );
}

export function GaleriVideo({
  p,
  varian,
  eyebrow = "Video",
  judul = "Tonton kabar desa",
}: {
  p: ThemeGaleriData;
  varian: "kisi" | "daftar";
  eyebrow?: string;
  judul?: string;
}) {
  const tampil = (p.tipe === "semua" && p.video.length > 0) || p.tipe === "video";
  if (!tampil || kosongSemua(p)) return null;
  return (
    <section
      aria-labelledby="judul-video"
      className="hal-bagian hal-galeri-video"
      data-varian={varian}
    >
      <Judul id="judul-video" eyebrow={eyebrow} judul={judul} />
      {p.video.length ? (
        <ul className="hal-video-daftar">
          {p.video.map((video) => (
            <li key={video.id} className="hal-panel">
              <iframe
                src={video.url}
                title={video.judul}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="hal-video"
              />
              <div className="hal-video-isi">
                <h3 className="hal-h3">{video.judul}</h3>
                {video.keterangan || video.tanggal ? (
                  <p className="hal-redup">
                    {[video.tanggal, video.keterangan].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Belum ada video" />
      )}
    </section>
  );
}

export function AlbumIsi({
  p,
  foto,
  varian,
}: {
  p: ThemeAlbumDetailData;
  foto: string;
  varian: "mozaik" | "kisi" | "cerita" | "kontak";
}) {
  const { album } = p;
  return (
    <>
      <div className="hal-album-bar">
        <p>
          <strong>{angka(p.foto.length)}</strong> foto dalam album ini
        </p>
        <Link href="/galeri" className="hal-tautan">
          <span aria-hidden="true">←</span> Kembali ke galeri
        </Link>
      </div>
      {p.foto.length ? (
        <ul className="hal-albumfoto-daftar" data-varian={varian}>
          {p.foto.map((f) => (
            <li key={f.id}>
              <figure className="hal-albumfoto">
                <a
                  href={f.url ?? foto}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hal-foto-gambar"
                >
                  <Image
                    src={f.url ?? foto}
                    alt={f.judul ?? album.nama}
                    fill
                    unoptimized
                    sizes="(max-width: 520px) 100vw, 400px"
                    className="object-cover"
                  />
                  <span className="sr-only">Buka foto ukuran penuh (tab baru)</span>
                </a>
                {f.judul || f.keterangan ? (
                  <figcaption>
                    {f.judul ? <strong>{f.judul}</strong> : null}
                    {f.keterangan ? <span>{f.keterangan}</span> : null}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Album ini belum berisi foto" />
      )}
    </>
  );
}

export function jejakAlbum(p: ThemeAlbumDetailData) {
  return [
    { href: "/", label: "Beranda" },
    { href: "/galeri", label: "Galeri" },
    { label: p.album.nama },
  ];
}

export function eyebrowAlbum(p: ThemeAlbumDetailData) {
  return [p.album.kategori, p.album.tanggal].filter(Boolean).join(" · ") || "Album";
}
