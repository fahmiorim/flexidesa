import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import type { ThemeProfilData } from "../../types";
import iconPotensi from "./assets/icon-potensi.svg";
import patternLeaves from "./assets/pattern-leaves.svg";

/**
 * Halaman Profil Desa `cakrawala@1.0.0`.
 *
 * Berbeda dari Arunika (sidebar kartu) dan Samudra (pita gelap + daftar
 * bernomor): dossier editorial terang — kepala halaman serif dengan meta
 * wilayah, foto lanskap berbingkai, daftar isi lengket di kiri, dan isi
 * kanan yang memakai paragraf berhuruf awal, pita fakta bergaris, kutipan
 * visi, serta daftar misi/potensi/sarana bernomor. Seluruh nilai berasal
 * dari `ThemeProfilData` sehingga tidak ada field yang hilang.
 */
const DAFTAR_ISI = [
  { href: "#tentang", label: "Tentang" },
  { href: "#sejarah", label: "Sejarah" },
  { href: "#visi-misi", label: "Visi & Misi" },
  { href: "#wilayah", label: "Wilayah" },
  { href: "#potensi", label: "Potensi" },
  { href: "#sarana-prasarana", label: "Sarana" },
  { href: "#data-umum", label: "Data Umum" },
];

const RUBRIK = "m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-(--ck-accent)";
const BAGIAN_KEPALA = "flex flex-col items-start gap-0 mb-[1.2rem]";
const BAGIAN_JUDUL =
  "m-0 mt-[0.35rem] text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.12] text-(--ck-ink) tracking-[-0.035em]";
const BAGIAN =
  "scroll-mt-24 border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] rounded-(--ck-radius) bg-(--ck-surface) p-[clamp(1.5rem,3vw,2.2rem)] shadow-[var(--ck-shadow)]";
const TEKS_BADAN =
  "m-0 text-[1.02rem] leading-[1.78] text-[color-mix(in_srgb,var(--ck-ink)_80%,var(--ck-muted))]";
const FAKTA =
  "mt-6 grid grid-cols-[repeat(4,minmax(0,1fr))] gap-3 max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[620px]:grid-cols-1";
const FAKTA_SEL =
  "rounded-2xl border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] bg-(--ck-surface) px-[1.1rem] py-4";
const FAKTA_LABEL = "text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-(--ck-muted)";
const FAKTA_NILAI = "mt-[0.35rem] text-[1.3rem] font-[850] leading-[1.2] tracking-[-0.02em]";
const TAUTAN = "mt-[1.1rem]";
const TAUTAN_LINK = "text-[0.88rem] font-extrabold text-(--ck-accent)";
const DAFTAR_BERNOMOR =
  "m-0 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3 p-0 list-none max-[900px]:grid-cols-1";
const NOMOR =
  "grid h-[2.2rem] w-[2.2rem] place-items-center rounded-[11px] bg-(--ck-panel) text-[0.74rem] text-white";
const KOSONG = "text-[0.92rem] leading-[1.65] text-(--ck-muted)";
const CAPTION = "mt-[0.6rem] text-[0.78rem] text-(--ck-muted)";

