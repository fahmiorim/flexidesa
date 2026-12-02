import Image from "next/image";
import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `senja@1.0.0`.
 *
 * Alur halaman: pusat layanan berbentuk bento di atas kanvas krem hangat,
 * deret angka desa + panel IDM senja, muka kabar (berita utama, indeks
 * berita, pengumuman), sambutan sebagai kutipan hangat, profil dengan pita
 * foto, lalu galeri kegiatan. Seluruh angka, judul, tanggal, kutipan, dan
 * tautan berasal dari `ThemeBerandaData` yang dihitung halaman dari use case
 * publik — paket tidak menambah data contoh.
 */
const LAYANAN = [
  {
    href: "/layanan/surat",
    ikon: "✉",
    label: "Pengajuan Surat Online",
    teks: "Ajukan surat keterangan usaha, domisili, dan keterangan tidak mampu tanpa antre.",
    sorot: true,
  },
  {
    href: "/pengaduan/lacak",
    ikon: "⌕",
    label: "Lacak Permohonan",
    teks: "Pantau progres berkas yang sudah diajukan melalui nomor resi.",
  },
  {
    href: "/pengaduan/baru",
    ikon: "✦",
    label: "Lapor & Aspirasi Warga",
    teks: "Sampaikan keluhan infrastruktur, irigasi, atau usulan pembangunan dusun.",
  },
  {
    href: "/transparansi/apbdes",
    ikon: "▤",
    label: "Transparansi APBDes",
    teks: "Pendapatan, belanja, dan realisasi anggaran desa tahun berjalan.",
  },
  {
    href: "/statistik",
    ikon: "▦",
    label: "Statistik & Demografi",
    teks: "Data kependudukan terpadu sebagai dasar perencanaan desa.",
  },
  {
    href: "/galeri",
    ikon: "▣",
    label: "Galeri Kegiatan",
    teks: "Dokumentasi kegiatan pemerintahan, pembangunan, dan potensi desa.",
  },
];

/** Skor IDM 0..1 → lebar bar 0..100; nilai tak terbaca tidak dipaksa jadi nol. */
function persen(skor: string | null): number | null {
  if (skor === null) return null;
  const nilai = Number(skor);
  if (!Number.isFinite(nilai)) return null;
  return Math.max(0, Math.min(100, Math.round(nilai * 100)));
}

const RUBRIK = "m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-(--sj-oranye)";
const JUDUL_BAGIAN =
  "m-0 font-(--sj-kepala) text-[28px] leading-[1.2] font-bold text-(--sj-teks) text-balance";
const TAUTAN_BAGIAN =
  "font-semibold whitespace-nowrap text-(--sj-oranye) no-underline hover:underline";
const IKON_LAYANAN =
  "grid size-12 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#ffedd5,#fed7aa)] text-[22px] text-(--sj-oranye)";
const IKON_LAYANAN_UTAMA =
  "grid size-12 place-items-center rounded-[14px] bg-[linear-gradient(135deg,var(--sj-tombol),color-mix(in_srgb,var(--sj-senja)_55%,var(--sj-gelap)))] text-[22px] text-[#fff7ed]";

