import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `lumbung@1.0.0` — gaya hangat & lokal.
 *
 * Susunan: Akses cepat (enam pintasan setara, menumpang di bawah hero),
 * Kabar Desa (berita utama + tiga berita, pengumuman, agenda), Data &
 * Transparansi (statistik, APBDes, IDM), lalu Tentang Desa (cuplikan
 * sambutan, profil, tautan profil, galeri).
 *
 * Aturan data kosong: kolom berita/pengumuman/agenda hanya tampil bila ada
 * isinya dan seluruh Kabar Desa hilang bila ketiganya kosong; APBDes tampil
 * sebagai ajakan ke halaman transparansi bila belum ada anggaran; IDM
 * disembunyikan bila skor belum ada; galeri memakai pesan kosong.
 */

const SERIF = "font-[Fraunces,Georgia,'Times_New_Roman',serif]";
const KARTU =
  "rounded-[24px] border border-[#ead9bd] bg-(--public-surface,#fffdf8) shadow-[0_10px_30px_-22px_rgb(58_42_20/0.45)]";
const EYEBROW = "m-0 text-[12px] font-bold uppercase tracking-[0.16em] text-[#a8502f]";
const JUDUL = `m-0 mt-1 ${SERIF} text-[clamp(26px,3vw,36px)] font-bold leading-[1.15] text-(--public-text,#2f241b)`;
const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-bold text-(--public-primary,#2e6a46) no-underline hover:underline";
const REDUP = "text-[#6b5a48]";

function Ikon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const IKON = {
  surat: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  aduan: "M4 5h16v11H9l-5 4zM12 8v3M12 13.5v.01",
  data: "M12 3v9h9A9 9 0 1112 3zM15 3.5A9 9 0 0120.5 9H15z",
  apbdes: "M3 7h18v12H3zM3 11h18M16 15h2",
  agenda: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  lainnya: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
};

const WARNA_AKSES = [
  "bg-[#e6efd9] text-[#2e6a46]",
  "bg-[#f6e3d6] text-[#a8502f]",
  "bg-[#fbecc8] text-[#7a5410]",
  "bg-[#e6efd9] text-[#2e6a46]",
  "bg-[#f6e3d6] text-[#a8502f]",
  "bg-[#fbecc8] text-[#7a5410]",
];

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}

function rupiahRingkas(nilai: number): string {
  if (nilai >= 1e9)
    return `Rp ${(nilai / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`;
  if (nilai >= 1e6)
    return `Rp ${(nilai / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
  return `Rp ${angka(Math.round(nilai))}`;
}

function bagianTanggal(iso: string): { hari: string; bulan: string } {
  const tanggal = new Date(`${iso.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(tanggal.getTime())) return { hari: "–", bulan: "" };
  return {
    hari: String(tanggal.getDate()),
    bulan: new Intl.DateTimeFormat("id-ID", { month: "short" }).format(tanggal),
  };
}

function KepalaSeksi({
  eyebrow,
  judul,
  id,
  aksi,
}: {
  eyebrow: string;
  judul: string;
  id: string;
  aksi?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className={EYEBROW}>{eyebrow}</p>
        <h2 id={id} className={JUDUL}>
          {judul}
        </h2>
      </div>
      {aksi}
    </header>
  );
}

