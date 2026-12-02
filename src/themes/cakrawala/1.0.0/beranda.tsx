import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import type { ThemeBerandaData } from "../../types";
import iconLayanan from "./assets/icon-layanan.svg";

/**
 * Isi beranda `cakrawala@1.0.0`.
 *
 * Berbeda dari Arunika (kartu bertumpuk) dan Samudra (pita gelap + linimasa):
 * halaman disusun seperti muka surat kabar — kepala edisi, berita utama dua
 * kolom, kolom pengumuman berbingkai, sambutan sebagai kutipan tarik, angka
 * desa sebagai baris statistik bergaris, lalu indeks layanan bernomor.
 * Semua angka, judul, tanggal, kutipan, dan tautan berasal dari
 * `ThemeBerandaData` yang dihitung halaman dari use case publik.
 */
const LAYANAN = [
  { href: "/layanan/surat", label: "Pengajuan Surat", keterangan: "Administrasi surat menyurat" },
  { href: "/kontak", label: "Pengaduan Warga", keterangan: "Aspirasi dan keluhan" },
  { href: "/statistik", label: "Data Desa", keterangan: "Kependudukan dan potensi" },
  { href: "/transparansi/apbdes", label: "APBDes", keterangan: "Anggaran dan realisasi" },
  { href: "/agenda", label: "Agenda Kegiatan", keterangan: "Jadwal pemerintah desa" },
  { href: "/layanan", label: "Indeks Layanan", keterangan: "Seluruh layanan desa" },
];

const TAUTAN = [
  { href: "https://batubarakab.go.id", label: "Kabupaten Batu Bara" },
  { href: "https://kemendesa.go.id", label: "Kementerian Desa" },
  { href: "https://sdgs.kemendesa.go.id", label: "SDGs Desa" },
];

