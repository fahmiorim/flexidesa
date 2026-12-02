import Image from "next/image";
import Link from "next/link";

import type { ThemeProfilData } from "../../types";

/**
 * Halaman Profil Desa `songket@1.0.0`.
 *
 * Menyusun dossier desa dengan bahasa visual Songket: kepala halaman zamrud
 * pekat berpola, sampul foto berbingkai emas, daftar isi lengket di kiri,
 * dan panel kanan berisi tentang, sejarah, visi & misi, wilayah, potensi,
 * sarana, serta data umum. Seluruh nilai berasal dari `ThemeProfilData`,
 * sehingga tidak ada field profil yang hilang.
 */
const DAFTAR_ISI = [
  { href: "#tentang", label: "Tentang desa" },
  { href: "#sejarah", label: "Sejarah" },
  { href: "#visi-misi", label: "Visi & misi" },
  { href: "#wilayah", label: "Wilayah" },
  { href: "#potensi", label: "Potensi" },
  { href: "#sarana-prasarana", label: "Sarana" },
  { href: "#data-umum", label: "Data umum" },
];

export function ProfilSongket({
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
    <article className="block w-full" data-native="songket">
      <header className="relative overflow-hidden mt-0 -mx-6 mb-0 pt-8.5 px-6 pb-11 bg-(--sk-panel-pekat) text-[#ffffff] [&>_*:not(.profilPola)]:relative [&>_*:not(.profilPola)]:w-[min(1080px,100%)] [&>_*:not(.profilPola)]:mx-auto max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-6.5 max-[620px]:px-4 max-[620px]:pb-8">
        <span
          className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_88%_8%,rgba(217,119,6,0.22)_0%,transparent_44%),radial-gradient(circle_at_6%_96%,rgba(16,185,129,0.16)_0%,transparent_44%)]"
          aria-hidden="true"
        />
        <nav
          className="flex items-center gap-2 mb-3.5 text-[rgba(214,232,222,0.72)] text-xs font-semibold [&_a]:text-[rgba(214,232,222,0.9)] [&_[aria-current='page']]:text-[#fbd48d] crumb"
          aria-label="Breadcrumb"
        >
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Profil Desa</span>
        </nav>
        <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
          Dossier desa
        </p>
        <h1 className="mt-1.5 text-[#ffffff] text-[clamp(30px,4vw,46px)] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-[#fbd48d]">
          Profil <em>{villageName ?? "Desa"}</em>
        </h1>
        <p className="mt-2 max-w-[70ch] text-[rgba(214,232,222,0.8)] text-[13px]">
          {meta(location, wilayah.kecamatan, wilayah.kabupaten)}
        </p>
        {heroImageUrl ? (
          <figure className="relative mt-5.5 mx-0 mb-0 overflow-hidden rounded-(--sk-radius) border border-[color-mix(in_srgb,var(--sk-emas)_38%,transparent)] shadow-[0_12px_32px_-24px_rgba(0,0,0,0.35)] [&_img]:block [&_img]:w-full [&_img]:h-auto [&_img]:object-cover [&_figcaption]:py-2.5 [&_figcaption]:px-3.5 [&_figcaption]:bg-[color-mix(in_srgb,var(--sk-lebih-pekat)_90%,transparent)] [&_figcaption]:text-[rgba(230,239,233,0.8)] [&_figcaption]:text-[11px]">
            <Image
              src={heroImageUrl}
              alt={`Dokumentasi ${villageName ?? "desa"}`}
              width={1280}
              height={520}
              unoptimized
            />
            <figcaption>
              {villageName ?? "Desa"} · {wilayah.kecamatan ?? (location || "Wilayah desa")}
            </figcaption>
          </figure>
        ) : null}
      </header>

      <div className="grid grid-cols-[minmax(0,240px)_minmax(0,1fr)] gap-7.5 w-[min(1080px,100%)] mt-8.5 mx-[auto] mb-0 items-start max-[900px]:grid-cols-1 max-[900px]:gap-5">
        <nav
          className="sticky top-24 flex flex-col gap-2.5 p-4.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [&>_strong]:text-(--sk-emas) [&>_strong]:text-[10px] [&>_strong]:font-extrabold [&>_strong]:tracking-[0.14em] [&>_strong]:uppercase max-[900px]:static max-[900px]:order-[-1]"
          aria-label="Daftar isi profil desa"
        >
          <strong>Daftar isi</strong>
          <ol className="flex flex-col gap-0.5 [&_a]:flex [&_a]:items-center [&_a]:gap-2.5 [&_a]:py-2 [&_a]:px-2.5 [&_a]:rounded-[10px] [&_a]:text-(--sk-redup) [&_a]:text-[13px] [&_a]:font-semibold [&_a:hover]:bg-[color-mix(in_srgb,var(--sk-emas)_12%,transparent)] [&_a:hover]:text-(--sk-aksen-teks) [&_b]:text-[color-mix(in_srgb,var(--sk-pekat)_45%,transparent)] [&_b]:font-(--sk-mono) [&_b]:text-[10px] [&_b]:font-bold max-[900px]:flex-row max-[900px]:flex-wrap max-[900px]:gap-1.5 max-[900px]:[&_a]:py-[7px] max-[900px]:[&_a]:px-2.5 max-[900px]:[&_a]:border max-[900px]:[&_a]:border-(--sk-garis)">
            {DAFTAR_ISI.map((item, index) => (
              <li key={item.href}>
                <a href={item.href}>
                  <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-6.5 min-w-0 max-[620px]:gap-4.5">
          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="tentang"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                01 · Tentang
              </p>
              <h2>{villageName ?? "Desa"}</h2>
            </header>
            <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-5 items-start max-[900px]:grid-cols-1">
              <p className="text-(--sk-redup) text-sm leading-[1.85] first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:mb-0 first-letter:ml-0 first-letter:text-(--sk-aksen-teks) first-letter:font-(--sk-kepala) first-letter:text-[44px] first-letter:font-extrabold first-letter:leading-[0.8]">
                {tentang.teks}
              </p>
              {tentang.fotoUrl ? (
                <figure className="m-0 [&_img]:w-full [&_img]:h-auto [&_img]:rounded-[14px] [&_img]:border [&_img]:border-[color-mix(in_srgb,var(--sk-emas)_32%,transparent)] [&_figcaption]:mt-1.5 [&_figcaption]:text-(--sk-redup) [&_figcaption]:text-[11px]">
                  <Image
                    src={tentang.fotoUrl}
                    alt={tentang.fotoAlt}
                    width={420}
                    height={300}
                    unoptimized
                  />
                  <figcaption>
                    {tentang.kepalaDesaNama ?? tentang.fotoAlt}
                    {tentang.kepalaDesaJabatan ? ` · ${tentang.kepalaDesaJabatan}` : null}
                  </figcaption>
                </figure>
              ) : null}
            </div>
            <dl className="grid grid-cols-4 gap-2.5 mt-4.5 mx-0 mb-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Tahun berdiri</dt>
                <dd>{fakta.tahunBerdiri}</dd>
              </div>
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Penduduk</dt>
                <dd>{fakta.penduduk}</dd>
              </div>
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Kepala keluarga</dt>
                <dd>{fakta.keluarga}</dd>
              </div>
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Luas wilayah</dt>
                <dd>{fakta.luasWilayah}</dd>
              </div>
            </dl>
          </section>

          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="sejarah"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                02 · Sejarah
              </p>
              <h2>Jejak perjalanan desa</h2>
            </header>
            <p>{sejarah.teks || "Sejarah desa belum dipublikasikan oleh pemerintah desa."}</p>
            {sejarah.fotoUrl ? (
              <figure className="mt-3.5 mx-0 mb-0 [&_img]:w-full [&_img]:h-auto [&_img]:rounded-[14px]">
                <Image
                  src={sejarah.fotoUrl}
                  alt="Dokumentasi sejarah desa"
                  width={960}
                  height={420}
                  unoptimized
                />
              </figure>
            ) : null}
            <p className="mt-3.5 text-(--sk-aksen-teks) text-[13px] font-bold">
              <Link href="/sejarah">Sejarah lengkap →</Link>
            </p>
          </section>

          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="visi-misi"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                03 · Arah pembangunan
              </p>
              <h2>Visi &amp; misi</h2>
            </header>
            <blockquote className="m-0 py-5 px-5.5 border-l-3 border-l-(--sk-emas) rounded-tr-(--sk-radius) rounded-br-(--sk-radius) bg-[color-mix(in_srgb,var(--sk-emas)_10%,transparent)] text-(--sk-aksen-teks) font-(--sk-kepala) text-[clamp(15px,1.7vw,18px)] font-semibold leading-[1.6] italic">
              {visi || "Visi desa belum dipublikasikan."}
            </blockquote>
            {misi.length ? (
              <ol className="flex flex-col gap-2 mt-4 [&_li]:flex [&_li]:gap-3 [&_li]:py-2.5 [&_li]:px-3 [&_li]:border [&_li]:border-(--sk-garis) [&_li]:rounded-[12px] [&_li]:bg-(--sk-kartu) [&_li]:text-(--sk-tinta) [&_li]:text-[13px] [&_li]:leading-[1.65] [&_b]:flex-[none] [&_b]:text-(--sk-emas) [&_b]:font-(--sk-mono) [&_b]:text-[11px] [&_b]:font-extrabold">
                {misi.map((item, index) => (
                  <li key={index}>
                    <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="py-4.5 px-5 border border-dashed border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) text-(--sk-redup) text-[13px]">
                Misi desa belum dipublikasikan.
              </p>
            )}
            <p className="mt-3.5 text-(--sk-aksen-teks) text-[13px] font-bold">
              <Link href="/visi-misi">Visi &amp; misi lengkap →</Link>
            </p>
          </section>

          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="wilayah"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                04 · Letak dan batas
              </p>
              <h2>Wilayah administratif</h2>
            </header>
            <p>
              {villageName ?? "Desa"} berada di{" "}
              {location || "wilayah administratif yang belum dilengkapi"}.
            </p>
            <dl className="grid grid-cols-2 gap-2.5 mt-3.5 mx-0 mb-0 [&>_div]:flex [&>_div]:items-baseline [&>_div]:justify-between [&>_div]:gap-2.5 [&>_div]:py-2.5 [&>_div]:px-3 [&>_div]:border-b [&>_div]:border-b-(--sk-garis) [&_dt]:text-(--sk-redup) [&_dt]:text-[11px] [&_dt]:font-bold [&_dt]:tracking-[0.04em] [&_dt]:uppercase [&_dd]:m-0 [&_dd]:text-(--sk-tinta) [&_dd]:text-[13px] [&_dd]:font-semibold [&_dd]:text-right max-[620px]:grid-cols-1">
              <div>
                <dt>Kecamatan</dt>
                <dd>{wilayah.kecamatan || "Belum diisi"}</dd>
              </div>
              <div>
                <dt>Kabupaten</dt>
                <dd>{wilayah.kabupaten || "Belum diisi"}</dd>
              </div>
              <div>
                <dt>Provinsi</dt>
                <dd>{wilayah.provinsi || "Belum diisi"}</dd>
              </div>
              <div>
                <dt>Dusun</dt>
                <dd>{wilayah.dusun.length ? wilayah.dusun.join(" · ") : "Belum diisi"}</dd>
              </div>
            </dl>
            {wilayah.mapUrl ? (
              <p className="mt-3.5 text-(--sk-aksen-teks) text-[13px] font-bold">
                <a href={wilayah.mapUrl} target="_blank" rel="noreferrer">
                  Buka peta lokasi ↗
                </a>
              </p>
            ) : null}
          </section>

          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="potensi"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                05 · Kekuatan desa
              </p>
              <h2>Potensi desa</h2>
            </header>
            {potensi.length ? (
              <ol className="flex flex-col gap-2.5 [&_li]:flex [&_li]:gap-3 [&_li]:py-3 [&_li]:px-3.5 [&_li]:border [&_li]:border-(--sk-garis) [&_li]:rounded-[12px] [&_li]:bg-(--sk-kartu) [&_b]:flex-[none] [&_b]:text-(--sk-emas) [&_b]:font-(--sk-mono) [&_b]:text-[11px] [&_b]:font-extrabold [&_strong]:block [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm [&_p]:mt-1 [&_p]:mx-0 [&_p]:mb-0 [&_p]:text-(--sk-redup) [&_p]:text-[13px] [&_p]:leading-[1.6] [&_small]:block [&_small]:mt-1 [&_small]:text-(--sk-emas) [&_small]:text-[11px] [&_small]:font-semibold">
                {potensi.map((item, index) => (
                  <li key={index}>
                    <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                    <div>
                      <strong>{item.judul}</strong>
                      {item.ringkasan ? <p>{item.ringkasan}</p> : null}
                      {item.lokasi ? <small>{item.lokasi}</small> : null}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="py-4.5 px-5 border border-dashed border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) text-(--sk-redup) text-[13px]">
                Informasi potensi desa belum dipublikasikan.
              </p>
            )}
            <p className="mt-3.5 text-(--sk-aksen-teks) text-[13px] font-bold">
              <Link href="/potensi">Semua potensi →</Link>
            </p>
          </section>

          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="sarana-prasarana"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                06 · Fasilitas umum
              </p>
              <h2>Sarana &amp; prasarana</h2>
            </header>
            {sarana.length ? (
              <ol className="flex flex-col gap-2.5 [&_li]:flex [&_li]:gap-3 [&_li]:py-3 [&_li]:px-3.5 [&_li]:border [&_li]:border-(--sk-garis) [&_li]:rounded-[12px] [&_li]:bg-(--sk-kartu) [&_b]:flex-[none] [&_b]:text-(--sk-emas) [&_b]:font-(--sk-mono) [&_b]:text-[11px] [&_b]:font-extrabold [&_strong]:block [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm [&_p]:mt-1 [&_p]:mx-0 [&_p]:mb-0 [&_p]:text-(--sk-redup) [&_p]:text-[13px] [&_p]:leading-[1.6] [&_small]:block [&_small]:mt-1 [&_small]:text-(--sk-emas) [&_small]:text-[11px] [&_small]:font-semibold">
                {sarana.map((item, index) => (
                  <li key={index}>
                    <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                    <div>
                      <strong>{item.nama}</strong>
                      {item.keterangan ? <p>{item.keterangan}</p> : null}
                      {item.lokasi ? <small>{item.lokasi}</small> : null}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="py-4.5 px-5 border border-dashed border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) text-(--sk-redup) text-[13px]">
                Data sarana dan prasarana desa belum tersedia untuk ditampilkan.
              </p>
            )}
          </section>

          <section
            className="p-6 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[620px]:p-4.5"
            id="data-umum"
          >
            <header className="mb-3.5 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(19px,2.2vw,24px)] [&_h2]:font-extrabold">
              <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                07 · Angka ringkas
              </p>
              <h2>Data umum desa</h2>
            </header>
            <dl className="grid grid-cols-4 gap-2.5 mt-4.5 mx-0 mb-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Jumlah penduduk</dt>
                <dd>{dataUmum.penduduk} jiwa</dd>
              </div>
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Kepala keluarga</dt>
                <dd>{dataUmum.keluarga} KK</dd>
              </div>
              <div className="p-3 border border-(--sk-garis) rounded-[12px] bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kartu))] [&_dt]:text-(--sk-redup) [&_dt]:text-[10px] [&_dt]:font-bold [&_dt]:tracking-[0.06em] [&_dt]:uppercase [&_dd]:mt-1 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:text-(--sk-tinta) [&_dd]:font-(--sk-mono) [&_dd]:text-[15px] [&_dd]:font-bold">
                <dt>Dusun terdata</dt>
                <dd>{dataUmum.dusun} dusun</dd>
              </div>
            </dl>
            <p className="mt-3.5 text-(--sk-aksen-teks) text-[13px] font-bold">
              <Link href="/statistik">Statistik lengkap →</Link>
            </p>
          </section>

          <p className="text-right text-xs font-bold">
            <a href="#tentang">↑ Kembali ke atas</a>
          </p>
        </div>
      </div>
    </article>
  );
}

function meta(...bagian: (string | null | undefined)[]): string {
  const isi = bagian.map((item) => (item ?? "").trim()).filter(Boolean);
  return isi.length ? isi.join(" · ") : "Profil desa";
}
