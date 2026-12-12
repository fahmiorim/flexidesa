import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `warta@1.0.0` — disusun seperti halaman depan koran.
 *
 * Berbeda dari Bening, Lumbung, Balai, dan tema lain (akses → kabar → data →
 * tentang), Warta membuka dengan HALAMAN DEPAN: kolom indeks rubrik di kiri
 * (akses layanan), berita utama besar di tengah dengan tiga berita lanjutan
 * bernomor, dan kolom pojok kanan berisi maklumat (pengumuman) serta agenda.
 * Lalu LEMBAR DATA bergaya halaman bursa (tabel angka bertitik, neraca
 * APBDes, rapor IDM), TAJUK RENCANA (sambutan dua kolom dengan huruf
 * timbul + profil sebagai "Baca juga"), dan LENSA WARGA (mozaik foto).
 *
 * Aturan data kosong tetap sama: kolom kabar hilang bila berita, pengumuman,
 * dan agenda kosong (indeks rubrik lalu melebar); APBDes menjadi ajakan ke
 * halaman transparansi; IDM disembunyikan bila skor belum ada; galeri memakai
 * pesan kosong.
 */

const SERIF = "font-['Source_Serif_4',Georgia,'Times_New_Roman',serif]";
const TINTA = "text-[#141210]";
const REDUP = "text-[#4b463f]";
const MERAH = "text-[#b91c1c]";
const RUBRIK = "m-0 text-[11px] font-bold tracking-[0.2em] uppercase";
const TAUTAN =
  "inline-flex items-center gap-1 text-[13px] font-semibold text-[#b91c1c] no-underline hover:underline";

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