export function BerandaCakrawala({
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
  const tanggalEdisi = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="flex flex-col gap-6 pt-6 text-(--public-text)" data-native="cakrawala">
      {/* Kepala edisi + angka ringkas sebagai baris statistik. */}
      <section
        className="order-2 rounded-[18px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-white px-[1.6rem] py-[1.35rem] shadow-[0_10px_32px_#174b3510] max-[560px]:p-4"
        aria-label="Ringkasan edisi dan data desa"
      >
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-[0.45rem] pb-4 text-[0.82rem] font-semibold text-(--ck-muted)">
          <span className="font-extrabold uppercase tracking-[0.14em] text-(--ck-accent)">
            Edisi digital
          </span>
          <time>{tanggalEdisi}</time>
          <span className="ml-auto font-bold">{location || villageName || "Desa"}</span>
        </div>
        <dl className="m-0 grid grid-cols-[repeat(5,minmax(0,1fr))] gap-3 max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))]">
          <div className="rounded-[14px] border border-[#e3eee6] bg-[#f0f7f2] px-[1.1rem] py-4">
            <dt className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-(--ck-muted)">
              Penduduk
            </dt>
            <dd className="mt-[0.3rem] text-[1.65rem] font-[850] leading-[1.05] tracking-[-0.03em] text-[#064b40] max-[560px]:text-[1.35rem]">
              {angka(statistik.penduduk)}
            </dd>
          </div>
          <div className="rounded-[14px] border border-[#e3eee6] bg-[#f0f7f2] px-[1.1rem] py-4">
            <dt className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-(--ck-muted)">
              Kepala keluarga
            </dt>
            <dd className="mt-[0.3rem] text-[1.65rem] font-[850] leading-[1.05] tracking-[-0.03em] text-[#064b40] max-[560px]:text-[1.35rem]">
              {angka(statistik.keluarga)}
            </dd>
          </div>
          <div className="rounded-[14px] border border-[#e3eee6] bg-[#f0f7f2] px-[1.1rem] py-4">
            <dt className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-(--ck-muted)">
              Dusun
            </dt>
            <dd className="mt-[0.3rem] text-[1.65rem] font-[850] leading-[1.05] tracking-[-0.03em] text-[#064b40] max-[560px]:text-[1.35rem]">
              {angka(statistik.dusun)}
            </dd>
          </div>
          <div className="rounded-[14px] border border-[#e3eee6] bg-[#f0f7f2] px-[1.1rem] py-4">
            <dt className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-(--ck-muted)">
              Warga terdata
            </dt>
            <dd className="mt-[0.3rem] text-[1.65rem] font-[850] leading-[1.05] tracking-[-0.03em] text-[#064b40] max-[560px]:text-[1.35rem]">
              {angka(statistik.wargaTerdata)}
            </dd>
          </div>
          <div className="rounded-[14px] border border-[#e3eee6] bg-[#f0f7f2] px-[1.1rem] py-4">
            <dt className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-(--ck-muted)">
              IDM {idm.tahun}
            </dt>
            <dd className="mt-[0.3rem] text-[1.65rem] font-[850] leading-[1.05] tracking-[-0.03em] text-[#064b40] max-[560px]:text-[1.35rem]">
              {idm.skor ?? "—"}{" "}
              <small className="mt-[0.2rem] block text-[0.74rem] font-bold text-(--ck-muted)">
                {idm.status ?? "Belum ditetapkan"}
              </small>
            </dd>
          </div>
        </dl>
      </section>

      {/* Berita utama + kolom pengumuman. */}
      <div className="order-3 grid grid-cols-[minmax(0,1.68fr)_minmax(300px,0.9fr)] items-start gap-6 max-[900px]:grid-cols-1">
        <section
          className="min-w-0 rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-white p-[1.6rem] shadow-[0_10px_30px_#174b350c] max-[620px]:p-[1.2rem]"
          aria-labelledby="cakrawala-berita"
        >
          <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--public-primary)">
            Kabar desa
          </p>
          {utama ? (
            <>
              <h2
                id="cakrawala-berita"
                className="mb-[0.6rem] mt-2 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.05] text-(--ck-ink) tracking-[-0.035em]"
              >
                <Link
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  className="text-[#153f33] hover:text-(--public-primary)"
                >
                  {utama.judul}
                </Link>
              </h2>
              <p className="mb-[1.1rem] flex flex-wrap gap-[0.45rem] text-[0.78rem] font-bold uppercase tracking-[0.05em] text-(--ck-muted)">
                <time>{utama.tanggal}</time>
                <span aria-hidden="true">·</span>
                <span>{villageName ?? "Desa"}</span>
              </p>
              <Link
                className="relative block aspect-[16/9.4] overflow-hidden rounded-[14px] bg-[color-mix(in_srgb,var(--ck-ink)_6%,var(--ck-surface))]"
                href={`/berita/${encodeURIComponent(utama.slug)}`}
              >
                {utama.gambarUrl ? (
                  <Image
                    src={utama.gambarUrl}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 48vw"
                    className="object-cover"
                  />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-[1.2rem] font-bold text-(--ck-muted)">
                    Berita utama
                  </span>
                )}
              </Link>
              <p className="mt-4 text-right">
                <Link
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  className="text-[0.88rem] font-extrabold text-(--ck-accent)"
                >
                  Baca selengkapnya →
                </Link>
              </p>
            </>
          ) : (
            <p className="text-[0.92rem] leading-[1.65] text-(--ck-muted)">
              Belum ada berita yang dipublikasikan.
            </p>
          )}

          {lain.length ? (
            <ol className="m-0 mt-[1.2rem] grid list-none gap-3 p-0">
              {lain.map((item, index) => (
                <li key={item.id}>
                  <b
                    aria-hidden="true"
                    className="grid h-[2.4rem] w-[2.4rem] place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--ck-accent)_12%,var(--ck-surface))] text-[0.8rem] text-(--public-primary)"
                  >
                    {String(index + 2).padStart(2, "0")}
                  </b>
                  <Link
                    href={`/berita/${encodeURIComponent(item.slug)}`}
                    className="grid grid-cols-[auto_1fr] items-center gap-[0.9rem] rounded-2xl border border-[#e5eee8] bg-(--ck-surface) px-[1.1rem] py-[0.95rem] transition-[transform_.18s_ease,box-shadow_.18s_ease] hover:-translate-y-0.5 hover:bg-[#f2f8f4] hover:[box-shadow:var(--ck-shadow)]"
                  >
                    <strong className="block text-[1.02rem] leading-[1.3] text-(--ck-ink)">
                      {item.judul}
                    </strong>
                    <small className="mt-[0.2rem] block text-[0.74rem] font-bold uppercase tracking-[0.06em] text-(--ck-muted)">
                      {item.tanggal}
                    </small>
                  </Link>
                </li>
              ))}
            </ol>
          ) : null}

          {berita.length ? (
            <p className="mt-[0.9rem] inline-flex items-center gap-[0.35rem] p-0 text-[0.86rem] font-extrabold text-(--public-primary)">
              <Link href="/berita">Arsip berita desa →</Link>
            </p>
          ) : null}
        </section>

        <aside className="grid gap-6" aria-label="Pengumuman resmi">
          <section className="rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-white p-[1.6rem] shadow-[0_10px_30px_#174b350c] max-[620px]:p-[1.2rem]">
            <header className="mb-[0.9rem]">
              <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--public-primary)">
                Resmi
              </p>
              <h2 className="mb-0 mt-[0.35rem] text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.12] text-(--ck-ink) tracking-[-0.035em]">
                Pengumuman
              </h2>
            </header>
            {pengumuman.length ? (
              <ul className="m-0 list-none p-0">
                {pengumuman.slice(0, 5).map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-(--ck-line) py-[0.85rem] last:border-b-0"
                  >
                    <small className="mb-[0.25rem] block text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-(--ck-accent)">
                      {item.keterangan ?? "Pengumuman"}
                    </small>
                    <Link
                      href={item.href}
                      className="text-base font-bold leading-[1.35] text-(--ck-ink) hover:text-(--ck-accent)"
                    >
                      {item.nama}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[0.92rem] leading-[1.65] text-(--ck-muted)">
                Belum ada pengumuman.
              </p>
            )}
            <Link
              className="mt-[0.9rem] inline-flex items-center gap-[0.35rem] p-0 text-[0.86rem] font-extrabold text-(--public-primary)"
              href="/pengumuman"
            >
              Semua pengumuman →
            </Link>
          </section>

          <section className="rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-white p-[1.6rem] shadow-[0_10px_30px_#174b350c] max-[620px]:p-[1.2rem]">
            <header className="mb-[0.9rem]">
              <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--public-primary)">
                Agenda
              </p>
              <h2 className="mb-0 mt-[0.35rem] text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.12] text-(--ck-ink) tracking-[-0.035em]">
                Kegiatan
              </h2>
            </header>
            <p className="text-[0.92rem] leading-[1.65] text-(--ck-muted)">
              Jadwal rapat, musyawarah, dan kegiatan pelayanan desa diperbarui pada halaman agenda.
            </p>
            <Link
              className="mt-[0.9rem] inline-flex items-center gap-[0.35rem] p-0 text-[0.86rem] font-extrabold text-(--public-primary)"
              href="/agenda"
            >
              Lihat agenda →
            </Link>
          </section>
        </aside>
      </div>

      {/* Sambutan: kutipan tarik dengan tanda tangan pejabat. */}
      <section
        className="order-4 grid grid-cols-[250px_minmax(0,1fr)] items-center gap-[clamp(1.5rem,4vw,3.5rem)] rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(120deg,#eaf5ee,#fff_72%)] p-[clamp(1.6rem,3.5vw,2.6rem)] text-white shadow-[0_10px_30px_#174b350c] max-[900px]:grid-cols-1 max-[620px]:p-[1.2rem]"
        aria-labelledby="cakrawala-sambutan"
      >
        <div>
          <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--public-primary)">
            Sambutan
          </p>
          <h2
            id="cakrawala-sambutan"
            className="mb-0 mt-[0.35rem] text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.12] text-(--ck-ink) tracking-[-0.035em]"
          >
            Dari Kepala Desa
          </h2>
          <div className="mt-[1.2rem] flex items-center gap-3">
            {sambutan.fotoUrl ? (
              <Image
                src={sambutan.fotoUrl}
                alt=""
                width={54}
                height={54}
                unoptimized
                className="rounded-full border-2 border-white/65 object-cover"
              />
            ) : null}
            <span>
              <strong className="block">{sambutan.nama ?? "Kepala Desa"}</strong>
              <small className="mt-[0.15rem] block text-[0.78rem] text-white/75">
                {sambutan.jabatan ?? "Kepala Desa"}
              </small>
            </span>
          </div>
        </div>
        <blockquote className="m-0 text-[clamp(1.3rem,2.4vw,1.85rem)] font-bold leading-[1.38] tracking-[-0.015em] text-[#315c4c]">
          {sambutan.teks}
        </blockquote>
      </section>

      {/* Indeks layanan bernomor. */}
      <section
        className="order-1 rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-white p-[clamp(1.4rem,3vw,2.2rem)] shadow-[0_10px_30px_#174b350c]"
        aria-labelledby="cakrawala-layanan"
      >
        <header className="mb-[1.1rem] flex items-end justify-between gap-4">
          <div>
            <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--public-primary)">
              Indeks
            </p>
            <h2
              id="cakrawala-layanan"
              className="mb-0 mt-[0.35rem] text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.12] text-(--ck-ink) tracking-[-0.035em]"
            >
              Layanan warga
            </h2>
          </div>
          <span className="text-[0.82rem] font-semibold text-(--ck-muted)">
            Enam pintu masuk utama
          </span>
        </header>
        <ol
          className="m-0 grid list-none grid-cols-[repeat(3,minmax(0,1fr))] gap-[0.9rem] p-0 after:col-span-full after:h-8 after:w-[120px] after:justify-self-end after:bg-[var(--ck-icon-layanan)] after:bg-contain after:bg-center after:bg-no-repeat after:opacity-[0.72] after:content-[''] max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[620px]:grid-cols-1"
          style={{ "--ck-icon-layanan": `url(${iconLayanan.src})` } as CSSProperties}
        >
          {LAYANAN.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-[0.8rem] rounded-[18px] border border-[#e5eee8] bg-(--ck-surface) px-[1.2rem] py-[1.15rem] transition-[transform_.18s_ease,box-shadow_.18s_ease] hover:-translate-y-[3px] hover:bg-[#f2f8f4] hover:[box-shadow:var(--ck-shadow)]"
              >
                <b
                  aria-hidden="true"
                  className="grid h-[2.5rem] w-[2.5rem] place-items-center rounded-[14px] bg-(--ck-panel) text-[0.78rem] text-(--public-primary)"
                >
                  {String(index + 1).padStart(2, "0")}
                </b>
                <span>
                  <strong className="block text-base text-(--ck-ink)">{item.label}</strong>
                  <small className="mt-[0.15rem] block text-[0.78rem] text-(--ck-muted)">
                    {item.keterangan}
                  </small>
                </span>
                <i aria-hidden="true" className="font-black not-italic text-(--ck-accent)">
                  →
                </i>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Profil + pita foto dokumentasi. */}
      <section
        className="order-5 rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-white p-[clamp(1.4rem,3vw,2.2rem)] shadow-[0_10px_30px_#174b350c]"
        aria-labelledby="cakrawala-profil"
      >
        <header className="mb-[1.1rem] flex items-end justify-between gap-4">
          <div>
            <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--public-primary)">
              Tentang
            </p>
            <h2
              id="cakrawala-profil"
              className="mb-0 mt-[0.35rem] text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.12] text-(--ck-ink) tracking-[-0.035em]"
            >
              Profil {villageName ?? "desa"}
            </h2>
          </div>
          <Link
            className="mt-[0.9rem] inline-flex items-center gap-[0.35rem] p-0 text-[0.86rem] font-extrabold text-(--public-primary)"
            href="/profil"
          >
            Profil lengkap →
          </Link>
        </header>
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] items-start gap-[clamp(1.5rem,4vw,3rem)] max-[900px]:grid-cols-1">
          <p className="m-0 text-base leading-[1.75] text-[color-mix(in_srgb,var(--ck-ink)_80%,var(--ck-muted))]">
            {profil.teks}
          </p>
          {profil.gambarUrl ? (
            <Image
              src={profil.gambarUrl}
              alt={`Dokumentasi ${villageName ?? "desa"}`}
              width={460}
              height={300}
              unoptimized
              className="h-auto w-full rounded-[14px] object-cover [box-shadow:var(--ck-shadow)]"
            />
          ) : null}
        </div>
        <ul className="m-0 mt-[1.4rem] grid list-none grid-cols-[repeat(3,minmax(0,1fr))] gap-[0.9rem] p-0 max-[900px]:grid-cols-1">
          {profil.tautan.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="grid h-full gap-1 rounded-[18px] border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] bg-(--ck-surface) px-[1.2rem] py-[1.1rem] transition-[transform_.18s_ease,box-shadow_.18s_ease] hover:-translate-y-[3px] hover:[box-shadow:var(--ck-shadow)]"
              >
                <strong className="text-(--ck-ink)">{item.label}</strong>
                <small className="text-[0.8rem] text-(--ck-muted)">{item.deskripsi}</small>
              </Link>
            </li>
          ))}
        </ul>
        {galeri.foto.length && galeri.albumSlug ? (
          <div className="mt-[1.4rem] grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[0.6rem] max-[900px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[620px]:grid-cols-[repeat(2,minmax(0,1fr))]">
            {galeri.foto.slice(0, 5).map((foto, index) => (
              <Link
                href={`/galeri/${encodeURIComponent(galeri.albumSlug!)}`}
                key={foto.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[color-mix(in_srgb,var(--ck-ink)_6%,var(--ck-surface))]"
              >
                <Image
                  src={foto.url}
                  alt={foto.judul}
                  fill
                  unoptimized
                  sizes="20vw"
                  className="object-cover transition-[transform_.35s_ease] group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 rounded-full bg-[rgb(10_16_24/0.72)] px-[0.55rem] py-1 text-[0.68rem] font-extrabold text-white backdrop-blur-[6px]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-[0.7rem] rounded-[var(--ck-radius)] border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] bg-(--ck-surface) px-[1.4rem] py-[1.2rem] [box-shadow:var(--ck-shadow)]">
        <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.13em] text-(--ck-muted)">
          Tautan resmi
        </span>
        <ul className="m-0 flex list-none flex-wrap gap-[0.55rem] p-0">
          {TAUTAN.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] bg-(--ck-surface) px-4 py-2 text-[0.84rem] font-bold text-(--ck-ink) hover:bg-[color-mix(in_srgb,var(--ck-accent)_12%,var(--ck-surface))] hover:text-(--ck-accent)"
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

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}
