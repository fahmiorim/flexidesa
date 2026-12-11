import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `terang@1.0.0` — kontras tinggi dan ramah lansia.
 *
 * Susunan sama dengan tema lain: Akses cepat, Kabar Desa (berita utama +
 * tiga berita, pengumuman, agenda), Data & Transparansi (statistik, APBDes,
 * IDM), lalu Tentang Desa (sambutan, profil, galeri). Cirinya: huruf dasar
 * 18px ke atas, ubin layanan besar bergaris hitam tebal, tautan selalu
 * bergaris bawah, keterangan foto di bawah gambar (tidak di atasnya), dan
 * warna hanya hitam, putih, biru tua, serta kuning.
 *
 * Aturan data kosong: kolom berita/pengumuman/agenda hanya tampil bila ada
 * isinya dan seluruh Kabar Desa hilang bila ketiganya kosong; APBDes tampil
 * sebagai ajakan ke halaman transparansi bila belum ada anggaran; IDM
 * disembunyikan bila skor belum ada; galeri memakai pesan kosong.
 */

const HURUF = "font-['Atkinson_Hyperlegible',Verdana,Tahoma,Arial,sans-serif]";
const KARTU = "rounded-[8px] border-2 border-[#0a0a0a] bg-(--public-surface,#ffffff)";
const JUDUL = `m-0 ${HURUF} text-[clamp(30px,3.4vw,42px)] font-bold leading-[1.12] text-(--public-text,#0a0a0a)`;
const TAUTAN =
  "inline-flex min-h-11 items-center gap-1 text-[18px] font-bold text-(--public-primary,#0033a0) underline decoration-2 underline-offset-4 hover:decoration-4";
const SEDANG = "text-[#262626]";

