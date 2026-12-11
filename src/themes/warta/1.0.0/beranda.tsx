import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `warta@1.0.0` — bergaya koran desa.
 *
 * Susunan sama dengan Lumbung dan Balai: Akses cepat, Kabar Desa (berita
 * utama + tiga berita, pengumuman, agenda), Data & Transparansi (statistik,
 * APBDes, IDM), lalu Tentang Desa (sambutan, profil, galeri). Bedanya,
 * Paket ini memakai susunan yang sama dengan bahasa visualnya sendiri: berita samping tanpa gambar, berita
 * utama hanya memakai foto bila desa mengunggahnya, dan galeri berupa jajaran
 * gambar kecil.
 *
 * Aturan data kosong: kolom berita/pengumuman/agenda hanya tampil bila ada
 * isinya dan seluruh Kabar Desa hilang bila ketiganya kosong; APBDes tampil
 * sebagai ajakan ke halaman transparansi bila belum ada anggaran; IDM
 * disembunyikan bila skor belum ada; galeri memakai pesan kosong.
 */

const SANS = "font-['Source_Serif_4',Georgia,'Times_New_Roman',serif]";
const GARIS = "border border-[#d9d2c5]";
const JUDUL = `m-0 ${SANS} text-[clamp(24px,2.8vw,32px)] font-semibold leading-[1.2] tracking-[-0.025em] text-(--public-text,#141210)`;
const TAUTAN =
  "inline-flex items-center gap-1 text-sm font-semibold text-(--public-primary,#b91c1c) no-underline hover:underline";
const REDUP = "text-[#4b463f]";

function Ikon({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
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
  panah: "M5 12h14M13 6l6 6-6 6",
};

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
  label,
  judul,
  id,
  aksi,
}: {
  label: string;
  judul: string;
  id: string;
  aksi?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-t-[3px] border-[#141210] pt-3 max-[700px]:mb-6">
      <div>
        <p className="m-0 mb-2 text-[12px] font-bold tracking-[0.18em] text-(--public-primary,#b91c1c) uppercase">
          {label}
        </p>
        <h2 id={id} className={JUDUL}>
          {judul}
        </h2>
      </div>
      {aksi}
    </header>
  );
}

