import Image from "next/image";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `samudra@1.0.0`.
 *
 * Berbeda dari kartu-kartu tema Arunika: pita statistik bergaris rambut,
 * sambutan Kepala Desa sebagai satu baris penuh yang ringkas di paling atas,
 * berita bergaya sorotan koran dengan daftar tanggal, pengumuman sebagai
 * linimasa, dan akses cepat bernomor. Semua angka, judul, tanggal, dan
 * tautan berasal dari `ThemeBerandaData` yang dihitung halaman dari use case
 * publik.
 */
const AKSES = [
  { href: "/layanan/surat", label: "Pengajuan Surat", deskripsi: "Administrasi surat menyurat" },
  { href: "/kontak", label: "Pengaduan", deskripsi: "Aspirasi dan keluhan warga" },
  { href: "/statistik", label: "Data Desa", deskripsi: "Kependudukan dan potensi" },
  { href: "/transparansi/apbdes", label: "APBDes", deskripsi: "Transparansi anggaran" },
  { href: "/agenda", label: "Jadwal Kegiatan", deskripsi: "Agenda pemerintah desa" },
  { href: "/layanan", label: "Layanan Lainnya", deskripsi: "Semua layanan desa" },
];

const TAUTAN = [
  {
    href: "https://batubarakab.go.id",
    label: "Kabupaten Batu Bara",
    keterangan: "batubarakab.go.id",
  },
  { href: "https://kemendesa.go.id", label: "Kementerian Desa", keterangan: "kemendesa.go.id" },
  { href: "https://sdgs.kemendesa.go.id", label: "SDGs Desa", keterangan: "sdgs.kemendesa.go.id" },
];