export function BerandaSenja({
  villageName,
  location,
  statistik,
  idm,
  berita,
  pengumuman,
  sambutan,
  profil,
  galeri,
}: ThemeBerandaData) {
  const utama = berita[0] ?? null;
  const lain = berita.slice(1, 5);
  const skorIdm = persen(idm.skor);

  return (
    <div className="flex flex-col gap-10 pt-2" data-native="senja">
      {/* Pusat layanan berbentuk bento. */}
      <section className="flex flex-col gap-5" id="layanan-mandiri" aria-labelledby="senja-layanan">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={RUBRIK}>Pelayanan publik digital</p>
            <h2 id="senja-layanan" className={JUDUL_BAGIAN}>
              Layanan warga, satu pintu
            </h2>
          </div>
          <p className="m-0 max-w-[420px] text-[15px] leading-[1.6] text-(--sj-redup)">
            Urus surat, lacak berkas, dan pantau anggaran desa tanpa harus datang ke kantor.
          </p>
        </header>

        <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {LAYANAN.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col gap-2.5 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] text-(--sj-teks) no-underline shadow-(--sj-bayang) transition duration-150 hover:-translate-y-[2px] hover:border-(--sj-amber) hover:shadow-[0_12px_28px_rgba(124,45,18,0.12)]"
            >
              <span className={index === 0 ? IKON_LAYANAN_UTAMA : IKON_LAYANAN} aria-hidden="true">
                {item.ikon}
              </span>
              <span className="flex flex-wrap items-center gap-2 font-(--sj-kepala) text-[18px] font-bold">
                {item.label}
                {item.sorot ? (
                  <i className="rounded-full bg-[color-mix(in_srgb,var(--sj-amber)_70%,#fde68a)] px-[9px] py-[3px] text-[11px] font-bold uppercase not-italic tracking-[0.06em] text-[#431407]">
                    Utama
                  </i>
                ) : null}
              </span>
              <span className="text-[14px] leading-[1.6] text-(--sj-redup)">{item.teks}</span>
              <span className="mt-auto text-[14px] font-semibold text-(--sj-oranye)">
                Buka layanan <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Angka desa + panel IDM. */}
      <section className="flex flex-col gap-5" id="angka-desa" aria-labelledby="senja-statistik">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={RUBRIK}>Data desa</p>
            <h2 id="senja-statistik" className={JUDUL_BAGIAN}>
              Desa dalam angka
            </h2>
          </div>
          <p className="m-0 max-w-[420px] text-[15px] leading-[1.6] text-(--sj-redup)">
            {location ? `${location} · ` : ""}Data kependudukan dan pembangunan yang diperbarui
            berkala.
          </p>
        </header>

        <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          <div className="flex flex-col gap-1.5 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] text-(--sj-teks)">
            <span
              className="grid size-10 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--sj-amber)_16%,var(--sj-krem))] text-[19px] text-(--sj-oranye)"
              aria-hidden="true"
            >
              ◉
            </span>
            <strong className="font-(--sj-kepala) text-[34px] leading-[1.1]">
              {formatNumber(statistik.penduduk)}
            </strong>
            <span className="text-[13px] text-(--sj-redup)">Jiwa penduduk</span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] text-(--sj-teks)">
            <span
              className="grid size-10 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--sj-amber)_16%,var(--sj-krem))] text-[19px] text-(--sj-oranye)"
              aria-hidden="true"
            >
              ⌂
            </span>
            <strong className="font-(--sj-kepala) text-[34px] leading-[1.1]">
              {formatNumber(statistik.keluarga)}
            </strong>
            <span className="text-[13px] text-(--sj-redup)">Kepala keluarga</span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] text-(--sj-teks)">
            <span
              className="grid size-10 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--sj-amber)_16%,var(--sj-krem))] text-[19px] text-(--sj-oranye)"
              aria-hidden="true"
            >
              ▦
            </span>
            <strong className="font-(--sj-kepala) text-[34px] leading-[1.1]">
              {formatNumber(statistik.dusun)}
            </strong>
            <span className="text-[13px] text-(--sj-redup)">Dusun administratif</span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[22px] text-(--sj-teks)">
            <span
              className="grid size-10 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--sj-amber)_16%,var(--sj-krem))] text-[19px] text-(--sj-oranye)"
              aria-hidden="true"
            >
              ✓
            </span>
            <strong className="font-(--sj-kepala) text-[34px] leading-[1.1]">
              {formatNumber(statistik.wargaTerdata)}
            </strong>
            <span className="text-[13px] text-(--sj-redup)">Warga terdata</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-7 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-[26px] shadow-(--sj-bayang) max-[900px]:grid-cols-1">
          <div className="flex flex-col gap-[14px]">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className={RUBRIK}>Indeks Desa Membangun</span>
              <span className="rounded-full bg-[#ffedd5] px-3 py-[5px] text-[13px] font-bold text-[#9a3412]">
                {idm.status ?? "Belum ditetapkan"}
              </span>
            </div>
            <div className="flex items-baseline gap-3">
              <strong className="font-(--sj-kepala) text-[40px] leading-none">
                {idm.skor ?? "—"}
              </strong>
              <span className="text-[14px] text-(--sj-redup)">Tahun {idm.tahun}</span>
            </div>
            {skorIdm !== null ? (
              <div
                className="h-[10px] overflow-hidden rounded-full bg-[#ffedd5]"
                role="img"
                aria-label={`Skor IDM ${skorIdm} persen`}
              >
                <i
                  className="block h-full rounded-full bg-[linear-gradient(90deg,var(--sj-oranye),var(--sj-amber))]"
                  style={{ width: `${skorIdm}%` }}
                />
              </div>
            ) : null}
          </div>
          <ul className="m-0 flex list-none flex-col justify-center gap-3 p-0">
            {idm.dimensi.map((dimensi) => {
              const lebar = persen(dimensi.skor);
              return (
                <li
                  key={dimensi.label}
                  className="grid grid-cols-[1fr_140px_44px] items-center gap-3 text-[14px] max-[620px]:grid-cols-[1fr_90px_40px]"
                >
                  <span>{dimensi.label}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-[#ffedd5]">
                    <i
                      className="block h-full rounded-full bg-(--sj-senja)"
                      style={{ width: `${lebar ?? 0}%` }}
                    />
                  </span>
                  <strong>{dimensi.skor}</strong>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Kabar desa: berita utama, indeks berita, pengumuman. */}
      <section className="flex flex-col gap-5" id="kabar-desa" aria-labelledby="senja-berita">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={RUBRIK}>Kabar desa</p>
            <h2 id="senja-berita" className={JUDUL_BAGIAN}>
              Berita & pengumuman terbaru
            </h2>
          </div>
          <Link className={TAUTAN_BAGIAN} href="/berita">
            Semua berita <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start gap-6 max-[900px]:grid-cols-1">
          {utama ? (
            <article className="overflow-hidden rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) shadow-(--sj-bayang)">
              {utama.gambarUrl ? (
                <Link
                  className="relative block aspect-[16/9] overflow-hidden"
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  aria-label={utama.judul}
                >
                  <Image
                    src={utama.gambarUrl}
                    alt=""
                    fill
                    unoptimized
                    sizes="640px"
                    className="object-cover"
                  />
                </Link>
              ) : null}
              <div className="flex flex-col gap-2 p-[22px]">
                <time
                  dateTime={utama.tanggal}
                  className="text-[13px] font-semibold text-(--sj-oranye)"
                >
                  {utama.tanggal}
                </time>
                <h3 className="m-0 font-(--sj-kepala) text-[22px] leading-[1.3] text-balance">
                  <Link
                    href={`/berita/${encodeURIComponent(utama.slug)}`}
                    className="text-(--sj-teks) no-underline hover:text-(--sj-oranye)"
                  >
                    {utama.judul}
                  </Link>
                </h3>
                <Link
                  className="font-semibold text-(--sj-oranye) no-underline"
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                >
                  Baca selengkapnya <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ) : (
            <p className="p-6 text-(--sj-redup)">Belum ada berita yang diterbitkan.</p>
          )}

          <div className="flex flex-col gap-5">
            <ul className="m-0 flex list-none flex-col p-0">
              {lain.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 border-b border-b-(--sj-garis) py-[14px] first:pt-0"
                >
                  <time
                    dateTime={item.tanggal}
                    className="text-[13px] font-semibold text-(--sj-oranye)"
                  >
                    {item.tanggal}
                  </time>
                  <Link
                    href={`/berita/${encodeURIComponent(item.slug)}`}
                    className="font-semibold leading-[1.45] text-(--sj-teks) no-underline hover:text-(--sj-oranye)"
                  >
                    {item.judul}
                  </Link>
                </li>
              ))}
              {lain.length === 0 && utama ? (
                <li className="p-6 text-(--sj-redup)">Belum ada berita lain.</li>
              ) : null}
            </ul>

            {pengumuman.length > 0 ? (
              <aside
                className="rounded-(--sj-radius) border border-(--sj-garis) border-l-4 border-l-(--sj-amber) bg-(--sj-permukaan) p-5"
                aria-label="Pengumuman desa"
              >
                <strong className="mb-[10px] block font-(--sj-kepala) text-[17px]">
                  Pengumuman
                </strong>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {pengumuman.map((item) => (
                    <li key={item.id} className="flex flex-col gap-0.5 text-[14px]">
                      <Link
                        href={item.href}
                        className="font-semibold text-[#7c2d12] no-underline hover:underline"
                      >
                        {item.nama}
                      </Link>
                      {item.keterangan ? <span>{item.keterangan}</span> : null}
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </div>
        </div>
      </section>

      {/* Sambutan kepala desa. */}
      <section className="flex flex-col gap-5" id="sambutan" aria-labelledby="senja-sambutan">
        <blockquote className="relative m-0 rounded-r-(--sj-radius) border border-(--sj-garis) border-l-[6px] border-l-(--sj-amber) bg-(--sj-permukaan) px-9 py-8 max-[620px]:px-5 max-[620px]:py-6">
          <p className={RUBRIK}>Sambutan kepala desa</p>
          <p className="mt-3 mb-5 font-(--sj-kepala) text-[21px] italic leading-[1.6] max-[620px]:text-[18px]">
            {sambutan.teks}
          </p>
          <footer className="flex items-center gap-3">
            {sambutan.fotoUrl ? (
              <span className="relative block size-14 overflow-hidden rounded-full">
                <Image
                  src={sambutan.fotoUrl}
                  alt={sambutan.nama ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-cover"
                />
              </span>
            ) : null}
            <span className="flex flex-col gap-0.5">
              <strong className="block text-[15px]">{sambutan.nama ?? "Pemerintah Desa"}</strong>
              {sambutan.jabatan ? (
                <small className="text-[13px] text-(--sj-redup)">{sambutan.jabatan}</small>
              ) : null}
            </span>
          </footer>
        </blockquote>
      </section>

      {/* Profil desa singkat. */}
      <section className="flex flex-col gap-5" id="profil-singkat" aria-labelledby="senja-profil">
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-8 rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-7 shadow-(--sj-bayang) max-[900px]:grid-cols-1">
          {profil.gambarUrl ? (
            <span className="relative block aspect-[4/3] overflow-hidden rounded-[calc(var(--sj-radius)-6px)]">
              <Image
                src={profil.gambarUrl}
                alt={villageName ?? "Profil desa"}
                fill
                unoptimized
                sizes="520px"
                className="object-cover"
              />
            </span>
          ) : null}
          <div className="flex flex-col gap-3">
            <p className={RUBRIK}>Tentang desa</p>
            <h2 id="senja-profil" className={JUDUL_BAGIAN}>
              {villageName ?? "Desa kami"}
            </h2>
            <p className="m-0 leading-[1.7] text-(--sj-redup)">{profil.teks}</p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              {profil.tautan.map((tautan) => (
                <Link
                  key={tautan.href}
                  href={tautan.href}
                  className="flex flex-col gap-0.5 rounded-[12px] border border-(--sj-garis) bg-(--sj-krem) px-4 py-3 text-(--sj-teks) no-underline hover:border-(--sj-amber)"
                >
                  <strong className="text-[14px] text-(--sj-oranye)">{tautan.label}</strong>
                  <span className="text-[13px] text-(--sj-redup)">{tautan.deskripsi}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galeri kegiatan. */}
      {galeri.foto.length > 0 ? (
        <section className="flex flex-col gap-5" id="galeri-singkat" aria-labelledby="senja-galeri">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={RUBRIK}>Dokumentasi</p>
              <h2 id="senja-galeri" className={JUDUL_BAGIAN}>
                Galeri kegiatan desa
              </h2>
            </div>
            <Link className={TAUTAN_BAGIAN} href="/galeri">
              Lihat galeri <span aria-hidden="true">→</span>
            </Link>
          </header>
          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
            {galeri.foto.slice(0, 4).map((foto) => (
              <Link
                key={foto.id}
                className="relative block aspect-[4/3] overflow-hidden rounded-(--sj-radius) text-[#fff7ed] no-underline"
                href={
                  galeri.albumSlug ? `/galeri/${encodeURIComponent(galeri.albumSlug)}` : "/galeri"
                }
              >
                <Image
                  src={foto.url}
                  alt={foto.judul}
                  fill
                  unoptimized
                  sizes="300px"
                  className="object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(67,20,7,0.85),transparent)] px-[14px] pt-6 pb-3 text-[14px] font-semibold">
                  {foto.judul}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