export function BerandaWarta({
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
  const fotoGaleri = galeri.foto.slice(0, 4);

  return (
    <div
      className="mx-auto flex w-[min(1080px,calc(100%-40px))] flex-col gap-24 pt-14 pb-24 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-16 max-[700px]:pt-10"
      data-native="warta"
    >
      {/* Akses cepat: enam kartu layanan setara. */}
      <section aria-labelledby="warta-akses">
        <h2 id="warta-akses" className="sr-only">
          Akses cepat layanan
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[561px]:grid-cols-2 lg:grid-cols-3">
          {akses.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`group flex h-full items-center gap-4 rounded-[2px] ${GARIS} bg-(--public-surface,#ffffff) p-4 text-(--public-text,#141210) no-underline transition-colors hover:border-[#b91c1c]`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-[2px] bg-[#f5efe3] text-[#b91c1c]">
                  <Ikon d={item.ikon} />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-[15px] font-semibold leading-tight">
                    {item.label}
                  </strong>
                  <small className={`mt-0.5 block text-[13px] leading-snug ${REDUP}`}>
                    {item.keterangan}
                  </small>
                </span>
                <span className="text-[#9a9286] transition-transform group-hover:translate-x-0.5 group-hover:text-[#b91c1c]">
                  <Ikon d={IKON.panah} className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {adaKabar ? (
        <section aria-labelledby="warta-kabar">
          <KepalaSeksi
            label="Kabar Desa"
            judul={`Terbaru dari ${villageName ?? "desa"}`}
            id="warta-kabar"
            aksi={
              <Link href="/berita" className={TAUTAN}>
                Semua berita <span aria-hidden="true">→</span>
              </Link>
            }
          />
          {utama ? (
            <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-6">
              <Link
                href={`/berita/${utama.slug}`}
                className="group block text-(--public-text,#141210) no-underline"
              >
                {utama.gambarUrl ? (
                  <span className="relative mb-5 block aspect-[16/9] overflow-hidden rounded-[2px] bg-[#ebe4d6]">
                    <Image
                      src={utama.gambarUrl}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 600px"
                      className="object-cover"
                    />
                  </span>
                ) : null}
                <span className="flex items-center gap-2 text-[13px]">
                  <span className="rounded-[2px] bg-[#b91c1c] px-2.5 py-0.5 font-bold text-white uppercase tracking-[0.08em] text-[11px]">
                    Terbaru
                  </span>
                  <span className={REDUP}>{utama.tanggal}</span>
                </span>
                <strong
                  className={`mt-3 block ${SANS} text-[clamp(22px,2.4vw,28px)] font-semibold leading-snug tracking-[-0.02em] group-hover:text-[#b91c1c]`}
                >
                  {utama.judul}
                </strong>
                <span
                  className={`mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#b91c1c]`}
                >
                  Baca berita <span aria-hidden="true">→</span>
                </span>
              </Link>
              {samping.length > 0 ? (
                <ul className="m-0 flex list-none flex-col divide-y divide-[#d9d2c5] border-y border-[#d9d2c5] p-0">
                  {samping.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/berita/${item.slug}`}
                        className="block py-4 text-(--public-text,#141210) no-underline hover:text-[#b91c1c]"
                      >
                        <small className={`text-[13px] ${REDUP}`}>{item.tanggal}</small>
                        <strong className="mt-1 line-clamp-2 block text-[16px] font-semibold leading-snug">
                          {item.judul}
                        </strong>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          {pengumumanTampil.length > 0 || agendaTampil.length > 0 ? (
            <div
              className={`mt-12 grid gap-10 max-[700px]:mt-10 ${
                pengumumanTampil.length > 0 && agendaTampil.length > 0
                  ? "grid-cols-2 max-[900px]:grid-cols-1"
                  : "grid-cols-1"
              }`}
            >
              {pengumumanTampil.length > 0 ? (
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className={`m-0 ${SANS} text-lg font-semibold`}>Pengumuman</h3>
                    <Link href="/pengumuman" className={TAUTAN}>
                      Lihat semua
                    </Link>
                  </div>
                  <ul className="m-0 flex list-none flex-col divide-y divide-[#d9d2c5] border-t border-[#d9d2c5] p-0">
                    {pengumumanTampil.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          className="flex gap-3 py-4 text-(--public-text,#141210) no-underline hover:text-[#b91c1c]"
                        >
                          <span
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-(--public-primary,#b91c1c) [--public-accent:#ffffff]"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="block text-[15px] font-semibold leading-snug">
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
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className={`m-0 ${SANS} text-lg font-semibold`}>Agenda Terdekat</h3>
                    <Link href="/agenda" className={TAUTAN}>
                      Kalender
                    </Link>
                  </div>
                  <ul className="m-0 flex list-none flex-col divide-y divide-[#d9d2c5] border-t border-[#d9d2c5] p-0">
                    {agendaTampil.map((item) => {
                      const t = bagianTanggal(item.tanggal);
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/agenda/${item.id}`}
                            className="flex items-center gap-4 py-3 text-(--public-text,#141210) no-underline hover:text-[#b91c1c]"
                          >
                            <span className="grid w-12 shrink-0 text-center leading-none">
                              <strong
                                className={`${SANS} text-[22px] font-semibold text-[#b91c1c]`}
                              >
                                {t.hari}
                              </strong>
                              <small className={`mt-1 text-[11px] uppercase ${REDUP}`}>
                                {t.bulan}
                              </small>
                            </span>
                            <span className="min-w-0 border-l border-[#d9d2c5] pl-4">
                              <strong className="block text-[15px] font-semibold leading-snug">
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

      <section aria-labelledby="warta-data">
        <KepalaSeksi
          label="Data & Transparansi"
          judul="Desa dalam angka"
          id="warta-data"
          aksi={
            <Link href="/statistik" className={TAUTAN}>
              Statistik lengkap <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <ul className="m-0 grid list-none grid-cols-4 rounded-[2px] border border-[#d9d2c5] p-0 max-[760px]:grid-cols-2">
          {[
            { label: "Penduduk", nilai: angka(statistik.penduduk) },
            { label: "Kepala Keluarga", nilai: angka(statistik.keluarga) },
            { label: "Dusun", nilai: angka(statistik.dusun) },
            { label: "Warga Terdata", nilai: angka(statistik.wargaTerdata) },
          ].map((m, i) => (
            <li
              key={m.label}
              className={`p-6 max-[760px]:p-5 ${i > 0 ? "border-l border-[#d9d2c5]" : ""} ${
                i === 2 ? "max-[760px]:border-l-0" : ""
              } ${i > 1 ? "max-[760px]:border-t" : ""}`}
            >
              <strong
                className={`block ${SANS} text-[clamp(28px,3.2vw,36px)] font-semibold leading-none tracking-[-0.03em] text-(--public-text,#141210)`}
              >
                {m.nilai}
              </strong>
              <small className={`mt-2 block text-sm ${REDUP}`}>{m.label}</small>
            </li>
          ))}
        </ul>

        <div
          className={`mt-4 grid gap-4 ${adaIdm ? "grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] max-[900px]:grid-cols-1" : "grid-cols-1"}`}
        >
          <div className="rounded-[2px] bg-[#f5efe3] p-6">
            {adaApbdes ? (
              <>
                <p className="m-0 text-[13px] font-semibold text-[#b91c1c]">
                  APBDes {apbdes.tahun}
                </p>
                <dl className="m-0 mt-3 grid grid-cols-2 gap-4">
                  <div>
                    <dt className={`text-sm ${REDUP}`}>Pendapatan</dt>
                    <dd className={`m-0 ${SANS} text-2xl font-semibold tracking-[-0.02em]`}>
                      {rupiahRingkas(apbdes.pendapatan)}
                    </dd>
                  </div>
                  <div>
                    <dt className={`text-sm ${REDUP}`}>Belanja</dt>
                    <dd className={`m-0 ${SANS} text-2xl font-semibold tracking-[-0.02em]`}>
                      {rupiahRingkas(apbdes.belanja)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5">
                  <div className={`flex justify-between text-sm ${REDUP}`}>
                    <span>Realisasi belanja</span>
                    <span className="font-semibold text-(--public-text,#141210)">
                      {persenRealisasi}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e3d9c6]">
                    <div
                      className="h-full rounded-full bg-(--public-primary,#b91c1c) [--public-accent:#ffffff]"
                      style={{ width: `${persenRealisasi}%` }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="m-0 text-[13px] font-semibold text-[#b91c1c]">APBDes</p>
                <p className={`m-0 mt-2 text-[15px] leading-relaxed ${REDUP}`}>
                  Rincian anggaran pendapatan dan belanja desa dapat dilihat di halaman
                  transparansi.
                </p>
              </>
            )}
            <Link href="/transparansi/apbdes" className={`mt-5 ${TAUTAN}`}>
              Lihat transparansi anggaran <span aria-hidden="true">→</span>
            </Link>
          </div>

          {adaIdm ? (
            <Link
              href="/desa/status-des"
              className={`flex flex-col justify-between gap-4 rounded-[2px] ${GARIS} p-6 text-(--public-text,#141210) no-underline hover:border-[#b91c1c]`}
            >
              <small className={`block text-[13px] ${REDUP}`}>
                Indeks Desa Membangun {idm.tahun}
              </small>
              <span className="flex items-end justify-between gap-3">
                <strong
                  className={`${SANS} text-[36px] font-semibold leading-none tracking-[-0.03em]`}
                >
                  {idm.skor}
                </strong>
                <span className="rounded-full bg-[#f5efe3] px-3 py-1 text-sm font-semibold text-[#b91c1c]">
                  {idm.status ?? "Status belum ditetapkan"}
                </span>
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="warta-tentang">
        <KepalaSeksi
          label="Tentang Desa"
          judul={`Mengenal ${villageName ?? "desa kami"}`}
          id="warta-tentang"
        />
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-8">
          <figure className="m-0 border-l-2 border-(--public-primary,#b91c1c) pl-6">
            <blockquote
              className={`m-0 ${SANS} text-[19px] leading-relaxed text-(--public-text,#141210)`}
            >
              “{cuplikanSambutan}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="relative size-10 overflow-hidden rounded-full bg-[#f5efe3]">
                <Image
                  src={sambutan.fotoUrl ?? "/themes/warta/kepala-desa.svg"}
                  alt=""
                  fill
                  unoptimized
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <span className="leading-tight">
                <strong className="block text-[15px] font-semibold">
                  {sambutan.nama ?? "Kepala Desa"}
                </strong>
                <small className={`text-[13px] ${REDUP}`}>
                  {sambutan.jabatan ?? "Kepala Desa"}
                </small>
              </span>
            </figcaption>
          </figure>
          <div className="flex flex-col gap-5">
            <p className={`m-0 line-clamp-5 text-[16px] leading-relaxed ${REDUP}`}>{profil.teks}</p>
            <ul className="m-0 flex list-none flex-col divide-y divide-[#d9d2c5] border-y border-[#d9d2c5] p-0">
              {profil.tautan.slice(0, 3).map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="group flex items-center justify-between gap-4 py-3 text-(--public-text,#141210) no-underline"
                  >
                    <span>
                      <strong className="block text-[15px] font-semibold group-hover:text-[#b91c1c]">
                        {t.label}
                      </strong>
                      <small className={`block text-[13px] ${REDUP}`}>{t.deskripsi}</small>
                    </span>
                    <span className="text-[#9a9286] group-hover:text-[#b91c1c]">
                      <Ikon d={IKON.panah} className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/profil" className={TAUTAN}>
              Profil lengkap desa <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className={`m-0 ${SANS} text-lg font-semibold`}>Galeri</h3>
            <Link
              href={galeri.albumSlug ? `/galeri/${galeri.albumSlug}` : "/galeri"}
              className={TAUTAN}
            >
              Lihat galeri <span aria-hidden="true">→</span>
            </Link>
          </div>
          {fotoGaleri.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-4 gap-3 p-0 max-[700px]:grid-cols-2">
              {fotoGaleri.map((foto) => (
                <li key={foto.id}>
                  <figure className="m-0">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[2px] bg-[#ebe4d6]">
                      <Image
                        src={foto.url}
                        alt={foto.judul}
                        fill
                        unoptimized
                        loading="lazy"
                        sizes="(max-width: 700px) 50vw, 260px"
                        className="object-cover"
                      />
                    </span>
                    <figcaption className={`mt-2 truncate text-[13px] ${REDUP}`}>
                      {foto.judul}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p
              className={`m-0 rounded-[2px] border border-dashed border-[#c2b9a8] p-8 text-center ${REDUP}`}
            >
              Foto kegiatan desa belum tersedia.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
