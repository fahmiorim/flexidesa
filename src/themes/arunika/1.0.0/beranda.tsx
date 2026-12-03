import Image from "next/image";
import Link from "next/link";

import { inisialNama } from "@/lib/utils";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `arunika@1.0.0` — pilot rombak total tema.
 *
 * Arah Arunika (modern profesional): kartu putih bersih, bayangan lembut,
 * garis rambut, grid simetris, whitespace lega, primer ungu + aksen amber.
 * Susunan: layanan, sambutan + statistik, berita + pengumuman, profil,
 * galeri, tautan resmi. Kolom kanan sambutan selalu terisi: statistik bila
 * ada metrik, bila tidak panel kepala desa — sambutan tidak pernah meregang
 * sendiri. Kartu berita utama memakai rasio 4:3 dengan judul samping
 * dipotong dua baris.
 *
 * Model konten tiga lapis: Lapis 1 (identitas, profil, struktur, info
 * layanan, kontak, tautan) selalu tampil; Lapis 2 (berita, pengumuman,
 * galeri, statistik, IDM) hanya tampil bila ada isi — seksinya hilang
 * sepenuhnya bila kosong, tanpa kotak "Belum ada…", tanpa angka 0, tanpa
 * "Belum ditetapkan"; Lapis 3 CTA surat adaptif — tombol online hanya bila
 * desa melayani surat mandiri, bila tidak slot yang sama menjadi kartu info
 * layanan surat (jenis, syarat lampiran, jam layanan).
 * Semua angka, judul, tanggal, dan tautan berasal dari `ThemeBerandaData`
 * yang dihitung halaman dari use case publik.
 */

const KARTU =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] p-5 max-[620px]:p-4";
const KARTU_SURAT =
  "grid content-start gap-1 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_35%,transparent)] bg-[linear-gradient(120deg,color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface)),var(--public-surface))] p-4 shadow-[0_6px_20px_rgba(0,0,0,0.05)]";
const KARTU_LAYANAN =
  "grid content-start gap-1 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-transform duration-150 hover:-translate-y-0.5";
const EYEBROW =
  "m-0 text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--public-primary)";
const JUDUL_SEKSI =
  "m-0 mt-1 font-(--public-heading-font) text-[20px] font-[850] leading-[1.2] tracking-[-0.03em] max-[620px]:text-[17px]";
const TAUTAN_KEPALA =
  "whitespace-nowrap text-[11px] font-extrabold text-(--public-primary) hover:underline";
const LAYANAN = [
  { href: "/kontak", ikon: "◉", label: "Pengaduan", keterangan: "Sampaikan aspirasi dan keluhan" },
  {
    href: "/statistik",
    ikon: "▥",
    label: "Data Desa",
    keterangan: "Data kependudukan dan potensi desa",
  },
  {
    href: "/transparansi/apbdes",
    ikon: "▱",
    label: "APBDes",
    keterangan: "Transparansi anggaran desa",
  },
  {
    href: "/agenda",
    ikon: "▦",
    label: "Jadwal Kegiatan",
    keterangan: "Agenda dan kegiatan pemerintah desa",
  },
  { href: "/layanan", ikon: "♧", label: "Layanan Lainnya", keterangan: "Lihat semua layanan desa" },
];
const TAUTAN = [
  { href: "https://batubarakab.go.id", label: "Kabupaten Batu Bara", domain: "batubarakab.go.id" },
  { href: "https://kemendesa.go.id", label: "Kementerian Desa", domain: "kemendesa.go.id" },
  { href: "https://sdgs.kemendesa.go.id", label: "SDGs Desa", domain: "sdgs.kemendesa.go.id" },
];

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}

