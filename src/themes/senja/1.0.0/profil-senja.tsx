import Image from "next/image";
import Link from "next/link";

import type { ThemeProfilData } from "../../types";

/**
 * Halaman Profil Desa native `senja@1.0.0`.
 *
 * Dossier hangat bernuansa senja: breadcrumb, daftar isi, tentang desa
 * beserta kepala desa, fakta ringkas, sejarah, visi-misi, wilayah dengan
 * peta, potensi, sarana-prasarana, dan data umum. Seluruh nilai berasal
 * dari `ThemeProfilData` yang disiapkan route dari use case tenant.
 */
const NAV = [
  { id: "tentang", label: "Tentang" },
  { id: "sejarah", label: "Sejarah" },
  { id: "visi-misi", label: "Visi & Misi" },
  { id: "wilayah", label: "Wilayah" },
  { id: "potensi", label: "Potensi" },
  { id: "sarana-prasarana", label: "Sarana" },
  { id: "data-umum", label: "Data Umum" },
];

const CRUMB = "m-0 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-(--sj-redup)";
const CRUMB_TAUTAN = "text-(--sj-oranye) no-underline hover:underline";
const JUDUL_BAGIAN =
  "m-0 font-(--sj-kepala) text-[28px] leading-[1.2] font-bold text-(--sj-teks) text-balance";
const BAGIAN_PROFIL =
  "flex flex-col gap-[18px] rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-7 shadow-(--sj-bayang) scroll-mt-6 max-[620px]:p-5";
const FAKTA_GRID = "m-0 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1";
const FAKTA_SEL = "rounded-[12px] bg-(--sj-krem) p-4";
const FAKTA_DT = "text-[13px] text-(--sj-redup)";
const FAKTA_DD = "mt-1 font-(--sj-kepala) text-[19px] font-bold";

