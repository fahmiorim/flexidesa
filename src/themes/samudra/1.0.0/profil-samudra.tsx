import Image from "next/image";
import Link from "next/link";

import type { ThemeProfilData } from "../../types";

/**
 * Halaman Profil Desa `samudra@1.0.0`.
 *
 * Berbeda dari susunan Arunika (sidebar navigasi + kartu bertumpuk): pita
 * hero gelap, navigasi anchor bernomor sebaris, fakta sebagai pita angka
 * bergaris rambut, visi sebagai kutipan editorial, misi/potensi/sarana
 * sebagai daftar bernomor, dan wilayah sebagai baris berkas. Seluruh data
 * berasal dari `ThemeProfilData` yang disiapkan halaman dari use case yang
 * sama, sehingga tidak ada field yang hilang.
 */
const NAVIGASI = [
  { href: "#tentang", label: "Tentang" },
  { href: "#sejarah", label: "Sejarah" },
  { href: "#visi-misi", label: "Visi & Misi" },
  { href: "#wilayah", label: "Wilayah" },
  { href: "#potensi", label: "Potensi" },
  { href: "#sarana-prasarana", label: "Sarana" },
  { href: "#data-umum", label: "Data Umum" },
];

export function ProfilSamudra({
  villageName,
  location,
  heroImageUrl,
  tentang,
  fakta,
  sejarah,
  visi,
  misi,
  wilayah,
  potensi,
  sarana,
  dataUmum,
}: ThemeProfilData) {
  return (
    <>
      <section
        className="relative isolate overflow-hidden border-b border-[color-mix(in_srgb,var(--public-accent,#f59e0b)_45%,transparent)] bg-[color-mix(in_srgb,var(--public-secondary,#083344)_30%,var(--sd-dalam))] text-[#f4fbfa]"
        data-hero="samudra"
      >
        {heroImageUrl ? (
          <Image
            src={heroImageUrl}
            alt=""
            fill
            unoptimized
            className="object-cover opacity-[0.22] mix-blend-luminosity"
            sizes="100vw"
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--sd-dalam)_82%,transparent)_0%,color-mix(in_srgb,var(--sd-dalam)_55%,transparent)_48%,transparent_100%)]"
          aria-hidden="true"
        />
        <div className="relative z-1 mx-auto grid w-[min(1180px,calc(100%-40px))] gap-2 pt-8 pb-9 max-[900px]:w-[calc(100%-28px)]">
          <nav
            className="flex items-center gap-2 text-[0.76rem] text-[color-mix(in_srgb,#f8fbff_66%,transparent)]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="text-inherit hover:text-(--public-accent)">
              Beranda
            </Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Profil Desa</span>
          </nav>
          <h1 className="m-0 text-[clamp(1.7rem,3.6vw,2.5rem)] font-[850] leading-[1.05] tracking-[-0.03em] text-balance text-[#f8fbff]">
            Profil {villageName ?? "Desa"}
          </h1>
          <p className="m-0 max-w-[36rem] text-[0.95rem] leading-[1.6] text-[color-mix(in_srgb,#f8fbff_78%,transparent)]">
            Sejarah, visi misi, wilayah, potensi, dan kondisi {villageName ?? "desa"}.
          </p>
        </div>
      </section>

      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] gap-5 pt-6 pb-10 max-[900px]:w-[calc(100%-28px)]">
        <nav
          className="flex flex-wrap gap-x-[1.4rem] gap-y-[0.4rem] border-t border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] py-[0.7rem]"
          aria-label="Navigasi profil desa"
        >
          {NAVIGASI.map((item, index) => (
            <a
              href={item.href}
              key={item.href}
              className="inline-flex items-baseline gap-[0.45rem] text-[0.82rem] font-bold text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)] hover:text-(--public-accent)"
            >
              <b
                aria-hidden="true"
                className="text-[0.68rem] font-extrabold text-(--public-accent)"
              >
                {String(index + 1).padStart(2, "0")}
              </b>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Tentang + fakta sebagai pita angka. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="tentang"
          aria-labelledby="samudra-tentang"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Tentang Desa
              </p>
              <h2
                id="samudra-tentang"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Tentang {villageName ?? "Desa"}
              </h2>
            </div>
          </header>
          <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-start gap-[1.2rem] max-[900px]:grid-cols-1">
            <p className="m-0 line-clamp-6 text-[0.92rem] leading-[1.7] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_82%,transparent)]">
              {tentang.teks}
            </p>
            {tentang.fotoUrl ? (
              <Image
                src={tentang.fotoUrl}
                alt={tentang.fotoAlt}
                width={440}
                height={280}
                unoptimized
                className="h-auto w-full rounded-[calc(var(--public-radius,15px)*0.6)] object-cover"
              />
            ) : null}
          </div>
          <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] border-t border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)]">
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Tahun berdiri
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {fakta.tahunBerdiri}
              </strong>
            </div>
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Penduduk
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {fakta.penduduk}
              </strong>
            </div>
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Kepala keluarga
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {fakta.keluarga}
              </strong>
            </div>
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Luas wilayah
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {fakta.luasWilayah}
              </strong>
            </div>
          </div>
        </section>

        {/* Sejarah: teks editorial + foto. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="sejarah"
          aria-labelledby="samudra-sejarah"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Kisah
              </p>
              <h2
                id="samudra-sejarah"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Sejarah Singkat Desa
              </h2>
            </div>
            <Link
              className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
              href="/sejarah"
            >
              Selengkapnya →
            </Link>
          </header>
          <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-start gap-[1.2rem] max-[900px]:grid-cols-1">
            <p className="m-0 line-clamp-6 text-[0.92rem] leading-[1.7] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_82%,transparent)]">
              {sejarah.teks || "Sejarah desa belum dipublikasikan oleh pemerintah desa."}
            </p>
            {sejarah.fotoUrl ? (
              <Image
                src={sejarah.fotoUrl}
                alt="Dokumentasi sejarah desa"
                width={440}
                height={280}
                unoptimized
                className="h-auto w-full rounded-[calc(var(--public-radius,15px)*0.6)] object-cover"
              />
            ) : null}
          </div>
        </section>

        {/* Visi sebagai kutipan, misi sebagai daftar bernomor. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="visi-misi"
          aria-labelledby="samudra-visi"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Arah
              </p>
              <h2
                id="samudra-visi"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Visi &amp; Misi Desa
              </h2>
            </div>
            <Link
              className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
              href="/visi-misi"
            >
              Visi &amp; misi lengkap →
            </Link>
          </header>
          <blockquote className="m-0 border-l-2 border-(--public-accent) pl-[0.9rem] text-[1.02rem] leading-[1.65] font-semibold text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_88%,transparent)]">
            {visi || "Visi desa belum dipublikasikan."}
          </blockquote>
          {misi.length ? (
            <ol className="m-0 mt-4 grid list-none grid-cols-2 gap-x-8 p-0 max-[900px]:grid-cols-1">
              {misi.map((item, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[2.2rem_1fr] items-baseline gap-[0.6rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] py-[0.6rem]"
                >
                  <b
                    aria-hidden="true"
                    className="text-[0.72rem] tracking-[0.06em] text-(--public-accent)"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </b>
                  <span className="grid gap-[0.15rem] text-[0.88rem] leading-[1.55] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_84%,transparent)]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="m-0 mt-[0.4rem] border-b border-dashed border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] py-4 text-[0.88rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_78%,transparent)]">
              Misi desa belum dipublikasikan.
            </p>
          )}
        </section>

        {/* Wilayah: baris berkas administratif + tautan peta. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="wilayah"
          aria-labelledby="samudra-wilayah"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Letak
              </p>
              <h2
                id="samudra-wilayah"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Wilayah Administratif
              </h2>
            </div>
            {wilayah.mapUrl ? (
              <a
                className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
                href={wilayah.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Buka peta lokasi ↗
              </a>
            ) : null}
          </header>
          <p className="m-0 mb-[0.8rem] text-[0.92rem] leading-[1.65] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_82%,transparent)]">
            Secara administratif, {villageName ?? "desa"} berada di{" "}
            {location || "wilayah administratif yang belum dilengkapi"}.
          </p>
          <dl className="m-0 grid grid-cols-3 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
            <div className="grid gap-[0.2rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] pt-[0.75rem] pr-4 pb-[0.75rem]">
              <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Kecamatan
              </dt>
              <dd className="m-0 text-[0.92rem] font-bold text-(--public-text)">
                {wilayah.kecamatan || "Belum diisi"}
              </dd>
            </div>
            <div className="grid gap-[0.2rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] pt-[0.75rem] pr-4 pb-[0.75rem]">
              <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Kabupaten
              </dt>
              <dd className="m-0 text-[0.92rem] font-bold text-(--public-text)">
                {wilayah.kabupaten || "Belum diisi"}
              </dd>
            </div>
            <div className="grid gap-[0.2rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] pt-[0.75rem] pr-4 pb-[0.75rem]">
              <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Provinsi
              </dt>
              <dd className="m-0 text-[0.92rem] font-bold text-(--public-text)">
                {wilayah.provinsi || "Belum diisi"}
              </dd>
            </div>
            {wilayah.dusun.map((label) => (
              <div
                key={label}
                className="grid gap-[0.2rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] pt-[0.75rem] pr-4 pb-[0.75rem]"
              >
                <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                  Dusun
                </dt>
                <dd className="m-0 text-[0.92rem] font-bold text-(--public-text)">{label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Potensi: daftar bernomor. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="potensi"
          aria-labelledby="samudra-potensi"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Kekuatan
              </p>
              <h2
                id="samudra-potensi"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Potensi Desa
              </h2>
            </div>
            <Link
              className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
              href="/potensi"
            >
              Semua potensi →
            </Link>
          </header>
          {potensi.length ? (
            <ol className="m-0 mt-4 grid list-none grid-cols-2 gap-x-8 p-0 max-[900px]:grid-cols-1">
              {potensi.map((item, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[2.2rem_1fr] items-baseline gap-[0.6rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] py-[0.6rem]"
                >
                  <b
                    aria-hidden="true"
                    className="text-[0.72rem] tracking-[0.06em] text-(--public-accent)"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </b>
                  <span className="grid gap-[0.15rem] text-[0.88rem] leading-[1.55] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_84%,transparent)]">
                    <strong className="text-[0.92rem] text-(--public-text)">{item.judul}</strong>
                    {item.ringkasan ? (
                      <small className="text-[0.76rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                        {item.ringkasan}
                      </small>
                    ) : null}
                    {item.lokasi ? (
                      <small className="text-[0.76rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                        {item.lokasi}
                      </small>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="m-0 mt-[0.4rem] border-b border-dashed border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] py-4 text-[0.88rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_78%,transparent)]">
              Informasi potensi desa belum dipublikasikan.
            </p>
          )}
        </section>

        {/* Sarana & prasarana: daftar bernomor. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="sarana-prasarana"
          aria-labelledby="samudra-sarana"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Fasilitas
              </p>
              <h2
                id="samudra-sarana"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Sarana &amp; Prasarana Desa
              </h2>
            </div>
          </header>
          {sarana.length ? (
            <ol className="m-0 mt-4 grid list-none grid-cols-2 gap-x-8 p-0 max-[900px]:grid-cols-1">
              {sarana.map((item, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[2.2rem_1fr] items-baseline gap-[0.6rem] border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_10%,transparent)] py-[0.6rem]"
                >
                  <b
                    aria-hidden="true"
                    className="text-[0.72rem] tracking-[0.06em] text-(--public-accent)"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </b>
                  <span className="grid gap-[0.15rem] text-[0.88rem] leading-[1.55] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_84%,transparent)]">
                    <strong className="text-[0.92rem] text-(--public-text)">{item.nama}</strong>
                    {item.keterangan ? (
                      <small className="text-[0.76rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                        {item.keterangan}
                      </small>
                    ) : null}
                    {item.lokasi ? (
                      <small className="text-[0.76rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                        {item.lokasi}
                      </small>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="m-0 mt-[0.4rem] border-b border-dashed border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] py-4 text-[0.88rem] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_78%,transparent)]">
              Data sarana dan prasarana desa belum tersedia untuk ditampilkan.
            </p>
          )}
        </section>

        {/* Data umum: pita angka ringkas. */}
        <section
          className="min-w-0 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem]"
          id="data-umum"
          aria-labelledby="samudra-data"
        >
          <header className="mb-[0.9rem] flex items-end justify-between gap-4">
            <div>
              <p className="m-0 mb-1 text-[0.68rem] uppercase tracking-[0.18em] text-(--public-accent)">
                Angka
              </p>
              <h2
                id="samudra-data"
                className="m-0 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-balance text-(--public-text)"
              >
                Data Umum Desa
              </h2>
            </div>
            <Link
              className="text-[0.8rem] font-bold whitespace-nowrap text-(--public-accent)"
              href="/statistik"
            >
              Statistik lengkap →
            </Link>
          </header>
          <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] border-t border-b border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)]">
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Jumlah penduduk
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {dataUmum.penduduk} jiwa
              </strong>
            </div>
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Jumlah kepala keluarga
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {dataUmum.keluarga} KK
              </strong>
            </div>
            <div className="grid gap-[0.2rem] border-r border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_12%,transparent)] px-4 py-[0.85rem] last:border-r-0">
              <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_70%,transparent)]">
                Dusun terdata
              </span>
              <strong className="text-[1.3rem] font-[850] tracking-[-0.03em] text-(--public-text)">
                {dataUmum.dusun} dusun
              </strong>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