function Ikon({ d, className = "size-8" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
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
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-4 border-[#0a0a0a] pb-4">
      <div>
        <p className="m-0 mb-1 text-[18px] font-bold text-(--public-primary,#0033a0)">{label}</p>
        <h2 id={id} className={JUDUL}>
          {judul}
        </h2>
      </div>
      {aksi}
    </header>
  );
}

export function BerandaTerang({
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
      className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-col gap-20 pt-12 pb-20 text-[18px] leading-relaxed text-(--public-text,#0a0a0a) max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-14 max-[700px]:pt-8"
      data-native="terang"
    >
      <section aria-labelledby="terang-akses">
        <h2 id="terang-akses" className={`mb-5 ${JUDUL} text-[clamp(26px,2.8vw,32px)]`}>
          Mau mengurus apa hari ini?
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[561px]:grid-cols-2 lg:grid-cols-3">
          {akses.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`${KARTU} group flex h-full min-h-24 items-center gap-4 border-[3px] p-4 text-(--public-text,#0a0a0a) no-underline transition-colors hover:bg-[#ffd400]`}
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-md bg-[#0a0a0a] text-[#ffd400] [--public-accent:#ffd400]">
                  <Ikon d={item.ikon} />
                </span>
                <span className="min-w-0">
                  <strong className="block text-[22px] leading-tight underline decoration-2 underline-offset-4 group-hover:decoration-4">
                    {item.label}
                  </strong>
                  <small className={`mt-1 block text-[17px] leading-snug ${SEDANG}`}>
                    {item.keterangan}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {adaKabar ? (
        <section aria-labelledby="terang-kabar">
          <KepalaSeksi
            label="Kabar Desa"
            judul={`Berita dari ${villageName ?? "desa"}`}
            id="terang-kabar"
            aksi={
              <Link href="/berita" className={TAUTAN}>
                Semua berita <span aria-hidden="true">→</span>
              </Link>
            }
          />
          {utama ? (
            <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-6 max-[900px]:grid-cols-1">
              <Link
                href={`/berita/${utama.slug}`}
                className={`${KARTU} group overflow-hidden text-(--public-text,#0a0a0a) no-underline`}
              >
                <span className="relative block aspect-[16/9] border-b-2 border-[#0a0a0a] bg-[#f0f0f0]">
                  <Image
                    src={utama.gambarUrl ?? "/themes/terang/pemandangan-desa.webp"}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 640px"
                    className="object-cover"
                  />
                </span>
                <span className="block p-6">
                  <small className={`text-[17px] font-bold ${SEDANG}`}>{utama.tanggal}</small>
                  <strong
                    className={`mt-2 block ${HURUF} text-[26px] leading-snug underline decoration-2 underline-offset-4 group-hover:decoration-4`}
                  >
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
                        className={`${KARTU} group block p-5 text-(--public-text,#0a0a0a) no-underline hover:bg-[#fff4b3]`}
                      >
                        <small className={`text-[16px] font-bold ${SEDANG}`}>{item.tanggal}</small>
                        <strong className="mt-1 block text-[20px] leading-snug underline decoration-2 underline-offset-4 group-hover:decoration-4">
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
              className={`mt-6 grid gap-6 ${
                pengumumanTampil.length > 0 && agendaTampil.length > 0
                  ? "grid-cols-2 max-[900px]:grid-cols-1"
                  : "grid-cols-1"
              }`}
            >
              {pengumumanTampil.length > 0 ? (
                <div className={`${KARTU} p-6 max-[700px]:p-5`}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className={`m-0 ${HURUF} text-[26px] font-bold`}>Pengumuman</h3>
                    <Link href="/pengumuman" className={TAUTAN}>
                      Lihat semua
                    </Link>
                  </div>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {pengumumanTampil.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          className="group flex gap-3 rounded-md border-l-[6px] border-[#0033a0] bg-[#f0f0f0] p-4 text-(--public-text,#0a0a0a) no-underline hover:bg-[#fff4b3]"
                        >
                          <span>
                            <strong className="block text-[19px] leading-snug underline decoration-2 underline-offset-4 group-hover:decoration-4">
                              {item.nama}
                            </strong>
                            {item.keterangan ? (
                              <small className={`mt-1 block text-[17px] ${SEDANG}`}>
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
                <div className={`${KARTU} p-6 max-[700px]:p-5`}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className={`m-0 ${HURUF} text-[26px] font-bold`}>Agenda Terdekat</h3>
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
                            className="group flex items-center gap-4 rounded-md p-2 text-(--public-text,#0a0a0a) no-underline hover:bg-[#fff4b3]"
                          >
                            <span className="grid w-16 shrink-0 rounded-md bg-[#0a0a0a] py-2 text-center text-[#ffffff] [--public-accent:#ffd400]">
                              <strong
                                className={`${HURUF} text-[26px] leading-none text-[#ffd400]`}
                              >
                                {t.hari}
                              </strong>
                              <small className="text-[15px] font-bold uppercase">{t.bulan}</small>
                            </span>
                            <span className="min-w-0">
                              <strong className="block text-[19px] leading-snug underline decoration-2 underline-offset-4 group-hover:decoration-4">
                                {item.judul}
                              </strong>
                              <small className={`block text-[17px] ${SEDANG}`}>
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

      <section aria-labelledby="terang-data">
        <KepalaSeksi
          label="Data & Transparansi"
          judul="Desa dalam angka"
          id="terang-data"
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
                  className={`block ${HURUF} text-[clamp(32px,3.4vw,42px)] leading-none text-(--public-primary,#0033a0)`}
                >
                  {m.nilai}
                </strong>
                <small className="mt-2 block text-[18px] font-bold">{m.label}</small>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <div className="rounded-[8px] bg-[#0a0a0a] p-6 text-[#ffffff] [--public-accent:#ffd400]">
              {adaApbdes ? (
                <>
                  <p className="m-0 text-[18px] font-bold text-[#ffd400]">APBDes {apbdes.tahun}</p>
                  <dl className="m-0 mt-3 grid grid-cols-2 gap-4">
                    <div>
                      <dt className="text-[17px] text-[#ffffff]">Pendapatan</dt>
                      <dd className={`m-0 ${HURUF} text-[28px] font-bold`}>
                        {rupiahRingkas(apbdes.pendapatan)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[17px] text-[#ffffff]">Belanja</dt>
                      <dd className={`m-0 ${HURUF} text-[28px] font-bold`}>
                        {rupiahRingkas(apbdes.belanja)}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-4">
                    <div className="flex justify-between text-[17px] text-[#ffffff]">
                      <span>Realisasi belanja</span>
                      <strong>{persenRealisasi}%</strong>
                    </div>
                    <div className="mt-2 h-4 overflow-hidden rounded-md border-2 border-[#ffffff] bg-[#0a0a0a] [--public-accent:#ffd400]">
                      <div
                        className="h-full bg-[#ffd400]"
                        style={{ width: `${persenRealisasi}%` }}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p className="m-0 text-[18px] font-bold text-[#ffd400]">APBDes</p>
                  <p className="m-0 mt-2 text-[18px] leading-relaxed text-[#ffffff]">
                    Rincian anggaran pendapatan dan belanja desa dapat dilihat di halaman
                    transparansi.
                  </p>
                </>
              )}
              <Link
                href="/transparansi/apbdes"
                className="mt-5 inline-flex min-h-11 items-center gap-1 text-[18px] font-bold text-[#ffd400] underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                Lihat transparansi anggaran <span aria-hidden="true">→</span>
              </Link>
            </div>

            {adaIdm ? (
              <Link
                href="/desa/status-des"
                className={`${KARTU} group flex items-center gap-5 p-5 text-(--public-text,#0a0a0a) no-underline hover:bg-[#fff4b3]`}
              >
                <span className="grid min-h-16 min-w-20 shrink-0 place-items-center rounded-md bg-[#ffd400] px-2 border-2 border-[#0a0a0a]">
                  <strong className={`${HURUF} text-[22px]`}>{idm.skor}</strong>
                </span>
                <span>
                  <small className={`block text-[17px] ${SEDANG}`}>
                    Indeks Desa Membangun {idm.tahun}
                  </small>
                  <strong className="block text-[22px] underline decoration-2 underline-offset-4 group-hover:decoration-4">
                    {idm.status ?? "Status belum ditetapkan"}
                  </strong>
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="terang-tentang">
        <KepalaSeksi
          label="Tentang Desa"
          judul={`Mengenal ${villageName ?? "desa kami"}`}
          id="terang-tentang"
        />
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 max-[900px]:grid-cols-1">
          <figure className={`${KARTU} m-0 border-l-[10px] border-l-[#ffd400] p-7 max-[700px]:p-5`}>
            <p className="m-0 text-[18px] font-bold text-(--public-primary,#0033a0)">Sambutan</p>
            <blockquote className={`m-0 mt-2 ${HURUF} text-[21px] leading-relaxed`}>
              {cuplikanSambutan}
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="relative size-14 overflow-hidden rounded-md border-2 border-[#0a0a0a] bg-[#f0f0f0]">
                <Image
                  src={sambutan.fotoUrl ?? "/themes/terang/kepala-desa.svg"}
                  alt=""
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <span>
                <strong className="block text-[19px]">{sambutan.nama ?? "Kepala Desa"}</strong>
                <small className={`text-[17px] ${SEDANG}`}>
                  {sambutan.jabatan ?? "Kepala Desa"}
                </small>
              </span>
            </figcaption>
          </figure>
          <div className="flex flex-col gap-4">
            <p className="m-0 line-clamp-6 text-[19px] leading-relaxed">{profil.teks}</p>
            <ul className="m-0 grid list-none gap-3 p-0">
              {profil.tautan.slice(0, 3).map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className={`${KARTU} group flex items-center justify-between gap-4 px-5 py-4 text-(--public-text,#0a0a0a) no-underline hover:bg-[#ffd400]`}
                  >
                    <span>
                      <strong className="block text-[20px] underline decoration-2 underline-offset-4 group-hover:decoration-4">
                        {t.label}
                      </strong>
                      <small className={`block text-[17px] leading-snug ${SEDANG}`}>
                        {t.deskripsi}
                      </small>
                    </span>
                    <span aria-hidden="true" className="text-[24px] font-bold">
                      →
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

        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className={`m-0 ${HURUF} text-[26px] font-bold`}>Galeri</h3>
            <Link
              href={galeri.albumSlug ? `/galeri/${galeri.albumSlug}` : "/galeri"}
              className={TAUTAN}
            >
              Lihat galeri <span aria-hidden="true">→</span>
            </Link>
          </div>
          {fotoGaleri.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-4 gap-4 p-0 max-[900px]:grid-cols-2">
              {fotoGaleri.map((foto) => (
                <li key={foto.id}>
                  <figure className={`${KARTU} m-0 overflow-hidden`}>
                    <span className="relative block aspect-[4/3] border-b-2 border-[#0a0a0a] bg-[#f0f0f0]">
                      <Image
                        src={foto.url}
                        alt={foto.judul}
                        fill
                        unoptimized
                        sizes="(max-width: 900px) 50vw, 280px"
                        className="object-cover"
                      />
                    </span>
                    <figcaption className="px-3 py-2 text-[17px] font-bold leading-snug">
                      {foto.judul}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p
              className={`m-0 rounded-[8px] border-2 border-dashed border-[#0a0a0a] p-8 text-center text-[18px]`}
            >
              Foto kegiatan desa belum tersedia.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