/** Pita nama halaman koran: garis tebal, nama rubrik, nomor halaman. */
function PitaHalaman({
  id,
  halaman,
  judul,
  aksi,
}: {
  id: string;
  halaman: string;
  judul: string;
  aksi?: ReactNode;
}) {
  return (
    <header className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-b border-[#141210] pb-2 shadow-[0_-4px_0_#141210_inset,0_-6px_0_#faf7f0_inset] max-[700px]:mb-5">
      <div className="flex min-w-0 items-baseline gap-4">
        <span className={`${RUBRIK} shrink-0 bg-[#141210] px-2 py-1 text-[#faf7f0]`}>
          {halaman}
        </span>
        <h2
          id={id}
          className={`m-0 truncate ${SERIF} text-[clamp(22px,2.6vw,30px)] font-black tracking-[-0.02em] uppercase ${TINTA}`}
        >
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
    },
    { href: "/pengaduan", label: "Pengaduan", keterangan: "Sampaikan aspirasi warga" },
    { href: "/statistik", label: "Data Desa", keterangan: "Kependudukan & wilayah" },
    { href: "/transparansi/apbdes", label: "APBDes", keterangan: "Transparansi anggaran" },
    { href: "/agenda", label: "Jadwal Kegiatan", keterangan: "Agenda pemerintah desa" },
    { href: "/layanan", label: "Layanan Lainnya", keterangan: "Semua layanan desa" },
  ];

  const utama = berita[0] ?? null;
  const lanjutan = berita.slice(1, 4);
  const pengumumanTampil = pengumuman.slice(0, 3);
  const agendaTampil = agenda.slice(0, 3);
  const adaKabar = berita.length > 0 || pengumumanTampil.length > 0 || agendaTampil.length > 0;
  const adaPojok = pengumumanTampil.length > 0 || agendaTampil.length > 0;
  const adaIdm = idm.skor !== null;
  const adaApbdes = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  const persenRealisasi =
    adaApbdes && apbdes.belanja > 0
      ? Math.min(100, Math.round((apbdes.realisasiBelanja / apbdes.belanja) * 100))
      : 0;
  const [fotoBesar, ...fotoKecil] = galeri.foto.slice(0, 5);

  const indeks = (
    <section
      aria-labelledby="warta-akses"
      className={adaKabar ? "lg:col-span-3 lg:border-r lg:border-[#d9d2c5] lg:pr-6" : ""}
    >
      <h2 id="warta-akses" className={`${RUBRIK} border-b-2 border-[#141210] pb-2 ${TINTA}`}>
        Indeks Layanan
      </h2>
      <ol
        className={`m-0 list-none p-0 ${
          adaKabar
            ? "divide-y divide-dotted divide-[#9a9286] sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-6 sm:max-lg:divide-y-0"
            : "grid grid-cols-3 gap-x-8 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1"
        }`}
      >
        {akses.map((item, i) => (
          <li
            key={item.label}
            className={adaKabar ? "" : "border-b border-dotted border-[#9a9286]"}
          >
            <Link
              href={item.href}
              className={`group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3 no-underline ${TINTA}`}
            >
              <span className="min-w-0">
                <strong
                  className={`block ${SERIF} text-[16px] font-bold leading-tight group-hover:text-[#b91c1c]`}
                >
                  {item.label}
                </strong>
                <small className={`mt-0.5 block text-[12px] leading-snug ${REDUP}`}>
                  {item.keterangan}
                </small>
              </span>
              <span className={`${SERIF} text-[13px] font-semibold italic ${MERAH}`}>
                hal. {i + 2}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );

  return (
    <div
      className={`mx-auto flex w-[min(1180px,calc(100%-40px))] flex-col gap-16 pt-10 pb-20 max-[700px]:w-[calc(100%-32px)] max-[700px]:gap-12 ${TINTA}`}
      data-native="warta"
    >
      {/* HALAMAN DEPAN: indeks | berita utama | pojok maklumat. */}
      <div className={adaKabar ? "grid gap-8 lg:grid-cols-12 lg:gap-6" : ""}>
        {adaKabar ? (
          <section aria-labelledby="warta-kabar" className="contents">
            <h2 id="warta-kabar" className="sr-only">
              Kabar terbaru dari {villageName ?? "desa"}
            </h2>
            <article
              className={`order-first lg:order-none ${
                adaPojok ? "lg:col-span-6" : "lg:col-span-9"
              } lg:col-start-4 lg:row-start-1`}
            >
              {utama ? (
                <>
                  <Link
                    href={`/berita/${utama.slug}`}
                    className={`group block no-underline ${TINTA}`}
                  >
                    <p className={`${RUBRIK} ${MERAH}`}>Berita Utama · {utama.tanggal}</p>
                    <strong
                      className={`mt-2 block ${SERIF} text-[clamp(30px,4vw,48px)] font-black leading-[1.04] tracking-[-0.025em] text-balance group-hover:text-[#b91c1c]`}
                    >
                      {utama.judul}
                    </strong>
                    {utama.gambarUrl ? (
                      <figure className="m-0 mt-5">
                        <span className="relative block aspect-[3/2] overflow-hidden bg-[#ebe4d6]">
                          <Image
                            src={utama.gambarUrl}
                            alt=""
                            fill
                            unoptimized
                            sizes="(max-width: 1024px) 100vw, 580px"
                            className="object-cover grayscale-[35%] contrast-[1.05]"
                          />
                        </span>
                        <figcaption
                          className={`mt-2 border-b border-[#d9d2c5] pb-2 text-[12px] italic ${REDUP}`}
                        >
                          Foto: Dokumentasi Pemerintah Desa {villageName ?? ""}
                        </figcaption>
                      </figure>
                    ) : (
                      <span
                        className="mt-5 block border-y border-[#141210] py-1"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`mt-3 inline-flex items-center gap-1 ${SERIF} text-[15px] font-semibold italic ${MERAH}`}
                    >
                      Baca selengkapnya, bersambung ke hal. 3 →
                    </span>
                  </Link>
                  {lanjutan.length > 0 ? (
                    <ol className="m-0 mt-8 grid list-none grid-cols-3 border-t-2 border-[#141210] p-0 max-[700px]:grid-cols-1">
                      {lanjutan.map((item, i) => (
                        <li
                          key={item.id}
                          className={`pt-4 ${
                            i > 0
                              ? "border-l border-[#d9d2c5] pl-4 max-[700px]:mt-4 max-[700px]:border-t max-[700px]:border-l-0 max-[700px]:pl-0"
                              : "pr-4 max-[700px]:pr-0"
                          } ${i < lanjutan.length - 1 ? "pr-4 max-[700px]:pr-0" : ""}`}
                        >
                          <Link
                            href={`/berita/${item.slug}`}
                            className={`group block no-underline ${TINTA}`}
                          >
                            <span
                              className={`${SERIF} text-[28px] leading-none font-black ${MERAH}`}
                            >
                              {i + 2}
                            </span>
                            <strong
                              className={`mt-2 line-clamp-3 block ${SERIF} text-[17px] font-bold leading-snug group-hover:text-[#b91c1c]`}
                            >
                              {item.judul}
                            </strong>
                            <small
                              className={`mt-2 block text-[12px] uppercase tracking-[0.08em] ${REDUP}`}
                            >
                              {item.tanggal}
                            </small>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  <Link href="/berita" className={`mt-6 ${TAUTAN}`}>
                    Semua berita <span aria-hidden="true">→</span>
                  </Link>
                </>
              ) : (
                <div className="border-y-2 border-[#141210] py-10 text-center">
                  <p className={`m-0 ${SERIF} text-[22px] italic ${REDUP}`}>
                    Edisi berita berikutnya sedang disiapkan redaksi desa.
                  </p>
                </div>
              )}
            </article>

            {adaPojok ? (
              <aside className="flex flex-col gap-8 lg:col-span-3 lg:row-start-1 lg:col-start-10 lg:border-l lg:border-[#d9d2c5] lg:pl-6">
                {pengumumanTampil.length > 0 ? (
                  <div className="border-[3px] border-double border-[#141210] bg-[#fffdf8] p-4">
                    <p className={`${RUBRIK} border-b border-[#141210] pb-2 text-center ${TINTA}`}>
                      Maklumat Resmi
                    </p>
                    <h3 className="sr-only">Pengumuman</h3>
                    <ul className="m-0 list-none divide-y divide-dashed divide-[#9a9286] p-0">
                      {pengumumanTampil.map((item) => (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            className={`block py-3 no-underline ${TINTA} hover:text-[#b91c1c]`}
                          >
                            <strong className={`block ${SERIF} text-[15px] font-bold leading-snug`}>
                              {item.nama}
                            </strong>
                            {item.keterangan ? (
                              <small className={`mt-1 block text-[12px] ${REDUP}`}>
                                {item.keterangan}
                              </small>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href="/pengumuman" className={`mt-1 ${TAUTAN}`}>
                      Lihat semua
                    </Link>
                  </div>
                ) : null}
                {agendaTampil.length > 0 ? (
                  <div>
                    <h3 className={`${RUBRIK} border-b-2 border-[#141210] pb-2 ${TINTA}`}>
                      Agenda Terdekat
                    </h3>
                    <ul className="m-0 list-none p-0">
                      {agendaTampil.map((item) => {
                        const t = bagianTanggal(item.tanggal);
                        return (
                          <li key={item.id} className="border-b border-[#d9d2c5]">
                            <Link
                              href={`/agenda/${item.id}`}
                              className={`grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 py-3 no-underline ${TINTA} hover:text-[#b91c1c]`}
                            >
                              <span className="grid border border-[#141210] text-center leading-none">
                                <small className="bg-[#b91c1c] py-0.5 text-[10px] font-bold text-white uppercase">
                                  {t.bulan}
                                </small>
                                <strong className={`py-1 ${SERIF} text-[20px] font-black`}>
                                  {t.hari}
                                </strong>
                              </span>
                              <span className="min-w-0">
                                <strong className="block text-[14px] font-semibold leading-snug">
                                  {item.judul}
                                </strong>
                                <small className={`block text-[12px] ${REDUP}`}>
                                  {[item.jam, item.lokasi].filter(Boolean).join(" · ") ||
                                    "Waktu menyusul"}
                                </small>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <Link href="/agenda" className={`mt-3 ${TAUTAN}`}>
                      Kalender
                    </Link>
                  </div>
                ) : null}
              </aside>
            ) : null}
          </section>
        ) : null}
        <div className={adaKabar ? "lg:col-span-3 lg:col-start-1 lg:row-start-1" : ""}>
          {indeks}
        </div>
      </div>

      {/* LEMBAR DATA: gaya halaman bursa. */}
      <section aria-labelledby="warta-data">
        <PitaHalaman
          id="warta-data"
          halaman="Hal. 4"
          judul="Lembar Data Desa"
          aksi={
            <Link href="/statistik" className={TAUTAN}>
              Statistik lengkap <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <div
          className={`grid gap-8 ${
            adaIdm
              ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.8fr)]"
              : "lg:grid-cols-2"
          }`}
        >
          <div>
            <h3 className={`${RUBRIK} mb-2 ${REDUP}`}>Kependudukan</h3>
            <dl className={`m-0 ${SERIF}`}>
              {[
                { label: "Penduduk", nilai: angka(statistik.penduduk) },
                { label: "Kepala Keluarga", nilai: angka(statistik.keluarga) },
                { label: "Dusun", nilai: angka(statistik.dusun) },
                { label: "Warga Terdata", nilai: angka(statistik.wargaTerdata) },
              ].map((m) => (
                <div
                  key={m.label}
                  className="flex items-baseline gap-2 border-b border-[#d9d2c5] py-2.5"
                >
                  <dt className="shrink-0 text-[16px]">{m.label}</dt>
                  <span
                    className="h-0 flex-1 border-b-2 border-dotted border-[#9a9286]"
                    aria-hidden="true"
                  />
                  <dd className="m-0 shrink-0 text-[22px] font-black tabular-nums tracking-[-0.02em]">
                    {m.nilai}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-[#141210] p-6 text-[#faf7f0]">
            {adaApbdes ? (
              <>
                <p className={`${RUBRIK} text-[#f87171]`}>APBDes {apbdes.tahun}</p>
                <table className={`mt-3 w-full border-collapse ${SERIF}`}>
                  <tbody>
                    <tr className="border-b border-[#faf7f0]/25">
                      <th scope="row" className="py-2 text-left text-[15px] font-normal">
                        Pendapatan
                      </th>
                      <td className="py-2 text-right text-[24px] font-black tabular-nums">
                        {rupiahRingkas(apbdes.pendapatan)}
                      </td>
                    </tr>
                    <tr className="border-b border-[#faf7f0]/25">
                      <th scope="row" className="py-2 text-left text-[15px] font-normal">
                        Belanja
                      </th>
                      <td className="py-2 text-right text-[24px] font-black tabular-nums">
                        {rupiahRingkas(apbdes.belanja)}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-5">
                  <div className="flex justify-between text-[13px] uppercase tracking-[0.1em]">
                    <span>Realisasi belanja</span>
                    <span className="font-bold">{persenRealisasi}%</span>
                  </div>
                  <div className="mt-2 h-3 border border-[#faf7f0]/60">
                    <div className="h-full bg-[#b91c1c]" style={{ width: `${persenRealisasi}%` }} />
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className={`${RUBRIK} text-[#f87171]`}>APBDes</p>
                <p className={`m-0 mt-3 ${SERIF} text-[17px] leading-relaxed`}>
                  Rincian anggaran pendapatan dan belanja desa dapat dilihat di halaman
                  transparansi.
                </p>
              </>
            )}
            <Link
              href="/transparansi/apbdes"
              className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#faf7f0] underline underline-offset-4"
            >
              Lihat transparansi anggaran <span aria-hidden="true">→</span>
            </Link>
          </div>

          {adaIdm ? (
            <Link
              href="/desa/status-des"
              className={`group flex flex-col items-center justify-center gap-3 border-2 border-[#141210] p-6 text-center no-underline ${TINTA} hover:border-[#b91c1c]`}
            >
              <small className={`${RUBRIK} ${REDUP}`}>Indeks Desa Membangun {idm.tahun}</small>
              <span className="grid size-32 place-items-center rounded-full border-4 border-double border-[#b91c1c] -rotate-6">
                <strong className={`${SERIF} text-[34px] font-black leading-none ${MERAH}`}>
                  {idm.skor}
                </strong>
              </span>
              <span className={`${SERIF} text-[18px] font-bold italic`}>
                {idm.status ?? "Status belum ditetapkan"}
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      {/* TAJUK RENCANA: sambutan dua kolom + "Baca juga" profil. */}
      <section aria-labelledby="warta-tentang">
        <PitaHalaman id="warta-tentang" halaman="Hal. 6" judul="Tajuk Rencana" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <article>
            <p
              className={`m-0 ${SERIF} text-[clamp(24px,2.8vw,34px)] font-bold italic leading-tight`}
            >
              Mengenal {villageName ?? "desa kami"}
            </p>
            <div
              className={`mt-5 ${SERIF} text-[17px] leading-[1.7] text-justify hyphens-auto md:columns-2 md:gap-8 md:[column-rule:1px_solid_#d9d2c5] first-letter:float-left first-letter:mr-2 first-letter:text-[64px] first-letter:leading-[0.8] first-letter:font-black first-letter:text-[#b91c1c]`}
            >
              <p className="m-0">{sambutan.teks}</p>
              <p className={`mt-4 mb-0 ${REDUP}`}>{profil.teks}</p>
            </div>
            <footer className="mt-6 flex items-center gap-3 border-t border-[#141210] pt-4">
              <span className="relative size-12 shrink-0 overflow-hidden bg-[#ebe4d6] grayscale">
                <Image
                  src={sambutan.fotoUrl ?? "/themes/warta/kepala-desa.svg"}
                  alt=""
                  fill
                  unoptimized
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="leading-tight">
                <strong className={`block ${SERIF} text-[16px] font-bold`}>
                  {sambutan.nama ?? "Kepala Desa"}
                </strong>
                <small className={`text-[12px] uppercase tracking-[0.1em] ${REDUP}`}>
                  {sambutan.jabatan ?? "Kepala Desa"}
                </small>
              </span>
            </footer>
          </article>
          <aside className="border-t-4 border-[#b91c1c] pt-3">
            <h3 className={`${RUBRIK} ${MERAH}`}>Baca Juga</h3>
            <ul className="m-0 mt-2 list-none p-0">
              {profil.tautan.slice(0, 3).map((t) => (
                <li key={t.href} className="border-b border-[#d9d2c5]">
                  <Link href={t.href} className={`group block py-3 no-underline ${TINTA}`}>
                    <strong
                      className={`block ${SERIF} text-[17px] font-bold group-hover:text-[#b91c1c]`}
                    >
                      {t.label}
                    </strong>
                    <small className={`block text-[13px] ${REDUP}`}>{t.deskripsi}</small>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/profil" className={`mt-4 ${TAUTAN}`}>
              Profil lengkap desa <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      {/* LENSA WARGA: mozaik foto, satu besar dan empat kecil. */}
      <section aria-labelledby="warta-galeri">
        <PitaHalaman
          id="warta-galeri"
          halaman="Hal. 8"
          judul="Lensa Warga"
          aksi={
            <Link
              href={galeri.albumSlug ? `/galeri/${galeri.albumSlug}` : "/galeri"}
              className={TAUTAN}
            >
              Lihat galeri <span aria-hidden="true">→</span>
            </Link>
          }
        />
        {fotoBesar ? (
          <ul className="m-0 grid list-none auto-rows-[168px] grid-cols-4 gap-3 p-0 max-[700px]:auto-rows-[132px] max-[700px]:grid-cols-2">
            {[fotoBesar, ...fotoKecil].map((foto, i) => {
              const n = fotoKecil.length;
              const ganjilMobile = i > 0 && n % 2 === 1 && i === n ? "max-[700px]:col-span-2" : "";
              const kelas =
                i === 0
                  ? n === 0
                    ? "col-span-4 row-span-2 max-[700px]:col-span-2"
                    : "col-span-2 row-span-2"
                  : n === 1
                    ? "col-span-2 row-span-2"
                    : n === 3 && i === 3
                      ? "col-span-2"
                      : n === 2
                        ? "col-span-2 max-[700px]:col-span-1"
                        : ganjilMobile;
              return (
                <li key={foto.id} className={`min-w-0 ${kelas}`}>
                  <figure className="m-0 grid h-full grid-rows-[minmax(0,1fr)_auto] border-b border-[#1a1a1a] pb-1.5">
                    <span className="relative block overflow-hidden bg-[#ebe4d6]">
                      <Image
                        src={foto.url}
                        alt={foto.judul}
                        fill
                        unoptimized
                        loading="lazy"
                        sizes={
                          i === 0
                            ? "(max-width: 700px) 100vw, 50vw"
                            : "(max-width: 700px) 50vw, 25vw"
                        }
                        className="object-cover grayscale-[25%]"
                      />
                    </span>
                    <figcaption className={`mt-1.5 truncate text-[12px] italic ${REDUP}`}>
                      {foto.judul}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        ) : (
          <p
            className={`m-0 border border-dashed border-[#9a9286] p-8 text-center ${SERIF} italic ${REDUP}`}
          >
            Foto kegiatan desa belum tersedia.
          </p>
        )}
      </section>
    </div>
  );
}