export function BerandaArunika({
  villageName,
  location,
  layananSurat,
  statistik,
  idm,
  berita,
  pengumuman,
  sambutan,
  profil,
  galeri,
}: ThemeBerandaData) {
  const utama = berita[0] ?? null;
  const lain = berita.slice(1, 6);
  const suratOnline = layananSurat === undefined || layananSurat.online;
  const jenisSurat = layananSurat?.jenisSurat ?? [];
  const jenisTampil = jenisSurat.slice(0, 3);
  const sisaJenis = jenisSurat.length - jenisTampil.length;
  const adaStatistik =
    statistik.penduduk > 0 ||
    statistik.keluarga > 0 ||
    statistik.dusun > 0 ||
    statistik.wargaTerdata > 0;
  const adaIdm = idm.skor !== null;
  const adaBerita = berita.length > 0;
  const adaPengumuman = pengumuman.length > 0;
  const adaGaleri = galeri.foto.length > 0 && galeri.albumSlug !== null;

  return (
    <div
      className="mx-auto flex w-[min(1240px,calc(100%-40px))] flex-col gap-5 pt-6 pb-12 max-[700px]:w-[calc(100%-32px)]"
      data-native="arunika"
    >
      {/* Layanan warga (Lapis 1 + CTA surat adaptif Lapis 3). */}
      <section aria-labelledby="arunika-layanan">
        <header className="mb-3 flex items-end justify-between gap-4">
          <div>
            <p className={EYEBROW}>Layanan</p>
            <h2 id="arunika-layanan" className={JUDUL_SEKSI}>
              Layanan Warga
            </h2>
          </div>
          <Link href="/layanan" className={TAUTAN_KEPALA}>
            Semua Layanan →
          </Link>
        </header>
        <div className="grid grid-cols-3 gap-3 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {suratOnline ? (
            <Link href="/layanan/surat" className={KARTU_SURAT}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-(--public-primary) text-[20px] text-white">
                ▤
              </span>
              <strong className="mt-1 text-[15px] font-[850]">Pengajuan Surat</strong>
              <small className="text-[12px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                {jenisSurat.length
                  ? `${jenisSurat.length} jenis surat tersedia online`
                  : "Layanan administrasi surat menyurat"}
                {layananSurat?.jamLayanan ? ` · ${layananSurat.jamLayanan}` : ""}
              </small>
              <span className="mt-1 text-[12px] font-extrabold text-(--public-primary)">
                Ajukan Surat Online →
              </span>
            </Link>
          ) : (
            <div className={KARTU_SURAT}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-(--public-primary) text-[20px] text-white">
                ▤
              </span>
              <strong className="mt-1 text-[15px] font-[850]">Layanan Surat di Kantor Desa</strong>
              <small className="text-[12px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Surat dilayani langsung di kantor desa
                {layananSurat?.jamLayanan ? ` · ${layananSurat.jamLayanan}` : ""}.
              </small>
              {jenisTampil.length ? (
                <ul className="m-0 grid list-none gap-1 p-0 text-[12px] leading-[1.5]">
                  {jenisTampil.map((item) => (
                    <li key={item.nama}>
                      {item.nama}
                      {item.lampiran.length
                        ? ` — syarat: ${item.lampiran.slice(0, 2).join(", ")}${item.lampiran.length > 2 ? ` +${item.lampiran.length - 2} lagi` : ""}`
                        : ""}
                    </li>
                  ))}
                  {sisaJenis > 0 ? <li>+{sisaJenis} jenis surat lainnya</li> : null}
                </ul>
              ) : null}
              <Link
                href="/layanan"
                className="mt-1 text-[12px] font-extrabold text-(--public-primary) hover:underline"
              >
                Lihat Layanan →
              </Link>
            </div>
          )}
          {LAYANAN.map((item) => (
            <Link key={item.href} href={item.href} className={KARTU_LAYANAN}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[20px] text-(--public-primary)">
                {item.ikon}
              </span>
              <strong className="mt-1 text-[15px] font-[850]">{item.label}</strong>
              <small className="text-[12px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                {item.keterangan}
              </small>
            </Link>
          ))}
        </div>
      </section>

      {/* Sambutan + kolom kanan: statistik bila ada metrik, bila tidak panel
          kepala desa — sambutan tidak pernah meregang sendiri selebar penuh. */}
      <section
        className="grid grid-cols-[1.25fr_0.9fr] items-stretch gap-4 max-[900px]:grid-cols-1"
        aria-labelledby="arunika-sambutan"
      >
        <article className={KARTU}>
          <p className={EYEBROW}>Sambutan</p>
          <h2 id="arunika-sambutan" className={JUDUL_SEKSI}>
            Dari Kepala Desa
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.7] whitespace-pre-line">{sambutan.teks}</p>
          {adaStatistik ? (
            <div className="mt-4 flex items-center gap-3 border-t border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pt-4">
              {sambutan.fotoUrl ? (
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={sambutan.fotoUrl}
                    alt={sambutan.nama ?? "Kepala desa"}
                    fill
                    unoptimized
                    sizes="64px"
                    className="object-cover"
                  />
                </span>
              ) : (
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-(--public-accent) text-[18px] font-extrabold text-black/85"
                  aria-hidden="true"
                >
                  {inisialNama(sambutan.nama ?? villageName)}
                </span>
              )}
              <span className="grid gap-0.5">
                <strong className="text-[14px]">{sambutan.nama ?? "Kepala Desa"}</strong>
                <small className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  {sambutan.jabatan ?? "Kepala Desa"}
                </small>
              </span>
            </div>
          ) : null}
        </article>
        {adaStatistik ? (
          <article className={KARTU} aria-labelledby="arunika-statistik">
            <div className="flex items-center justify-between gap-2.5">
              <div>
                <p className={EYEBROW}>Data</p>
                <h2 id="arunika-statistik" className={JUDUL_SEKSI}>
                  Statistik Desa
                </h2>
              </div>
              <Link href="/statistik" className={TAUTAN_KEPALA}>
                Lihat Detail →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="grid gap-1 rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-3">
                <strong className="text-[22px] font-black leading-none">
                  {angka(statistik.penduduk)}
                </strong>
                <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Jumlah Penduduk
                </small>
              </div>
              <div className="grid gap-1 rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-3">
                <strong className="text-[22px] font-black leading-none">
                  {angka(statistik.keluarga)}
                </strong>
                <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Kepala Keluarga
                </small>
              </div>
              <div className="grid gap-1 rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-3">
                <strong className="text-[22px] font-black leading-none">
                  {angka(statistik.dusun)}
                </strong>
                <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Dusun
                </small>
              </div>
              <div className="grid gap-1 rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-3">
                <strong className="text-[22px] font-black leading-none">
                  {angka(statistik.wargaTerdata)}
                </strong>
                <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Warga Terdata
                </small>
              </div>
              {adaIdm ? (
                <Link
                  href="/desa/status-des"
                  className="col-span-2 grid gap-1 rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_35%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-3"
                >
                  <span className="flex items-baseline gap-2">
                    <strong className="text-[22px] font-black leading-none text-(--public-primary)">
                      {idm.skor}
                    </strong>
                    <small className="text-[11px] font-bold">
                      Skor IDM {idm.tahun}
                      {idm.status ? ` · ${idm.status}` : ""}
                    </small>
                  </span>
                  <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    Indeks Desa Membangun — lihat rincian dimensi →
                  </small>
                </Link>
              ) : null}
            </div>
          </article>
        ) : null}
        {adaStatistik ? null : (
          <article className={KARTU} aria-labelledby="arunika-kepala-desa">
            <p className={EYEBROW}>Pemerintah Desa</p>
            <h2 id="arunika-kepala-desa" className={JUDUL_SEKSI}>
              Kepala Desa
            </h2>
            <div className="mt-4 flex items-center gap-4">
              {sambutan.fotoUrl ? (
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)]">
                  <Image
                    src={sambutan.fotoUrl}
                    alt={sambutan.nama ?? "Kepala desa"}
                    fill
                    unoptimized
                    sizes="96px"
                    className="object-cover"
                  />
                </span>
              ) : (
                <span
                  className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-(--public-accent) text-[28px] font-extrabold text-black/85"
                  aria-hidden="true"
                >
                  {inisialNama(sambutan.nama ?? villageName)}
                </span>
              )}
              <span className="grid min-w-0 gap-0.5">
                <strong className="text-[18px] leading-[1.25]">
                  {sambutan.nama ?? "Kepala Desa"}
                </strong>
                <small className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  {sambutan.jabatan ?? "Kepala Desa"}
                </small>
                {location ? (
                  <small className="text-[12px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    {location}
                  </small>
                ) : null}
              </span>
            </div>
            {layananSurat?.jamLayanan ? (
              <p className="mt-4 mb-0 text-[12px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Jam layanan {layananSurat.jamLayanan}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pt-4 text-[14px]">
              <Link
                href="/profil"
                className="font-semibold text-(--public-primary) no-underline hover:underline"
              >
                Profil lengkap <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/pemerintahan"
                className="font-semibold text-(--public-primary) no-underline hover:underline"
              >
                Struktur perangkat
              </Link>
            </div>
          </article>
        )}
      </section>

      {/* Berita + pengumuman (keduanya hilang bila kosong). */}
      {adaBerita || adaPengumuman ? (
        <section
          className={
            adaBerita && adaPengumuman
              ? "grid grid-cols-[1.65fr_1fr] items-start gap-4 max-[900px]:grid-cols-1"
              : "grid grid-cols-1 gap-4"
          }
          aria-labelledby="arunika-berita"
        >
          {adaBerita && utama ? (
            <article className={KARTU}>
              <div className="flex items-center justify-between gap-2.5">
                <div>
                  <p className={EYEBROW}>Kabar Desa</p>
                  <h2 id="arunika-berita" className={JUDUL_SEKSI}>
                    Berita Terbaru
                  </h2>
                </div>
                <Link href="/berita" className={TAUTAN_KEPALA}>
                  Lihat Semua →
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-[1.1fr_0.9fr] gap-3 max-[620px]:grid-cols-1">
                <Link
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  className="relative flex aspect-[4/3] min-h-[260px] flex-col justify-end overflow-hidden rounded-[16px] bg-[linear-gradient(140deg,color-mix(in_srgb,var(--public-primary)_35%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_55%,black))]"
                >
                  {utama.gambarUrl ? (
                    <Image
                      src={utama.gambarUrl}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 z-[1] grid place-items-center text-[15px] font-black tracking-[0.08em] text-white">
                      BERITA DESA
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,24,45,0.92)_0%,rgba(7,24,45,0.45)_55%,transparent_78%)]"
                  />
                  <span className="relative z-[1] m-4 grid gap-1">
                    <strong className="block text-[19px] leading-[1.35] font-bold text-white line-clamp-3">
                      {utama.judul}
                    </strong>
                    <small className="block text-[11px] text-white/85">{utama.tanggal}</small>
                  </span>
                </Link>
                <div className="grid content-start gap-1.5">
                  {lain.map((item) => (
                    <Link
                      href={`/berita/${encodeURIComponent(item.slug)}`}
                      key={item.id}
                      className="flex min-h-[54px] items-center gap-2.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pb-2 last:border-b-0"
                    >
                      {item.gambarUrl ? (
                        <span className="relative h-[50px] w-[66px] shrink-0 overflow-hidden rounded-[7px]">
                          <Image
                            src={item.gambarUrl}
                            alt=""
                            fill
                            unoptimized
                            sizes="80px"
                            className="object-cover"
                          />
                        </span>
                      ) : (
                        <span className="grid h-[50px] w-[66px] shrink-0 place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[18px] text-(--public-primary)">
                          ▣
                        </span>
                      )}
                      <span className="grid min-w-0 gap-1">
                        <strong className="text-[12px] leading-[1.35] line-clamp-2">
                          {item.judul}
                        </strong>
                        <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                          {item.tanggal}
                        </small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ) : null}
          {adaPengumuman ? (
            <article className={KARTU} aria-labelledby="arunika-pengumuman">
              <div className="flex items-center justify-between gap-2.5">
                <div>
                  <p className={EYEBROW}>Resmi</p>
                  <h2 id="arunika-pengumuman" className={JUDUL_SEKSI}>
                    Pengumuman
                  </h2>
                </div>
                <Link href="/pengumuman" className={TAUTAN_KEPALA}>
                  Lihat Semua →
                </Link>
              </div>
              <ul className="m-0 mt-2 grid list-none gap-0 p-0">
                {pengumuman.slice(0, 5).map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-3 last:border-b-0"
                  >
                    <Link href={item.href} className="grid gap-1">
                      <small className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-(--public-primary)">
                        {item.keterangan ?? "Pengumuman resmi"}
                      </small>
                      <strong className="text-[13px] leading-[1.4]">{item.nama}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ) : null}
        </section>
      ) : null}

      {/* Profil desa (Lapis 1): teks + tautan Visi & Misi, Potensi, Struktur. */}
      <section
        className="grid grid-cols-[1.4fr_0.8fr] items-stretch gap-4 max-[900px]:grid-cols-1"
        aria-labelledby="arunika-profil"
      >
        <article className={KARTU}>
          <p className={EYEBROW}>Tentang</p>
          <h2 id="arunika-profil" className={JUDUL_SEKSI}>
            Profil {villageName ?? "Desa"}
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.7] whitespace-pre-line">{profil.teks}</p>
          {profil.gambarUrl ? (
            <span className="relative mt-4 block h-[180px] overflow-hidden rounded-[12px]">
              <Image
                src={profil.gambarUrl}
                alt={`Dokumentasi ${villageName ?? "desa"}`}
                fill
                unoptimized
                sizes="(max-width: 900px) 100vw, 50vw"
                className="object-cover"
              />
            </span>
          ) : null}
          <p className="mt-4 mb-0">
            <Link href="/profil" className={TAUTAN_KEPALA}>
              Profil Lengkap →
            </Link>
          </p>
        </article>
        <nav className={KARTU} aria-label="Tautan profil desa">
          {profil.tautan.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="grid grid-cols-[40px_1fr_16px] grid-rows-[auto_auto] items-center gap-x-3 gap-y-0.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-3 last:border-b-0"
            >
              <span className="col-start-1 row-span-2 grid h-10 w-10 place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[20px] text-(--public-primary)">
                {["♡", "♧", "♙"][index] ?? "⌂"}
              </span>
              <strong className="col-start-2 row-start-1 text-[14px]">{item.label}</strong>
              <small className="col-start-2 row-start-2 text-[12px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                {item.deskripsi}
              </small>
              <span
                aria-hidden="true"
                className="col-start-3 row-span-2 text-[20px] text-[color-mix(in_srgb,var(--public-text)_45%,transparent)]"
              >
                ›
              </span>
            </Link>
          ))}
        </nav>
      </section>

      {/* Galeri (Lapis 2): hilang bila tidak ada foto. */}
      {adaGaleri ? (
        <section className={KARTU} aria-labelledby="arunika-galeri">
          <div className="flex items-center justify-between gap-2.5">
            <div>
              <p className={EYEBROW}>Dokumentasi</p>
              <h2 id="arunika-galeri" className={JUDUL_SEKSI}>
                Galeri Kegiatan Desa
              </h2>
            </div>
            <Link href="/galeri" className={TAUTAN_KEPALA}>
              Lihat Galeri →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-2.5 max-[900px]:grid-cols-3 max-[620px]:grid-cols-2">
            {galeri.foto.slice(0, 5).map((foto) => (
              <Link
                href={`/galeri/${encodeURIComponent(galeri.albumSlug!)}`}
                key={foto.id}
                className="group relative block min-h-[112px] overflow-hidden rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface))]"
              >
                <Image
                  src={foto.url}
                  alt={foto.judul}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition-transform duration-[250ms] group-hover:scale-[1.04]"
                />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Tautan resmi (Lapis 1). */}
      <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-5 py-4 shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
          Tautan Resmi
        </span>
        <span className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
          {location || villageName || "Desa"}
        </span>
        <ul className="m-0 ml-auto flex list-none flex-wrap gap-2 p-0">
          {TAUTAN.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] px-4 py-2 text-[12px] font-bold hover:border-(--public-primary) hover:text-(--public-primary)"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
