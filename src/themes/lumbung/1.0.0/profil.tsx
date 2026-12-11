import Image from "next/image";
import Link from "next/link";

import type { ThemeProfilData } from "../../types";
import {
  EYEBROW,
  FOTO_DESA,
  IKON,
  Ikon,
  KARTU,
  KepalaSeksi,
  Kosong,
  REDUP,
  SERIF,
  SpandukHalaman,
  TAUTAN,
} from "./ui";

/**
 * Profil Desa `lumbung@1.0.0`: spanduk foto, navigasi bab, lalu Tentang,
 * Sejarah, Visi & Misi, Wilayah, Potensi, Sarana & Prasarana, dan Data Umum.
 * Anchor memakai id yang sama dengan halaman bersama agar alias
 * `/profil/sejarah` dan `/profil/visi-misi` tetap mendarat di bab yang benar.
 */

const BAB = [
  { href: "#tentang", label: "Tentang" },
  { href: "#sejarah", label: "Sejarah" },
  { href: "#visi-misi", label: "Visi & Misi" },
  { href: "#wilayah", label: "Wilayah" },
  { href: "#potensi", label: "Potensi" },
  { href: "#sarana-prasarana", label: "Sarana" },
  { href: "#data-umum", label: "Data Umum" },
];

const SEKSI = "scroll-mt-24";