export function BerandaLumbung({
  villageName,
  layananSurat,
  statistik,
  idm,
  berita,
  pengumuman,
  sambutan,
  profil,
  galeri,
  agenda = [],
  apbdes = null,
}: ThemeBerandaData) {
  const suratOnline = layananSurat === undefined || layananSurat.online;
  const akses = [
    {
      href: suratOnline ? "/layanan/surat" : "/layanan",
      label: "Pengajuan Surat",
      keterangan: suratOnline ? "Ajukan surat secara online" : "Syarat & jam layanan surat",
      ikon: IKON.surat,
    },
    {
      href: "/pengaduan",
      label: "Pengaduan",
      keterangan: "Sampaikan aspirasi warga",
      ikon: IKON.aduan,
    },
    {
      href: "/statistik",
      label: "Data Desa",
      keterangan: "Kependudukan & wilayah",
      ikon: IKON.data,
    },
    {
      href: "/transparansi/apbdes",
      label: "APBDes",
      keterangan: "Transparansi anggaran",
      ikon: IKON.apbdes,
    },
    {
      href: "/agenda",
      label: "Jadwal Kegiatan",
      keterangan: "Agenda pemerintah desa",
      ikon: IKON.agenda,
    },
    {
      href: "/layanan",
      label: "Layanan Lainnya",
      keterangan: "Semua layanan desa",
      ikon: IKON.lainnya,
    },
  ];

  const utama = berita[0] ?? null;
  const samping = berita.slice(1, 4);
  const pengumumanTampil = pengumuman.slice(0, 3);
  const agendaTampil = agenda.slice(0, 3);
  const adaKabar = berita.length > 0 || pengumumanTampil.length > 0 || agendaTampil.length > 0;
  const adaIdm = idm.skor !== null;
  const adaApbdes = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  const persenRealisasi =
    adaApbdes && apbdes.belanja > 0
      ? Math.min(100, Math.round((apbdes.realisasiBelanja / apbdes.belanja) * 100))
      : 0;
  const cuplikanSambutan =
    sambutan.teks.length > 260 ? `${sambutan.teks.slice(0, 257).trimEnd()}…` : sambutan.teks;
  const fotoGaleri = galeri.foto.slice(0, 5);

  return (
    <div className="pb-16" data-native="lumbung">
      {/* Akses cepat: menumpang di tepi bawah hero. */}
      <section
        aria-labelledby="lumbung-akses"
        className="relative z-[2] mx-auto -mt-16 w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-32px)]"
      >
        <h2 id="lumbung-akses" className="sr-only">
          Akses cepat layanan
        </h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-2 rounded-[28px] min-[561px]:grid-cols-3 lg:grid-cols-6 lg:gap-3 border border-[#ead9bd] bg-(--public-surface,#fffdf8) p-3 shadow-[0_24px_50px_-28px_rgb(58_42_20/0.55)]">
          {akses.map((item, i) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-3 rounded-[20px] p-4 text-(--public-text,#2f241b) no-underline transition-colors hover:bg-[#f6efe1]"
              >
                <span
                  className={`grid size-12 place-items-center rounded-[16px] ${WARNA_AKSES[i]} transition-transform group-hover:-rotate-6`}
                >
                  <Ikon d={item.ikon} />
                </span>
                <span>
                  <strong className="block text-[15px] leading-tight">{item.label}</strong>
                  <small className={`mt-1 block text-[13px] leading-snug ${REDUP}`}>
                    {item.keterangan}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto mt-16 flex w-[min(1180px,calc(100%-40px))] flex-col gap-20 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-14">
        {adaKabar ? (
          <section aria-labelledby="lumbung-kabar">
            <KepalaSeksi
              eyebrow="Kabar Desa"
              judul={`Yang terjadi di ${villageName ?? "desa"}`}
              id="lumbung-kabar"
              aksi={
                <Link href="/berita" className={TAUTAN}>
                  Semua berita <span aria-hidden="true">→</span>
                </Link>
              }
            />
            {utama ? (
              <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-6 max-[900px]:grid-cols-1">
                <Link
                  href={`/berita/${utama.slug}`}
                  className={`${KARTU} group overflow-hidden text-(--public-text,#2f241b) no-underline`}
                >
                  <span className="relative block aspect-[16/9] bg-[#f3ead8]">
                    <Image
                      src={utama.gambarUrl ?? "/themes/lumbung/pemandangan-desa.webp"}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 640px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block p-6">
                    <small className={`text-[13px] font-semibold ${REDUP}`}>{utama.tanggal}</small>
                    <strong className={`mt-2 block ${SERIF} text-[24px] leading-snug`}>
                      {utama.judul}
                    </strong>
                  </span>
                </Link>
                {samping.length > 0 ? (
                  <ul className="m-0 flex list-none flex-col gap-4 p-0">
                    {samping.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/berita/${item.slug}`}
                          className={`${KARTU} flex gap-4 p-3 text-(--public-text,#2f241b) no-underline hover:border-[#c9b38a]`}
                        >
                          <span className="relative size-24 shrink-0 overflow-hidden rounded-[16px] bg-[#f3ead8]">
                            <Image
                              src={item.gambarUrl ?? "/themes/lumbung/pemandangan-desa.webp"}
                              alt=""
                              fill
                              unoptimized
                              sizes="96px"
                              className="object-cover"
                            />
                          </span>
                          <span className="min-w-0 self-center">
                            <small className={`text-[12px] font-semibold ${REDUP}`}>
                              {item.tanggal}
                            </small>
                            <strong className="mt-1 line-clamp-2 block text-[15px] leading-snug">
                              {item.judul}
                            </strong>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            {pengumumanTampil.length > 0 || agendaTampil.length > 0 ? (
              <div
                className={`mt-6 grid gap-6 ${
                  pengumumanTampil.length > 0 && agendaTampil.length > 0
                    ? "grid-cols-2 max-[900px]:grid-cols-1"
                    : "grid-cols-1"
                }`}
              >
                {pengumumanTampil.length > 0 ? (
                  <div className={`${KARTU} p-6`}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className={`m-0 ${SERIF} text-xl font-bold`}>Pengumuman</h3>
                      <Link href="/pengumuman" className={TAUTAN}>
                        Lihat semua
                      </Link>
                    </div>
                    <ul className="m-0 flex list-none flex-col gap-3 p-0">
                      {pengumumanTampil.map((item) => (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            className="flex gap-3 rounded-[16px] bg-[#fbf3e2] p-4 text-(--public-text,#2f241b) no-underline hover:bg-[#f6e9cc]"
                          >
                            <span
                              className="mt-1 size-2.5 shrink-0 rounded-full bg-(--public-accent,#e8b04a)"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="block text-[15px] leading-snug">
                                {item.nama}
                              </strong>
                              {item.keterangan ? (
                                <small className={`mt-1 block text-[13px] ${REDUP}`}>
                                  {item.keterangan}
                                </small>
                              ) : null}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {agendaTampil.length > 0 ? (
                  <div className={`${KARTU} p-6`}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className={`m-0 ${SERIF} text-xl font-bold`}>Agenda Terdekat</h3>
                      <Link href="/agenda" className={TAUTAN}>
                        Kalender
                      </Link>
                    </div>
                    <ul className="m-0 flex list-none flex-col gap-3 p-0">
                      {agendaTampil.map((item) => {
                        const t = bagianTanggal(item.tanggal);
                        return (
                          <li key={item.id}>
                            <Link
                              href={`/agenda/${item.id}`}
                              className="flex items-center gap-4 rounded-[16px] p-2 text-(--public-text,#2f241b) no-underline hover:bg-[#f6efe1]"
                            >
                              <span className="grid w-14 shrink-0 rounded-[14px] bg-(--public-primary,#2e6a46) py-2 text-center text-[#fbf6ea]">
                                <strong className={`${SERIF} text-xl leading-none`}>
                                  {t.hari}
                                </strong>
                                <small className="text-[11px] uppercase">{t.bulan}</small>
                              </span>
                              <span className="min-w-0">
                                <strong className="block text-[15px] leading-snug">
                                  {item.judul}
                                </strong>
                                <small className={`block text-[13px] ${REDUP}`}>
                                  {[item.jam, item.lokasi].filter(Boolean).join(" · ") ||
                                    "Waktu menyusul"}
                                </small>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        <section aria-labelledby="lumbung-data">
          <KepalaSeksi
            eyebrow="Data & Transparansi"
            judul="Desa yang terbuka"
            id="lumbung-data"
            aksi={
              <Link href="/statistik" className={TAUTAN}>
                Statistik lengkap <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 max-[900px]:grid-cols-1">
            <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0">
              {[
                { label: "Penduduk", nilai: angka(statistik.penduduk) },
                { label: "Kepala Keluarga", nilai: angka(statistik.keluarga) },
                { label: "Dusun", nilai: angka(statistik.dusun) },
                { label: "Warga Terdata", nilai: angka(statistik.wargaTerdata) },
              ].map((m) => (
                <li key={m.label} className={`${KARTU} flex flex-col justify-center p-5`}>
                  <strong
                    className={`block ${SERIF} text-[32px] leading-none text-(--public-primary,#2e6a46)`}
                  >
                    {m.nilai}
                  </strong>
                  <small className={`mt-2 block text-sm ${REDUP}`}>{m.label}</small>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-4">
              <div className="rounded-[24px] bg-(--public-secondary,#1f3a2a) p-6 text-[#fbf6ea]">
                {adaApbdes ? (
                  <>
                    <p className="m-0 text-[12px] font-bold tracking-[0.16em] text-(--public-accent,#e8b04a) uppercase">
                      APBDes {apbdes.tahun}
                    </p>
                    <dl className="m-0 mt-3 grid grid-cols-2 gap-4">
                      <div>
                        <dt className="text-sm text-[#fbf6ea]/75">Pendapatan</dt>
                        <dd className={`m-0 ${SERIF} text-2xl font-bold`}>
                          {rupiahRingkas(apbdes.pendapatan)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm text-[#fbf6ea]/75">Belanja</dt>
                        <dd className={`m-0 ${SERIF} text-2xl font-bold`}>
                          {rupiahRingkas(apbdes.belanja)}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm text-[#fbf6ea]/80">
                        <span>Realisasi belanja</span>
                        <span>{persenRealisasi}%</span>
                      </div>
                      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-(--public-accent,#e8b04a)"
                          style={{ width: `${persenRealisasi}%` }}
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="m-0 text-[12px] font-bold tracking-[0.16em] text-(--public-accent,#e8b04a) uppercase">
                      APBDes
                    </p>
                    <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#fbf6ea]/85">
                      Rincian anggaran pendapatan dan belanja desa dapat dilihat di halaman
                      transparansi.
                    </p>
                  </>
                )}
                <Link
                  href="/transparansi/apbdes"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-(--public-accent,#e8b04a) no-underline hover:underline"
                >
                  Lihat transparansi anggaran <span aria-hidden="true">→</span>
                </Link>
              </div>

              {adaIdm ? (
                <Link
                  href="/desa/status-des"
                  className={`${KARTU} flex items-center gap-5 p-5 text-(--public-text,#2f241b) no-underline hover:border-[#c9b38a]`}
                >
                  <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#fbecc8] text-[#7a5410]">
                    <strong className={`${SERIF} text-lg`}>{idm.skor}</strong>
                  </span>
                  <span>
                    <small className={`block text-[13px] ${REDUP}`}>
                      Indeks Desa Membangun {idm.tahun}
                    </small>
                    <strong className="block text-lg">
                      {idm.status ?? "Status belum ditetapkan"}
                    </strong>
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
        </section>

        <section aria-labelledby="lumbung-tentang">
          <KepalaSeksi
            eyebrow="Tentang Desa"
            judul={`Mengenal ${villageName ?? "desa kami"}`}
            id="lumbung-tentang"
          />
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 max-[900px]:grid-cols-1">
            <figure className={`${KARTU} m-0 bg-[#fbf3e2] p-7`}>
              <span
                className={`block ${SERIF} text-6xl leading-none text-(--public-accent,#e8b04a)`}
                aria-hidden="true"
              >
                “
              </span>
              <blockquote className={`m-0 ${SERIF} text-[19px] leading-relaxed italic`}>
                {cuplikanSambutan}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="relative size-12 overflow-hidden rounded-full bg-[#f3ead8]">
                  <Image
                    src={sambutan.fotoUrl ?? "/themes/lumbung/kepala-desa.svg"}
                    alt=""
                    fill
                    unoptimized
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <span>
                  <strong className="block">{sambutan.nama ?? "Kepala Desa"}</strong>
                  <small className={REDUP}>{sambutan.jabatan ?? "Kepala Desa"}</small>
                </span>
              </figcaption>
            </figure>
            <div className="flex flex-col gap-4">
              <p className="m-0 line-clamp-5 text-[16px] leading-relaxed">{profil.teks}</p>
              <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
                {profil.tautan.slice(0, 3).map((t) => (
                  <li key={t.href}>
                    <Link
                      href={t.href}
                      className={`${KARTU} block h-full p-4 text-(--public-text,#2f241b) no-underline hover:border-[#c9b38a]`}
                    >
                      <strong className="block text-[15px]">{t.label}</strong>
                      <small className={`mt-1 block text-[13px] leading-snug ${REDUP}`}>
                        {t.deskripsi}
                      </small>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/profil" className={TAUTAN}>
                Profil lengkap desa <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className={`m-0 ${SERIF} text-xl font-bold`}>Galeri</h3>
              <Link
                href={galeri.albumSlug ? `/galeri/${galeri.albumSlug}` : "/galeri"}
                className={TAUTAN}
              >
                Lihat galeri <span aria-hidden="true">→</span>
              </Link>
            </div>
            {fotoGaleri.length > 0 ? (
              <ul className="m-0 grid list-none auto-rows-[150px] grid-cols-2 gap-3 p-0 min-[701px]:auto-rows-[210px] min-[701px]:grid-cols-4">
                {fotoGaleri.map((foto, i) => (
                  <li
                    key={foto.id}
                    className={`relative overflow-hidden rounded-[20px] bg-[#f3ead8] ${
                      i === 0 ? "col-span-2 row-span-2" : ""
                    }`}
                  >
                    <Image
                      src={foto.url}
                      alt={foto.judul}
                      fill
                      unoptimized
                      sizes="(max-width: 700px) 50vw, 300px"
                      className="object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(20_32_22/0.85))] px-3 pt-8 pb-2 text-[13px] font-semibold text-[#fbf6ea]">
                      {foto.judul}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p
                className={`m-0 rounded-[20px] border border-dashed border-[#c9b38a] p-8 text-center ${REDUP}`}
              >
                Foto kegiatan desa belum tersedia.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