export function ProfilSenja({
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
    <div className="flex flex-col gap-6" data-native="senja">
      <nav className={CRUMB} aria-label="Breadcrumb">
        <Link href="/" className={CRUMB_TAUTAN}>
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Profil Desa</span>
      </nav>

      <header className="relative overflow-hidden rounded-(--sj-radius)">
        {heroImageUrl ? (
          <span className="relative block aspect-[21/7] overflow-hidden">
            <Image
              src={heroImageUrl}
              alt={villageName ?? "Profil desa"}
              fill
              unoptimized
              sizes="100vw"
              className="object-cover"
            />
          </span>
        ) : null}
        <div className="bg-(--sj-gelap) px-7 py-6 text-[#fff7ed]">
          <p className="m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#fde68a]">
            Profil desa
          </p>
          <h1 className="m-0 font-(--sj-kepala) text-[34px] text-balance">
            {villageName ?? "Profil Desa"}
          </h1>
          {location ? <p className="mt-1.5 text-[rgba(255,247,237,0.85)]">{location}</p> : null}
        </div>
      </header>

      <nav className="flex flex-wrap gap-2" aria-label="Daftar isi profil desa">
        {NAV.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="rounded-full border border-(--sj-garis) bg-(--sj-permukaan) px-4 py-[9px] text-[14px] font-semibold text-(--sj-teks) no-underline hover:border-(--sj-amber) hover:text-(--sj-oranye)"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section className={BAGIAN_PROFIL} id="tentang" aria-labelledby="senja-tentang">
        <h2 id="senja-tentang" className={JUDUL_BAGIAN}>
          Tentang desa
        </h2>
        <div className="grid grid-cols-[minmax(0,1fr)_220px] items-start gap-7 max-[900px]:grid-cols-1">
          <p className="m-0 leading-[1.75]">{tentang.teks}</p>
          <aside className="flex flex-col items-center gap-1.5 rounded-[calc(var(--sj-radius)-6px)] bg-(--sj-krem) p-5 text-center">
            {tentang.fotoUrl ? (
              <span className="relative block h-[140px] w-[120px] overflow-hidden rounded-2xl border-2 border-(--sj-amber)">
                <Image
                  src={tentang.fotoUrl}
                  alt={tentang.fotoAlt}
                  fill
                  unoptimized
                  sizes="160px"
                  className="object-cover"
                />
              </span>
            ) : null}
            <strong className="font-(--sj-kepala) text-[17px]">
              {tentang.kepalaDesaNama ?? "Pemerintah Desa"}
            </strong>
            {tentang.kepalaDesaJabatan ? (
              <small className="text-[13px] text-(--sj-redup)">{tentang.kepalaDesaJabatan}</small>
            ) : null}
          </aside>
        </div>
        <dl className={FAKTA_GRID}>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Berdiri</dt>
            <dd className={FAKTA_DD}>{fakta.tahunBerdiri}</dd>
          </div>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Penduduk</dt>
            <dd className={FAKTA_DD}>{fakta.penduduk}</dd>
          </div>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Keluarga</dt>
            <dd className={FAKTA_DD}>{fakta.keluarga}</dd>
          </div>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Luas wilayah</dt>
            <dd className={FAKTA_DD}>{fakta.luasWilayah}</dd>
          </div>
        </dl>
      </section>

      <section className={BAGIAN_PROFIL} id="sejarah" aria-labelledby="senja-sejarah">
        <h2 id="senja-sejarah" className={JUDUL_BAGIAN}>
          Sejarah desa
        </h2>
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start gap-7 max-[900px]:grid-cols-1">
          <p className="m-0 leading-[1.75]">{sejarah.teks}</p>
          {sejarah.fotoUrl ? (
            <span className="relative block aspect-[4/3] overflow-hidden rounded-[calc(var(--sj-radius)-6px)]">
              <Image
                src={sejarah.fotoUrl}
                alt="Sejarah desa"
                fill
                unoptimized
                sizes="520px"
                className="object-cover"
              />
            </span>
          ) : null}
        </div>
      </section>

      <section className={BAGIAN_PROFIL} id="visi-misi" aria-labelledby="senja-visi">
        <h2 id="senja-visi" className={JUDUL_BAGIAN}>
          Visi & misi
        </h2>
        <blockquote className="m-0 rounded-r-[14px] border-l-[6px] border-l-(--sj-amber) bg-[linear-gradient(120deg,#fff7ed,#ffedd5)] px-[26px] py-[22px] font-(--sj-kepala) text-[20px] italic leading-[1.6]">
          {visi}
        </blockquote>
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {misi.map((item, index) => (
            <li key={index} className="flex items-start gap-[14px] leading-[1.65]">
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-(--sj-tombol) text-[14px] font-bold text-[#fff7ed]"
              >
                {index + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className={BAGIAN_PROFIL} id="wilayah" aria-labelledby="senja-wilayah">
        <h2 id="senja-wilayah" className={JUDUL_BAGIAN}>
          Wilayah administratif
        </h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 max-[620px]:grid-cols-1">
          {wilayah.kecamatan ? (
            <li className="flex flex-col gap-0.5 rounded-[12px] bg-(--sj-krem) px-4 py-[14px]">
              <span className="text-[13px] text-(--sj-redup)">Kecamatan</span>
              <strong className="text-[16px]">{wilayah.kecamatan}</strong>
            </li>
          ) : null}
          {wilayah.kabupaten ? (
            <li className="flex flex-col gap-0.5 rounded-[12px] bg-(--sj-krem) px-4 py-[14px]">
              <span className="text-[13px] text-(--sj-redup)">Kabupaten</span>
              <strong className="text-[16px]">{wilayah.kabupaten}</strong>
            </li>
          ) : null}
          {wilayah.provinsi ? (
            <li className="flex flex-col gap-0.5 rounded-[12px] bg-(--sj-krem) px-4 py-[14px]">
              <span className="text-[13px] text-(--sj-redup)">Provinsi</span>
              <strong className="text-[16px]">{wilayah.provinsi}</strong>
            </li>
          ) : null}
          {wilayah.dusun.length > 0 ? (
            <li className="flex flex-col gap-0.5 rounded-[12px] bg-(--sj-krem) px-4 py-[14px]">
              <span className="text-[13px] text-(--sj-redup)">Dusun</span>
              <strong className="text-[16px]">{wilayah.dusun.join(", ")}</strong>
            </li>
          ) : null}
        </ul>
        {wilayah.mapUrl ? (
          <iframe
            className="min-h-[320px] w-full rounded-[calc(var(--sj-radius)-6px)] border border-(--sj-garis)"
            title={`Peta ${villageName ?? "desa"}`}
            src={wilayah.mapUrl}
            loading="lazy"
          />
        ) : null}
      </section>

      {potensi.length > 0 ? (
        <section className={BAGIAN_PROFIL} id="potensi" aria-labelledby="senja-potensi">
          <h2 id="senja-potensi" className={JUDUL_BAGIAN}>
            Potensi desa
          </h2>
          <ul className="m-0 grid list-none grid-cols-3 gap-[14px] p-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
            {potensi.map((item) => (
              <li
                key={item.judul}
                className="flex flex-col gap-1.5 rounded-[14px] border border-(--sj-garis) bg-(--sj-krem) p-5"
              >
                <strong className="font-(--sj-kepala) text-[17px]">{item.judul}</strong>
                {item.ringkasan ? (
                  <p className="m-0 text-[14px] leading-[1.6] text-(--sj-redup)">
                    {item.ringkasan}
                  </p>
                ) : null}
                {item.lokasi ? (
                  <span className="text-[13px] font-semibold text-(--sj-oranye)">
                    {item.lokasi}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sarana.length > 0 ? (
        <section className={BAGIAN_PROFIL} id="sarana-prasarana" aria-labelledby="senja-sarana">
          <h2 id="senja-sarana" className={JUDUL_BAGIAN}>
            Sarana & prasarana
          </h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {sarana.map((item) => (
              <li
                key={item.nama}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-b-(--sj-garis) py-[14px] last:border-b-0"
              >
                <strong className="text-[16px]">{item.nama}</strong>
                {item.keterangan ? (
                  <p className="m-0 basis-full text-[14px] leading-[1.6] text-(--sj-redup)">
                    {item.keterangan}
                  </p>
                ) : null}
                {item.lokasi ? (
                  <span className="ml-auto text-[13px] font-semibold text-(--sj-oranye)">
                    {item.lokasi}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={BAGIAN_PROFIL} id="data-umum" aria-labelledby="senja-data-umum">
        <h2 id="senja-data-umum" className={JUDUL_BAGIAN}>
          Data umum desa
        </h2>
        <dl className={FAKTA_GRID}>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Penduduk</dt>
            <dd className={FAKTA_DD}>{dataUmum.penduduk}</dd>
          </div>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Keluarga</dt>
            <dd className={FAKTA_DD}>{dataUmum.keluarga}</dd>
          </div>
          <div className={FAKTA_SEL}>
            <dt className={FAKTA_DT}>Dusun</dt>
            <dd className={FAKTA_DD}>{dataUmum.dusun}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