export function ProfilLumbung(props: ThemeProfilData) {
  const nama = props.villageName ?? "Desa";
  const { tentang, fakta, sejarah, wilayah } = props;
  const faktaDaftar = [
    { label: "Tahun berdiri", nilai: fakta.tahunBerdiri },
    { label: "Penduduk", nilai: fakta.penduduk },
    { label: "Kepala keluarga", nilai: fakta.keluarga },
    { label: "Luas wilayah", nilai: fakta.luasWilayah },
  ];
  const administratif = [
    { label: "Kecamatan", nilai: wilayah.kecamatan },
    { label: "Kabupaten", nilai: wilayah.kabupaten },
    { label: "Provinsi", nilai: wilayah.provinsi },
  ];

  return (
    <div className="grid min-w-0 gap-12 [&>*]:min-w-0">
      <SpandukHalaman
        gambarUrl={props.heroImageUrl}
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Desa"
        judul="Mengenal"
        aksen={nama}
        deskripsi={props.location || undefined}
      />

      <nav
        aria-label="Bab profil desa"
        className="sticky top-3 z-10 -mt-6 overflow-x-auto rounded-full border border-[#ead9bd] bg-[#fffdf8]/95 p-1.5 shadow-[0_10px_30px_-22px_rgb(58_42_20/0.45)] backdrop-blur"
      >
        <ul className="m-0 flex w-max list-none gap-1 p-0">
          {BAB.map((bab) => (
            <li key={bab.href}>
              <a
                href={bab.href}
                className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold text-(--public-text,#2f241b) no-underline hover:bg-[#f3ead8]"
              >
                {bab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="tentang" aria-labelledby="judul-tentang" className={SEKSI}>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(220px,280px)] items-start gap-10 max-[860px]:grid-cols-1">
          <div>
            <KepalaSeksi
              id="judul-tentang"
              eyebrow="Tentang Desa"
              judul={`Selayang pandang ${nama}`}
            />
            <p className="m-0 whitespace-pre-line text-[16px] leading-[1.8]">{tentang.teks}</p>
            <dl className="m-0 mt-8 grid grid-cols-4 gap-3 max-[700px]:grid-cols-2">
              {faktaDaftar.map((item) => (
                <div key={item.label} className={`${KARTU} p-4`}>
                  <dt className={`text-[13px] ${REDUP}`}>{item.label}</dt>
                  <dd className={`m-0 mt-1 ${SERIF} text-[22px] font-bold text-[#2e6a46]`}>
                    {item.nilai}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="m-0 rotate-[2deg] rounded-[6px] bg-white p-3 pb-4 shadow-[0_24px_50px_-24px_rgb(58_42_20/0.55)] max-[860px]:mx-auto max-[860px]:w-[min(240px,100%)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-[#f3ead8]">
              <Image
                src={tentang.fotoUrl ?? "/themes/lumbung/kepala-desa.svg"}
                alt={tentang.fotoAlt}
                fill
                unoptimized
                sizes="320px"
                className="object-cover"
              />
            </div>
            <figcaption className="pt-3 text-center">
              <strong className={`block ${SERIF} text-[17px]`}>
                {tentang.kepalaDesaNama ?? "Pemerintah Desa"}
              </strong>
              <span className={`text-[13px] ${REDUP}`}>{tentang.kepalaDesaJabatan ?? nama}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="sejarah" aria-labelledby="judul-sejarah" className={SEKSI}>
        <KepalaSeksi id="judul-sejarah" eyebrow="Sejarah Desa" judul="Dari mana kami berasal" />
        <div
          className={`${KARTU} grid grid-cols-[minmax(240px,0.8fr)_minmax(0,1.2fr)] overflow-hidden max-[760px]:grid-cols-1`}
        >
          <div className="relative min-h-[260px] bg-[#f3ead8]">
            <Image
              src={sejarah.fotoUrl ?? FOTO_DESA}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 760px) 100vw, 460px"
              className="object-cover"
            />
          </div>
          <div className="p-8 max-[700px]:p-6">
            {sejarah.teks ? (
              <p className="m-0 whitespace-pre-line text-[16px] leading-[1.8]">{sejarah.teks}</p>
            ) : (
              <p className={`m-0 ${REDUP}`}>Sejarah desa belum dituliskan oleh pemerintah desa.</p>
            )}
          </div>
        </div>
      </section>

      <section id="visi-misi" aria-labelledby="judul-visi" className={SEKSI}>
        <KepalaSeksi id="judul-visi" eyebrow="Visi & Misi" judul="Arah pembangunan desa" />
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-5 max-[860px]:grid-cols-1">
          <div className="relative overflow-hidden rounded-[24px] bg-[#1f3a2a] p-8 text-[#fffaf0]">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.16em] text-[#e8b04a]">
              Visi
            </p>
            <span
              aria-hidden="true"
              className={`block ${SERIF} text-[56px] leading-none text-[#e8b04a]`}
            >
              &ldquo;
            </span>
            <p className={`m-0 -mt-3 ${SERIF} text-[22px] italic leading-[1.5]`}>
              {props.visi || "Visi desa belum diisi."}
            </p>
          </div>
          <div className={`${KARTU} p-8 max-[700px]:p-6`}>
            <p className={EYEBROW}>Misi</p>
            {props.misi.length ? (
              <ol className="m-0 mt-4 grid list-none gap-4 p-0">
                {props.misi.map((misi, i) => (
                  <li key={`${i}-${misi.slice(0, 20)}`} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className={`grid size-9 flex-none place-items-center rounded-full bg-[#e6efd9] ${SERIF} font-bold text-[#2e6a46]`}
                    >
                      {i + 1}
                    </span>
                    <span className="pt-1.5 leading-relaxed">{misi}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={`m-0 mt-3 ${REDUP}`}>Misi desa belum diisi.</p>
            )}
          </div>
        </div>
      </section>

      <section id="wilayah" aria-labelledby="judul-wilayah" className={SEKSI}>
        <KepalaSeksi
          id="judul-wilayah"
          eyebrow="Wilayah Desa"
          judul="Letak dan pembagian wilayah"
          aksi={
            wilayah.mapUrl ? (
              <a href={wilayah.mapUrl} target="_blank" rel="noopener noreferrer" className={TAUTAN}>
                <Ikon d={IKON.peta} className="size-4" /> Buka di peta
                <span className="sr-only"> (tab baru)</span>
              </a>
            ) : null
          }
        />
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-5 max-[860px]:grid-cols-1">
          <dl className={`${KARTU} m-0 grid gap-0 p-2`}>
            {administratif.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-center justify-between gap-4 px-5 py-4 ${i ? "border-t border-[#ead9bd]" : ""}`}
              >
                <dt className={REDUP}>{item.label}</dt>
                <dd className="m-0 text-right font-bold">{item.nilai ?? "Belum tersedia"}</dd>
              </div>
            ))}
          </dl>
          <div className={`${KARTU} p-6`}>
            <p className="m-0 font-bold">
              {wilayah.dusun.length ? `${wilayah.dusun.length} dusun` : "Dusun"}
            </p>
            {wilayah.dusun.length ? (
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                {wilayah.dusun.map((dusun) => (
                  <li
                    key={dusun}
                    className="rounded-full bg-[#f3ead8] px-4 py-2 text-sm font-bold text-[#4a3a2a]"
                  >
                    {dusun}
                  </li>
                ))}
              </ul>
            ) : (
              <p className={`m-0 mt-2 text-sm ${REDUP}`}>Data dusun belum diisi.</p>
            )}
          </div>
        </div>
      </section>

      <section id="potensi" aria-labelledby="judul-potensi" className={SEKSI}>
        <KepalaSeksi
          id="judul-potensi"
          eyebrow="Potensi Desa"
          judul="Kekayaan yang kami jaga"
          aksi={
            <Link href="/potensi" className={TAUTAN}>
              Semua potensi <span aria-hidden="true">→</span>
            </Link>
          }
        />
        {props.potensi.length ? (
          <ul className="m-0 grid list-none grid-cols-3 gap-4 p-0 max-[960px]:grid-cols-2 max-[600px]:grid-cols-1">
            {props.potensi.map((item, i) => (
              <li key={`${item.judul}-${i}`} className={`${KARTU} p-6`}>
                <span
                  aria-hidden="true"
                  className={`mb-4 grid size-11 place-items-center rounded-2xl ${
                    [
                      "bg-[#e6efd9] text-[#2e6a46]",
                      "bg-[#fbecc8] text-[#7a5410]",
                      "bg-[#f6e3d6] text-[#a8502f]",
                    ][i % 3]
                  }`}
                >
                  <Ikon d="M12 21V11M12 11c0-4 3-7 8-7 0 5-3 8-8 7zM12 14c0-3-2.5-5.5-7-5.5 0 4 2.5 6.5 7 5.5z" />
                </span>
                <h3 className={`m-0 ${SERIF} text-[19px] font-bold`}>{item.judul}</h3>
                {item.ringkasan ? (
                  <p className={`m-0 mt-2 text-sm leading-relaxed ${REDUP}`}>{item.ringkasan}</p>
                ) : null}
                {item.lokasi ? (
                  <p className="m-0 mt-3 flex items-center gap-1.5 text-[13px] font-bold text-[#2e6a46]">
                    <Ikon d={IKON.lokasi} className="size-4" /> {item.lokasi}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <Kosong judul="Potensi desa belum dicatat">
            Pemerintah desa akan menambahkan potensi unggulan di sini.
          </Kosong>
        )}
      </section>

      <section id="sarana-prasarana" aria-labelledby="judul-sarana" className={SEKSI}>
        <KepalaSeksi id="judul-sarana" eyebrow="Sarana & Prasarana" judul="Fasilitas untuk warga" />
        {props.sarana.length ? (
          <ul
            className={`${KARTU} m-0 grid list-none grid-cols-2 gap-x-8 p-3 max-[700px]:grid-cols-1`}
          >
            {props.sarana.map((item, i) => (
              <li
                key={`${item.nama}-${i}`}
                className="flex gap-4 border-b border-[#f0e4cf] px-3 py-4 last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-2.5 flex-none rounded-full bg-[#e8b04a]"
                />
                <div>
                  <p className="m-0 font-bold">{item.nama}</p>
                  {item.keterangan || item.lokasi ? (
                    <p className={`m-0 mt-0.5 text-sm ${REDUP}`}>
                      {[item.keterangan, item.lokasi].filter(Boolean).join(" · ")}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Kosong judul="Data sarana belum tersedia" />
        )}
      </section>

      <section id="data-umum" aria-labelledby="judul-data" className={SEKSI}>
        <KepalaSeksi
          id="judul-data"
          eyebrow="Data Umum"
          judul="Desa dalam angka"
          aksi={
            <Link href="/statistik" className={TAUTAN}>
              Statistik lengkap <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <dl className="m-0 grid grid-cols-3 gap-4 max-[600px]:grid-cols-1">
          {[
            { label: "Penduduk", nilai: props.dataUmum.penduduk },
            { label: "Kepala keluarga", nilai: props.dataUmum.keluarga },
            { label: "Dusun", nilai: props.dataUmum.dusun },
          ].map((item) => (
            <div key={item.label} className={`${KARTU} p-6`}>
              <dt className={REDUP}>{item.label}</dt>
              <dd className={`m-0 mt-1 ${SERIF} text-[34px] font-bold text-[#2e6a46]`}>
                {item.nilai}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