export function BerandaSamudra({
  villageName,
  statistik,
  idm,
  berita,
  pengumuman,
  sambutan,
  profil,
  galeri,
}: ThemeBerandaData) {
  const utama = berita[0];
  const lain = berita.slice(1, 5);

  return (
    <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] gap-5 pt-6 max-[620px]:w-[calc(100%-28px)]">
      {/* Pita statistik: garis rambut, angka besar, tanpa kartu. */}
      <section
        className="grid grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.15fr)] border-t border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] max-[900px]:grid-cols-2"
        aria-label="Ringkasan data desa"
      >
        <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.95rem] max-[900px]:nth-[2n]:border-r-0 max-[620px]:px-[0.7rem] max-[620px]:py-[0.8rem]">
          <span className="text-[0.7rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
            Penduduk
          </span>
          <strong className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-[850] tracking-[-0.03em] text-(--public-text)">
            {formatAngka(statistik.penduduk)}
          </strong>
        </div>
        <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.95rem] max-[900px]:nth-[2n]:border-r-0 max-[620px]:px-[0.7rem] max-[620px]:py-[0.8rem]">
          <span className="text-[0.7rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
            Kepala keluarga
          </span>
          <strong className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-[850] tracking-[-0.03em] text-(--public-text)">
            {formatAngka(statistik.keluarga)}
          </strong>
        </div>
        <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.95rem] max-[900px]:nth-[2n]:border-r-0 max-[620px]:px-[0.7rem] max-[620px]:py-[0.8rem]">
          <span className="text-[0.7rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
            Dusun
          </span>
          <strong className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-[850] tracking-[-0.03em] text-(--public-text)">
            {formatAngka(statistik.dusun)}
          </strong>
        </div>
        <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.95rem] max-[900px]:nth-[2n]:border-r-0 max-[620px]:px-[0.7rem] max-[620px]:py-[0.8rem]">
          <span className="text-[0.7rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
            Warga terdata
          </span>
          <strong className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-[850] tracking-[-0.03em] text-(--public-text)">
            {formatAngka(statistik.wargaTerdata)}
          </strong>
        </div>
        <Link
          className="grid gap-[0.2rem] border-r-0 bg-[color-mix(in_srgb,var(--public-accent,#f59e0b)_12%,transparent)] px-4 py-[0.95rem] text-inherit max-[900px]:col-span-full max-[620px]:px-[0.7rem] max-[620px]:py-[0.8rem]"
          href="/desa/status-des"
        >
          <span className="text-[0.7rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
            IDM {idm.tahun}
          </span>
          <strong className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-[850] tracking-[-0.03em] text-(--public-accent)">
            {idm.skor ?? "—"}
          </strong>
          <small className="text-[0.74rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_72%,transparent)]">
            {idm.status ?? "Belum ditetapkan"}
          </small>
        </Link>
      </section>

      {/* Sambutan: satu baris penuh yang ringkas di paling atas. */}
      <section
        className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
        aria-labelledby="samudra-sambutan"
      >
        <header className="mb-[0.9rem] flex items-end justify-between gap-4">
          <div>
            <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
              Sambutan
            </p>
            <h2
              id="samudra-sambutan"
              className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
            >
              Dari Kepala Desa
            </h2>
          </div>
          <div className="flex items-center gap-[0.65rem]">
            {sambutan.fotoUrl ? (
              <Image
                src={sambutan.fotoUrl}
                alt=""
                width={46}
                height={46}
                unoptimized
                className="rounded-full object-cover object-[center_top]"
              />
            ) : null}
            <span className="grid">
              <strong className="text-[0.84rem] tracking-[0.03em] text-(--public-text)">
                {sambutan.nama ?? "Kepala Desa"}
              </strong>
              <small className="text-[0.74rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                {sambutan.jabatan ?? "Kepala Desa"}
              </small>
            </span>
          </div>
        </header>
        <blockquote className="m-0 line-clamp-2 border-l-2 border-(--public-accent) pl-[0.9rem] text-[0.92rem] leading-[1.65] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_84%,transparent)]">
          {sambutan.teks}
        </blockquote>
      </section>

      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-[1.6rem] max-[900px]:grid-cols-1">
        {/* Berita: sorotan besar + linimasa tanggal. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          aria-labelledby="samudra-berita"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Kabar Desa
              </p>
              <h2
                id="samudra-berita"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Berita terbaru
              </h2>
            </div>
            <Link
              className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
              href="/berita"
            >
              Semua berita →
            </Link>
          </header>

          {utama ? (
            <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-stretch gap-4 max-[900px]:grid-cols-1">
              <Link
                className="relative grid min-h-[168px] place-items-center overflow-hidden rounded-[calc(var(--public-radius,15px)*0.55)] bg-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_30%,var(--sd-dalam))] text-[0.72rem] tracking-[0.2em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]"
                href={`/berita/${encodeURIComponent(utama.slug)}`}
              >
                {utama.gambarUrl ? (
                  <Image
                    src={utama.gambarUrl}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 46vw"
                    className="object-cover"
                  />
                ) : (
                  <span aria-hidden="true">BERITA</span>
                )}
              </Link>
              <div className="grid content-start gap-2">
                <time className="text-[0.72rem] uppercase tracking-[0.08em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                  {utama.tanggal}
                </time>
                <h3 className="m-0 text-[clamp(1.1rem,2vw,1.45rem)] leading-[1.22] tracking-[-0.02em]">
                  <Link
                    className="text-(--public-text) hover:text-(--public-accent)"
                    href={`/berita/${encodeURIComponent(utama.slug)}`}
                  >
                    {utama.judul}
                  </Link>
                </h3>
                <Link
                  className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                >
                  Baca selengkapnya →
                </Link>
              </div>
            </div>
          ) : (
            <p className="m-0 mt-[0.4rem] border-b border-dashed border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] py-4 text-[0.88rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_78%,transparent)]">
              Belum ada berita yang dipublikasikan.
            </p>
          )}

          {lain.length ? (
            <ol className="m-0 mt-[0.6rem] grid list-none p-0">
              {lain.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-[0.15rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] py-[0.55rem] last:border-b-0"
                >
                  <time className="text-[0.7rem] uppercase tracking-[0.06em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                    {item.tanggal}
                  </time>
                  <Link
                    className="text-[0.9rem] leading-[1.4] font-semibold text-(--public-text) hover:text-(--public-accent)"
                    href={`/berita/${encodeURIComponent(item.slug)}`}
                  >
                    {item.judul}
                  </Link>
                </li>
              ))}
            </ol>
          ) : null}
        </section>

        {/* Pengumuman resmi sebagai linimasa berpenanda. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          aria-labelledby="samudra-pengumuman"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Resmi
              </p>
              <h2
                id="samudra-pengumuman"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Pengumuman
              </h2>
            </div>
            <Link
              className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
              href="/pengumuman"
            >
              Semua →
            </Link>
          </header>
          {pengumuman.length ? (
            <ul className="m-0 mt-[0.6rem] grid list-none p-0">
              {pengumuman.slice(0, 4).map((item) => (
                <li
                  key={item.id}
                  className="grid gap-[0.15rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] py-[0.55rem] last:border-b-0"
                >
                  <time className="text-[0.7rem] uppercase tracking-[0.06em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                    {item.keterangan ?? "Pengumuman"}
                  </time>
                  <Link
                    className="text-[0.9rem] leading-[1.4] font-semibold text-(--public-text) hover:text-(--public-accent)"
                    href={item.href}
                  >
                    {item.nama}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 mt-[0.4rem] border-b border-dashed border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] py-4 text-[0.88rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_78%,transparent)]">
              Belum ada pengumuman yang dipublikasikan.
            </p>
          )}
        </section>
      </div>

      {/* Akses cepat bernomor: grid lebar, dua baris. */}
      <section
        className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
        aria-labelledby="samudra-akses"
      >
        <header className="mb-[0.9rem] flex items-end justify-between gap-4">
          <div>
            <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
              Langsung
            </p>
            <h2
              id="samudra-akses"
              className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
            >
              Akses cepat
            </h2>
          </div>
        </header>
        <ol className="m-0 grid list-none grid-cols-3 gap-x-[1.6rem] p-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1 [&>li:last-child>a]:border-b-0">
          {AKSES.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group grid grid-cols-[2.2rem_1fr] items-baseline gap-[0.6rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] py-[0.6rem]"
              >
                <b
                  aria-hidden="true"
                  className="text-[0.72rem] tracking-[0.06em] text-(--public-accent)"
                >
                  {String(index + 1).padStart(2, "0")}
                </b>
                <span className="grid gap-[0.1rem]">
                  <strong className="text-[0.88rem] text-(--public-text) group-hover:text-(--public-accent)">
                    {item.label}
                  </strong>
                  <small className="text-[0.75rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                    {item.deskripsi}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Profil & galeri: teks editorial + pita foto. */}
      <section
        className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
        aria-labelledby="samudra-profil"
      >
        <header className="mb-[0.9rem] flex items-end justify-between gap-4">
          <div>
            <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
              Tentang
            </p>
            <h2
              id="samudra-profil"
              className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
            >
              Profil {villageName ?? "desa"}
            </h2>
          </div>
          <Link
            className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
            href="/profil"
          >
            Profil lengkap →
          </Link>
        </header>
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-start gap-[1.2rem] max-[900px]:grid-cols-1">
          <p className="m-0 line-clamp-6 text-[0.92rem] leading-[1.7] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_82%,transparent)]">
            {profil.teks}
          </p>
          {profil.gambarUrl ? (
            <Image
              src={profil.gambarUrl}
              alt={`Dokumentasi ${villageName ?? "desa"}`}
              width={440}
              height={280}
              unoptimized
              className="h-auto w-full rounded-[calc(var(--public-radius,15px)*0.6)] object-cover"
            />
          ) : null}
        </div>
        <ul className="m-0 mt-4 grid list-none grid-cols-3 gap-[0.6rem] p-0 max-[900px]:grid-cols-1">
          {profil.tautan.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="grid gap-[0.15rem] rounded-[0.7rem] border border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-[0.85rem] py-[0.7rem] hover:border-(--public-accent)"
              >
                <strong className="text-[0.85rem] text-(--public-text)">{item.label}</strong>
                <small className="text-[0.73rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                  {item.deskripsi}
                </small>
              </Link>
            </li>
          ))}
        </ul>
        {galeri.foto.length && galeri.albumSlug ? (
          <div className="mt-4 grid grid-cols-5 gap-[0.45rem] max-[900px]:grid-cols-3 max-[620px]:grid-cols-2">
            {galeri.foto.slice(0, 5).map((foto) => (
              <Link
                href={`/galeri/${encodeURIComponent(galeri.albumSlug!)}`}
                key={foto.id}
                className="relative aspect-[4/3] overflow-hidden rounded-[0.6rem] bg-[color-mix(in_srgb,var(--public-surface,#0f2b36)_25%,var(--sd-panel))]"
              >
                <Image
                  src={foto.url}
                  alt={foto.judul}
                  fill
                  unoptimized
                  sizes="20vw"
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      {/* Tautan terkait. */}
      <footer className="grid gap-2">
        <span className="text-[0.68rem] uppercase tracking-[0.16em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
          Tautan terkait
        </span>
        <ul className="m-0 flex list-none flex-wrap gap-x-[1.4rem] gap-y-2 p-0">
          {TAUTAN.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-[0.85rem] font-semibold text-(--public-text) hover:text-(--public-accent)"
              >
                {item.label}{" "}
                <small className="font-normal text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                  {item.keterangan}
                </small>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

function formatAngka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}