export function ProfilCakrawala({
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
    <article
      className="min-w-0 bg-[right_2rem_top_2rem] bg-[length:160px] bg-no-repeat pt-6"
      style={{ backgroundImage: `url(${patternLeaves.src})` } as CSSProperties}
      data-native="cakrawala"
    >
      <header className="block pb-2">
        <nav
          className="mb-[1.2rem] flex flex-wrap gap-[0.55rem] text-[0.82rem] font-semibold text-(--ck-muted)"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="text-inherit">
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Profil Desa</span>
        </nav>
        <p className={RUBRIK}>Dossier desa</p>
        <h1 className="mb-[0.6rem] mt-[0.45rem] text-[clamp(2.5rem,5.2vw,4.3rem)] leading-none text-(--ck-ink) tracking-[-0.035em]">
          Profil{" "}
          <em className="bg-[linear-gradient(92deg,color-mix(in_srgb,var(--ck-accent)_35%,var(--ck-gelap)),color-mix(in_srgb,var(--ck-accent-2)_35%,var(--ck-gelap)))] bg-clip-text not-italic text-transparent">
            {villageName ?? "Desa"}
          </em>
        </h1>
        <p className="m-0 text-[0.85rem] font-bold uppercase tracking-[0.08em] text-(--ck-muted)">
          {dossierMeta(location, wilayah.kecamatan, wilayah.kabupaten, wilayah.provinsi)}
        </p>
        {heroImageUrl ? (
          <figure className="m-0 mt-[1.8rem]">
            <Image
              src={heroImageUrl}
              alt={`Dokumentasi ${villageName ?? "desa"}`}
              width={1280}
              height={520}
              unoptimized
              className="aspect-[12/5] h-auto w-full rounded-(--ck-radius) object-cover shadow-[0_24px_48px_-24px_rgb(16_24_40/0.25)]"
            />
            <figcaption className={CAPTION}>
              {villageName ?? "Desa"} · {wilayah.kecamatan ?? (location || "Wilayah desa")}
            </figcaption>
          </figure>
        ) : null}
      </header>

      <div className="grid grid-cols-[230px_minmax(0,1fr)] items-start gap-6 pt-8 max-[900px]:grid-cols-1">
        <nav
          className="sticky top-[5.2rem] rounded-(--ck-radius) border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] bg-(--ck-surface) p-[1.2rem] shadow-[var(--ck-shadow)] max-[900px]:static"
          aria-label="Daftar isi profil desa"
        >
          <strong className="mb-[0.7rem] block text-[0.72rem] uppercase tracking-[0.14em]">
            Daftar isi
          </strong>
          <ol className="m-0 grid list-none gap-[0.3rem] p-0">
            {DAFTAR_ISI.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex items-center gap-[0.6rem] rounded-xl px-3 py-[0.55rem] text-[0.87rem] font-bold text-[color-mix(in_srgb,var(--ck-ink)_76%,var(--ck-muted))] hover:bg-[color-mix(in_srgb,var(--ck-accent)_8%,var(--ck-surface))] hover:text-(--ck-accent)"
                >
                  <b
                    aria-hidden="true"
                    className="grid h-[1.6rem] w-[1.6rem] flex-none place-items-center rounded-lg bg-[color-mix(in_srgb,var(--ck-accent)_12%,var(--ck-surface))] text-[0.68rem] text-(--ck-accent)"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </b>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid min-w-0 gap-6">
          <section className={BAGIAN} id="tentang">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>01 · Tentang</p>
              <h2 className={BAGIAN_JUDUL}>{villageName ?? "Desa"}</h2>
            </header>
            <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(230px,0.7fr)] items-start gap-[1.8rem] max-[900px]:grid-cols-1">
              <p className={TEKS_BADAN}>{tentang.teks}</p>
              {tentang.fotoUrl ? (
                <figure className="m-0">
                  <Image
                    src={tentang.fotoUrl}
                    alt={tentang.fotoAlt}
                    width={420}
                    height={300}
                    unoptimized
                    className="h-auto w-full rounded-2xl object-cover"
                  />
                  <figcaption className={CAPTION}>
                    {tentang.kepalaDesaNama ?? tentang.fotoAlt}
                    {tentang.kepalaDesaJabatan ? ` · ${tentang.kepalaDesaJabatan}` : null}
                  </figcaption>
                </figure>
              ) : null}
            </div>
            <dl className={FAKTA}>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Tahun berdiri</dt>
                <dd className={FAKTA_NILAI}>{fakta.tahunBerdiri}</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Penduduk</dt>
                <dd className={FAKTA_NILAI}>{fakta.penduduk}</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Kepala keluarga</dt>
                <dd className={FAKTA_NILAI}>{fakta.keluarga}</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Luas wilayah</dt>
                <dd className={FAKTA_NILAI}>{fakta.luasWilayah}</dd>
              </div>
            </dl>
          </section>

          <section className={BAGIAN} id="sejarah">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>02 · Sejarah</p>
              <h2 className={BAGIAN_JUDUL}>Jejak perjalanan desa</h2>
            </header>
            <p className={TEKS_BADAN}>
              {sejarah.teks || "Sejarah desa belum dipublikasikan oleh pemerintah desa."}
            </p>
            {sejarah.fotoUrl ? (
              <figure className="m-0 mt-[1.4rem]">
                <Image
                  src={sejarah.fotoUrl}
                  alt="Dokumentasi sejarah desa"
                  width={960}
                  height={420}
                  unoptimized
                  className="aspect-[16/7] h-auto w-full rounded-2xl object-cover"
                />
              </figure>
            ) : null}
            <p className={TAUTAN}>
              <Link href="/sejarah" className={TAUTAN_LINK}>
                Sejarah lengkap →
              </Link>
            </p>
          </section>

          <section className={BAGIAN} id="visi-misi">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>03 · Arah</p>
              <h2 className={BAGIAN_JUDUL}>Visi &amp; misi</h2>
            </header>
            <blockquote className="mb-[1.3rem] rounded-[18px] bg-[linear-gradient(125deg,var(--ck-panel),var(--ck-panel-pekat))] p-[clamp(1.3rem,3vw,2rem)] text-[clamp(1.3rem,2.4vw,1.8rem)] font-bold leading-[1.4] text-white">
              {visi || "Visi desa belum dipublikasikan."}
            </blockquote>
            {misi.length ? (
              <ol className={DAFTAR_BERNOMOR}>
                {misi.map((item, index) => (
                  <li key={index} className="grid grid-cols-[auto_1fr] items-start gap-[0.85rem]">
                    <b aria-hidden="true" className={NOMOR}>
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    <span className="text-[0.92rem] leading-[1.6]">{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={KOSONG}>Misi desa belum dipublikasikan.</p>
            )}
            <p className={TAUTAN}>
              <Link href="/visi-misi" className={TAUTAN_LINK}>
                Visi &amp; misi lengkap →
              </Link>
            </p>
          </section>

          <section className={BAGIAN} id="wilayah">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>04 · Letak</p>
              <h2 className={BAGIAN_JUDUL}>Wilayah administratif</h2>
            </header>
            <p className={TEKS_BADAN}>
              {villageName ?? "Desa"} berada di{" "}
              {location || "wilayah administratif yang belum dilengkapi"}.
            </p>
            <dl className={FAKTA}>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Kecamatan</dt>
                <dd className={FAKTA_NILAI}>{wilayah.kecamatan || "Belum diisi"}</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Kabupaten</dt>
                <dd className={FAKTA_NILAI}>{wilayah.kabupaten || "Belum diisi"}</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Provinsi</dt>
                <dd className={FAKTA_NILAI}>{wilayah.provinsi || "Belum diisi"}</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Dusun</dt>
                <dd className={FAKTA_NILAI}>
                  {wilayah.dusun.length ? wilayah.dusun.join(" · ") : "Belum diisi"}
                </dd>
              </div>
            </dl>
            {wilayah.mapUrl ? (
              <p className={TAUTAN}>
                <a href={wilayah.mapUrl} target="_blank" rel="noreferrer" className={TAUTAN_LINK}>
                  Buka peta lokasi ↗
                </a>
              </p>
            ) : null}
          </section>

          <section className={BAGIAN} id="potensi">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>05 · Kekuatan</p>
              <h2 className={BAGIAN_JUDUL}>Potensi desa</h2>
            </header>
            {potensi.length ? (
              <ol className={DAFTAR_BERNOMOR}>
                {potensi.map((item, index) => (
                  <li
                    key={index}
                    className="grid grid-cols-[auto_1fr] items-start gap-[0.85rem] rounded-2xl border border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] bg-(--ck-surface) bg-[right_12px_bottom_10px] bg-[length:34px] bg-no-repeat p-[1rem_1.1rem]"
                    style={{ backgroundImage: `url(${iconPotensi.src})` } as CSSProperties}
                  >
                    <b aria-hidden="true" className={NOMOR}>
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    <div>
                      <strong className="block text-[1.02rem]">{item.judul}</strong>
                      {item.ringkasan ? (
                        <p className="mt-[0.3rem] text-[0.86rem] leading-[1.55] text-(--ck-muted)">
                          {item.ringkasan}
                        </p>
                      ) : null}
                      {item.lokasi ? (
                        <small className="mt-[0.35rem] block text-[0.74rem] font-extrabold uppercase tracking-[0.05em] text-(--ck-accent-2)">
                          {item.lokasi}
                        </small>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={KOSONG}>Informasi potensi desa belum dipublikasikan.</p>
            )}
            <p className={TAUTAN}>
              <Link href="/potensi" className={TAUTAN_LINK}>
                Semua potensi →
              </Link>
            </p>
          </section>

          <section className={BAGIAN} id="sarana-prasarana">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>06 · Fasilitas</p>
              <h2 className={BAGIAN_JUDUL}>Sarana &amp; prasarana</h2>
            </header>
            {sarana.length ? (
              <ol className={DAFTAR_BERNOMOR}>
                {sarana.map((item, index) => (
                  <li key={index} className="grid grid-cols-[auto_1fr] items-start gap-[0.85rem]">
                    <b aria-hidden="true" className={NOMOR}>
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    <div>
                      <strong className="block text-[1.02rem]">{item.nama}</strong>
                      {item.keterangan ? (
                        <p className="mt-[0.3rem] text-[0.86rem] leading-[1.55] text-(--ck-muted)">
                          {item.keterangan}
                        </p>
                      ) : null}
                      {item.lokasi ? (
                        <small className="mt-[0.35rem] block text-[0.74rem] font-extrabold uppercase tracking-[0.05em] text-(--ck-accent-2)">
                          {item.lokasi}
                        </small>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={KOSONG}>
                Data sarana dan prasarana desa belum tersedia untuk ditampilkan.
              </p>
            )}
          </section>

          <section className={BAGIAN} id="data-umum">
            <header className={BAGIAN_KEPALA}>
              <p className={RUBRIK}>07 · Angka</p>
              <h2 className={BAGIAN_JUDUL}>Data umum</h2>
            </header>
            <dl className={FAKTA}>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Jumlah penduduk</dt>
                <dd className={FAKTA_NILAI}>{dataUmum.penduduk} jiwa</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Kepala keluarga</dt>
                <dd className={FAKTA_NILAI}>{dataUmum.keluarga} KK</dd>
              </div>
              <div className={FAKTA_SEL}>
                <dt className={FAKTA_LABEL}>Dusun terdata</dt>
                <dd className={FAKTA_NILAI}>{dataUmum.dusun} dusun</dd>
              </div>
            </dl>
            <p className={TAUTAN}>
              <Link href="/statistik" className={TAUTAN_LINK}>
                Statistik lengkap →
              </Link>
            </p>
          </section>

          <p className={TAUTAN}>
            <a href="#tentang" className={TAUTAN_LINK}>
              ↑ Kembali ke atas
            </a>
          </p>
        </div>
      </div>
    </article>
  );
}

function dossierMeta(...bagian: (string | null | undefined)[]): string {
  const isi = bagian.map((item) => (item ?? "").trim()).filter(Boolean);
  return isi.length ? isi.join(" · ") : "Profil desa";
}
