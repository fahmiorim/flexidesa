import Image from "next/image";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `arunika@1.0.0` — mengikuti mockup portal desa.
 *
 * Arah Arunika (modern profesional): kartu putih bersih, bayangan lembut,
 * garis rambut, grid simetris, whitespace lega, primer ungu + aksen amber.
 * Susunan (selaras Lumbung & Balai): layanan, kabar desa (berita +
 * pengumuman + agenda bila ada), data & transparansi (statistik, APBDes,
 * IDM), sambutan, profil, galeri. Kartu berita utama memakai rasio 4:3 dengan
 * judul samping dipotong dua baris.
 *
 * Model konten tiga lapis: Lapis 1 (identitas, sambutan, profil, struktur,
 * info layanan, kontak, tautan) selalu tampil; Lapis 2 (berita, pengumuman,
 * agenda) hanya tampil bila ada isi — seksinya hilang sepenuhnya bila kosong;
 * foto memakai aset ilustrasi pemandangan universal bila foto asli tidak
 * ada; Galeri selalu tampil dan memakai placeholder foto-belum-tersedia
 * bila tidak ada foto; blok Data & Transparansi selalu tampil: metrik
 * yang belum terisi tampil sebagai 0, kartu APBDes menampilkan ringkasan
 * tahun terakhir bila ada (bila tidak, ajakan ke halaman transparansi),
 * dan IDM tersembunyi bila skor null karena skor bukan hitungan. Lapis 3 CTA surat adaptif — tombol
 * online hanya bila desa melayani surat mandiri, bila tidak kartu besar
 * surat menjadi kartu info layanan surat (jenis, syarat lampiran, jam
 * layanan). Semua angka, judul, tanggal, dan tautan berasal dari
 * `ThemeBerandaData` yang dihitung halaman dari use case publik.
 */

const GAMBAR_UNIVERSAL = "/themes/arunika/pemandangan-desa.webp";

const KARTU =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] p-5 max-[620px]:p-4";
const KARTU_LAYANAN =
  "grid content-start gap-1 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-4 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-transform duration-150 hover:-translate-y-0.5";
const EYEBROW =
  "m-0 text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--public-primary)";
const JUDUL_SEKSI =
  "m-0 mt-1 font-(--public-heading-font) text-[24px] font-[850] leading-[1.2] tracking-[-0.03em] max-[620px]:text-[20px]";
const TAUTAN_KEPALA =
  "whitespace-nowrap text-[11px] font-extrabold text-(--public-primary) hover:underline";
const LAYANAN = [
  {
    href: "/kontak",
    ikon: "◉",
    label: "Pengaduan",
    keterangan: "Sampaikan aspirasi dan keluhan warga",
  },
  {
    href: "/statistik",
    ikon: "▥",
    label: "Data Desa",
    keterangan: "Data kependudukan dan potensi desa",
  },
  {
    href: "/transparansi/apbdes",
    ikon: "▱",
    label: "APBDes",
    keterangan: "Transparansi anggaran desa",
  },
  {
    href: "/agenda",
    ikon: "▦",
    label: "Jadwal Kegiatan",
    keterangan: "Agenda dan kegiatan pemerintah desa",
  },
  {
    href: "/layanan",
    ikon: "♧",
    label: "Layanan Lainnya",
    keterangan: "Lihat semua layanan yang tersedia",
  },
  {
    href: "/pemerintahan",
    ikon: "⊞",
    label: "Direktori Desa",
    keterangan: "Kontak perangkat dan lembaga desa",
  },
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

function IkonStatistik({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function BerandaArunika({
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
  const utama = berita[0] ?? null;
  const lain = berita.slice(1, 6);
  const suratOnline = layananSurat === undefined || layananSurat.online;
  const jenisSurat = layananSurat?.jenisSurat ?? [];
  const jenisTampil = jenisSurat.slice(0, 3);
  const sisaJenis = jenisSurat.length - jenisTampil.length;
  const adaIdm = idm.skor !== null;
  const adaBerita = berita.length > 0;
  const adaPengumuman = pengumuman.length > 0;
  const agendaTampil = agenda.slice(0, 3);
  const adaAgenda = agendaTampil.length > 0;
  const adaSamping = adaPengumuman || adaAgenda;
  const adaApbdes = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  const persenRealisasi =
    adaApbdes && apbdes.belanja > 0
      ? Math.min(100, Math.round((apbdes.realisasiBelanja / apbdes.belanja) * 100))
      : 0;
  const adaGaleri = galeri.foto.length > 0 && galeri.albumSlug !== null;
  const namaSambutan = sambutan.nama ?? "Kepala Desa";
  const metrik = [
    {
      label: "Jumlah Penduduk",
      nilai: angka(statistik.penduduk),
      ikon: "M16 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 100-6M17 14c2.5.5 4 2 4 4.5",
    },
    {
      label: "Kepala Keluarga",
      nilai: angka(statistik.keluarga),
      ikon: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
    },
    {
      label: "Dusun",
      nilai: angka(statistik.dusun),
      ikon: "M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
    },
    {
      label: "Warga Terdata",
      nilai: angka(statistik.wargaTerdata),
      ikon: "M9 11l3 3 8-8M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9",
    },
  ];

  return (
    <div
      className="mx-auto flex w-[min(1240px,calc(100%-40px))] flex-col gap-5 pt-6 pb-12 max-[700px]:w-[calc(100%-32px)]"
      data-native="arunika"
    >
      {/* Layanan warga (Lapis 1 + CTA surat adaptif Lapis 3). */}
      <section aria-labelledby="arunika-layanan">
        <header className="mb-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={EYEBROW}>Layanan Digital</p>
            <h2 id="arunika-layanan" className={JUDUL_SEKSI}>
              Layanan untuk Masyarakat
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="m-0 hidden max-w-[320px] text-[13px] leading-[1.6] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] min-[900px]:block">
              Akses berbagai layanan administrasi, informasi, dan kebutuhan warga desa secara
              online.
            </p>
            <Link
              href="/layanan"
              className="inline-flex whitespace-nowrap rounded-full border border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] px-4 py-2 text-[12px] font-bold hover:border-(--public-primary) hover:text-(--public-primary)"
            >
              Semua Layanan →
            </Link>
          </div>
        </header>
        <div className="grid grid-cols-4 gap-3 max-lg:grid-cols-2 max-sm:grid-cols-1">
          <div className="relative overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,var(--public-secondary)_0%,var(--public-primary)_70%,color-mix(in_srgb,var(--public-primary)_80%,var(--public-accent)_20%)_100%)] p-5 text-white shadow-[0_6px_20px_rgba(0,0,0,0.08)] lg:row-span-2">
            <div className="flex items-start justify-between gap-3">
              <div className="grid content-start gap-1">
                <strong className="text-[22px] leading-[1.25] font-extrabold">
                  {suratOnline ? "Pengajuan Surat Online" : "Layanan Surat di Kantor Desa"}
                </strong>
                <p className="m-0 text-[13px] leading-[1.55] text-white/85">
                  {suratOnline
                    ? jenisSurat.length
                      ? `${jenisSurat.length} jenis surat tersedia online`
                      : "Layanan administrasi surat menyurat"
                    : "Pengajuan berbagai surat administrasi desa secara mudah dan cepat."}
                  {!suratOnline && layananSurat?.jamLayanan
                    ? ` Jam layanan ${layananSurat.jamLayanan}.`
                    : ""}
                </p>
              </div>
              <svg viewBox="0 0 120 120" className="w-[84px] shrink-0" aria-hidden="true">
                <rect x="22" y="8" width="68" height="96" rx="10" fill="#ffffff" opacity="0.18" />
                <rect x="34" y="26" width="44" height="6" rx="3" fill="#ffffff" opacity="0.85" />
                <rect x="34" y="40" width="44" height="6" rx="3" fill="#ffffff" opacity="0.6" />
                <rect x="34" y="54" width="30" height="6" rx="3" fill="#ffffff" opacity="0.6" />
                <circle cx="88" cy="88" r="20" fill="#22c55e" />
                <path
                  d="M79 88l6 6 12-12"
                  stroke="#ffffff"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {!suratOnline && jenisTampil.length ? (
              <ul className="m-0 mt-3 grid list-none gap-1 p-0 text-[13px] leading-[1.5] text-white/85">
                {jenisTampil.map((item) => (
                  <li key={item.nama}>
                    {item.nama}
                    {item.lampiran.length
                      ? ` — syarat: ${item.lampiran.slice(0, 2).join(", ")}${item.lampiran.length > 2 ? ` +${item.lampiran.length - 2} lagi` : ""}`
                      : ""}
                  </li>
                ))}
                {sisaJenis > 0 ? <li>+{sisaJenis} jenis surat lainnya</li> : null}
              </ul>
            ) : null}
            <Link
              href={suratOnline ? "/layanan/surat" : "/layanan"}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-(--public-accent) px-5 py-2.5 text-[14px] font-bold text-black/85 no-underline shadow-[0_10px_22px_-10px_rgb(0_0_0/0.45)] transition duration-150 hover:-translate-y-px"
            >
              Ajukan Surat <span aria-hidden="true">→</span>
            </Link>
          </div>
          {LAYANAN.map((item) => (
            <Link key={item.href} href={item.href} className={KARTU_LAYANAN}>
              <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[20px] text-(--public-primary)">
                {item.ikon}
              </span>
              <strong className="mt-1 text-[15px] font-[850]">{item.label}</strong>
              <small className="text-[12px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                {item.keterangan}
              </small>
            </Link>
          ))}
        </div>
      </section>

      {/* Berita + pengumuman (keduanya hilang bila kosong). */}
      {adaBerita || adaSamping ? (
        <section
          className={
            adaBerita && adaSamping
              ? "grid grid-cols-[1.65fr_1fr] items-stretch gap-4 max-[900px]:grid-cols-1"
              : "grid grid-cols-1 gap-4"
          }
          aria-labelledby="arunika-berita"
        >
          {adaBerita && utama ? (
            <article className={KARTU}>
              <div className="flex items-center justify-between gap-2.5">
                <div>
                  <p className={EYEBROW}>Berita Desa</p>
                  <h2 id="arunika-berita" className={JUDUL_SEKSI}>
                    Kabar Terbaru dari Desa
                  </h2>
                </div>
                <Link href="/berita" className={TAUTAN_KEPALA}>
                  Lihat Semua Berita →
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-[1.1fr_0.9fr] gap-3 max-[620px]:grid-cols-1">
                <Link
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  className="relative flex aspect-[4/3] min-h-[260px] flex-col max-[620px]:min-h-0 justify-end overflow-hidden rounded-[16px] bg-[linear-gradient(140deg,color-mix(in_srgb,var(--public-primary)_35%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_55%,black))]"
                >
                  <Image
                    src={utama.gambarUrl ?? GAMBAR_UNIVERSAL}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,24,45,0.92)_0%,rgba(7,24,45,0.45)_55%,transparent_78%)]"
                  />
                  <span className="relative z-[1] m-4 grid gap-1">
                    <strong className="block text-[19px] leading-[1.35] font-bold text-white line-clamp-3">
                      {utama.judul}
                    </strong>
                    <small className="block text-[11px] text-white/85">{utama.tanggal}</small>
                  </span>
                </Link>
                <div className="grid content-start gap-1.5">
                  {lain.map((item) => (
                    <Link
                      href={`/berita/${encodeURIComponent(item.slug)}`}
                      key={item.id}
                      className="flex min-h-[54px] items-center gap-2.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pb-2 last:border-b-0"
                    >
                      <span className="relative h-[72px] w-[96px] shrink-0 overflow-hidden rounded-[10px]">
                        <Image
                          src={item.gambarUrl ?? GAMBAR_UNIVERSAL}
                          alt=""
                          fill
                          unoptimized
                          sizes="120px"
                          className="object-cover"
                        />
                      </span>
                      <span className="grid min-w-0 gap-1">
                        <strong className="text-[13px] leading-[1.35] line-clamp-2">
                          {item.judul}
                        </strong>
                        <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                          {item.tanggal}
                        </small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ) : null}
          {adaSamping ? (
            <div className="flex min-w-0 flex-col gap-4">
              {adaPengumuman ? (
                <article className={KARTU} aria-labelledby="arunika-pengumuman">
                  <div className="flex items-center justify-between gap-2.5">
                    <div>
                      <p className={EYEBROW}>Resmi</p>
                      <h2 id="arunika-pengumuman" className={JUDUL_SEKSI}>
                        Pengumuman
                      </h2>
                    </div>
                    <Link href="/pengumuman" className={TAUTAN_KEPALA}>
                      Lihat Semua →
                    </Link>
                  </div>
                  <ul className="m-0 mt-2 grid list-none gap-0 p-0">
                    {pengumuman.slice(0, adaAgenda ? 3 : 5).map((item) => (
                      <li
                        key={item.id}
                        className="border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-3 last:border-b-0"
                      >
                        <Link href={item.href} className="grid gap-1">
                          <small className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-(--public-primary)">
                            {item.keterangan ?? "Pengumuman resmi"}
                          </small>
                          <strong className="text-[13px] leading-[1.4]">{item.nama}</strong>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}
              {adaAgenda ? (
                <article className={KARTU} aria-labelledby="arunika-agenda">
                  <div className="flex items-center justify-between gap-2.5">
                    <div>
                      <p className={EYEBROW}>Kegiatan</p>
                      <h2 id="arunika-agenda" className={JUDUL_SEKSI}>
                        Agenda Desa
                      </h2>
                    </div>
                    <Link href="/agenda" className={TAUTAN_KEPALA}>
                      Semua Agenda →
                    </Link>
                  </div>
                  <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
                    {agendaTampil.map((item) => {
                      const tgl = bagianTanggal(item.tanggal);
                      const keterangan = [item.jam, item.lokasi].filter(Boolean).join(" · ");
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/agenda/${item.id}`}
                            className="flex items-center gap-3 rounded-[12px] p-1.5 transition-colors hover:bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)]"
                          >
                            <span className="grid h-12 w-12 shrink-0 place-content-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-center text-(--public-primary)">
                              <strong className="text-[17px] leading-none font-black">
                                {tgl.hari}
                              </strong>
                              <small className="text-[10px] font-extrabold uppercase">
                                {tgl.bulan}
                              </small>
                            </span>
                            <span className="grid min-w-0 gap-0.5">
                              <strong className="text-[13px] leading-[1.35] line-clamp-2">
                                {item.judul}
                              </strong>
                              {keterangan ? (
                                <small className="truncate text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                                  {keterangan}
                                </small>
                              ) : null}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Data & Transparansi (selalu tampil): statistik, APBDes, IDM. */}
      <section className={KARTU} aria-labelledby="arunika-data">
        <div className="flex flex-wrap items-end justify-between gap-2.5">
          <div>
            <p className={EYEBROW}>Data &amp; Transparansi</p>
            <h2 id="arunika-data" className={JUDUL_SEKSI}>
              Desa dalam Angka
            </h2>
          </div>
          <Link href="/statistik" className={TAUTAN_KEPALA}>
            Lihat Statistik →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-4 max-[900px]:grid-cols-1">
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
            {metrik.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-[16px] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-4 max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-2"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_14%,var(--public-surface))] text-(--public-primary)"
                  aria-hidden="true"
                >
                  <IkonStatistik d={item.ikon} />
                </span>
                <span className="grid min-w-0 gap-1">
                  <strong className="text-[22px] font-black leading-none">{item.nilai}</strong>
                  <small className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    {item.label}
                  </small>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex min-w-0 flex-col gap-3">
            <div className="rounded-[20px] bg-[linear-gradient(135deg,var(--public-secondary)_0%,var(--public-primary)_75%)] p-5 text-white shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
              <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/80">
                {adaApbdes ? `APBDes ${apbdes.tahun}` : "APBDes"}
              </p>
              {adaApbdes ? (
                <>
                  <dl className="m-0 mt-2 grid grid-cols-2 gap-3">
                    <div>
                      <dt className="text-[12px] text-white/75">Pendapatan</dt>
                      <dd className="m-0 text-[22px] font-black leading-tight">
                        {rupiahRingkas(apbdes.pendapatan)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-white/75">Belanja</dt>
                      <dd className="m-0 text-[22px] font-black leading-tight">
                        {rupiahRingkas(apbdes.belanja)}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-3">
                    <div className="flex justify-between text-[12px] text-white/85">
                      <span>Realisasi belanja</span>
                      <span>{persenRealisasi}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-(--public-accent)"
                        style={{ width: `${persenRealisasi}%` }}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <p className="m-0 mt-2 text-[13px] leading-[1.6] text-white/85">
                  Rincian anggaran pendapatan dan belanja desa dapat dilihat di halaman
                  transparansi.
                </p>
              )}
              <Link
                href="/transparansi/apbdes"
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-(--public-accent) px-4 py-2 text-[13px] font-bold text-black/85 no-underline transition duration-150 hover:-translate-y-px"
              >
                Transparansi Anggaran <span aria-hidden="true">→</span>
              </Link>
            </div>
            {adaIdm ? (
              <Link
                href="/desa/status-des"
                className="flex items-center gap-3 rounded-[16px] border border-[color-mix(in_srgb,var(--public-primary)_35%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface))] p-4"
              >
                <span className="grid h-12 min-w-14 shrink-0 place-items-center rounded-[12px] bg-(--public-surface) px-2 text-[16px] font-black text-(--public-primary)">
                  {idm.skor}
                </span>
                <span className="grid min-w-0 gap-0.5">
                  <strong className="text-[14px]">
                    Skor IDM {idm.tahun}
                    {idm.status ? ` · ${idm.status}` : ""}
                  </strong>
                  <small className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    Indeks Desa Membangun — lihat rincian dimensi →
                  </small>
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* Sambutan kepala desa (Lapis 1): selalu tampil — page.tsx memberi
          sapaan generik bila profil desa belum menulis sambutan, jadi teks
          tidak pernah kosong. Dua kolom: teks sambutan di kiri, foto kepala
          desa di kanan (foto asli bila ada, bila tidak foto pejabat tanpa
          muka); nama dan jabatan di bawah foto, jabatan hanya tampil bila
          ada dan berbeda dari nama. */}
      <section aria-labelledby="arunika-sambutan">
        <article
          className={`${KARTU} grid grid-cols-[minmax(0,1fr)_260px] gap-6 max-[760px]:grid-cols-1`}
        >
          <div className="min-w-0 self-center">
            <p className={EYEBROW}>Sambutan</p>
            <h2 id="arunika-sambutan" className={JUDUL_SEKSI}>
              Dari Kepala Desa
            </h2>
            <p className="mt-3 mb-0 max-w-[720px] text-[14px] leading-[1.7] whitespace-pre-line">
              {sambutan.teks}
            </p>
          </div>
          <figure className="m-0 flex min-w-0 flex-col gap-3">
            <span className="relative block min-h-[280px] flex-1 overflow-hidden rounded-[16px] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))]">
              <Image
                src={sambutan.fotoUrl ?? "/themes/arunika/kepala-desa.webp"}
                alt={sambutan.nama ?? "Kepala desa"}
                fill
                unoptimized
                sizes="300px"
                className="object-cover"
              />
            </span>
            <figcaption className="grid gap-0.5 text-center">
              <strong className="text-[14px]">{namaSambutan}</strong>
              {sambutan.jabatan && sambutan.jabatan !== namaSambutan ? (
                <small className="text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  {sambutan.jabatan}
                </small>
              ) : null}
            </figcaption>
          </figure>
        </article>
      </section>

      {/* Profil desa (Lapis 1): teks + foto + tautan Visi & Misi, Potensi, Struktur. */}
      <section
        className="grid grid-cols-[0.95fr_1.05fr_0.9fr] items-stretch gap-4 max-[1000px]:grid-cols-1"
        aria-labelledby="arunika-profil"
      >
        <article className={KARTU}>
          <p className={EYEBROW}>Profil Desa</p>
          <h2 id="arunika-profil" className={JUDUL_SEKSI}>
            Mengenal Desa {villageName ?? "Desa"}
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.7] whitespace-pre-line">{profil.teks}</p>
          <p className="mt-4 mb-0">
            <Link
              href="/profil"
              className="inline-flex rounded-full border-2 border-(--public-primary) px-5 py-2.5 text-[13px] font-bold text-(--public-primary) no-underline hover:bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)]"
            >
              Profil Lengkap →
            </Link>
          </p>
        </article>
        <span className="relative min-h-[220px] overflow-hidden rounded-(--public-radius)">
          <Image
            src={profil.gambarUrl ?? GAMBAR_UNIVERSAL}
            alt={`Dokumentasi ${villageName ?? "desa"}`}
            fill
            unoptimized
            sizes="(max-width: 1000px) 100vw, 40vw"
            className="object-cover"
          />
        </span>
        <nav className={KARTU} aria-label="Tautan profil desa">
          {profil.tautan.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="grid grid-cols-[40px_1fr_16px] grid-rows-[auto_auto] items-center gap-x-3 gap-y-0.5 border-b border-b-[color-mix(in_srgb,var(--public-text)_12%,transparent)] py-3 last:border-b-0"
            >
              <span className="col-start-1 row-span-2 grid h-10 w-10 place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[20px] text-(--public-primary)">
                {["♡", "♧", "♙"][index] ?? "⌂"}
              </span>
              <strong className="col-start-2 row-start-1 text-[14px]">{item.label}</strong>
              <small className="col-start-2 row-start-2 text-[12px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                {item.deskripsi}
              </small>
              <span
                aria-hidden="true"
                className="col-start-3 row-span-2 text-[20px] text-[color-mix(in_srgb,var(--public-text)_45%,transparent)]"
              >
                ›
              </span>
            </Link>
          ))}
        </nav>
      </section>

      {/* Galeri (selalu tampil; bila tidak ada foto memakai placeholder
          foto-belum-tersedia yang sudah ada di codebase). */}
      <section className={KARTU} aria-labelledby="arunika-galeri">
        <div className="flex items-center justify-between gap-2.5">
          <div>
            <p className={EYEBROW}>Dokumentasi</p>
            <h2 id="arunika-galeri" className={JUDUL_SEKSI}>
              Galeri Kegiatan Desa
            </h2>
          </div>
          <Link href="/galeri" className={TAUTAN_KEPALA}>
            Lihat Galeri →
          </Link>
        </div>
        {adaGaleri ? (
          <div className="mt-4 grid grid-cols-5 gap-2.5 max-[900px]:grid-cols-3 max-[620px]:grid-cols-2">
            {galeri.foto.slice(0, 5).map((foto) => (
              <Link
                href={`/galeri/${encodeURIComponent(galeri.albumSlug!)}`}
                key={foto.id}
                className="group relative block min-h-[112px] overflow-hidden rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface))]"
              >
                <Image
                  src={foto.url}
                  alt={foto.judul}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition-transform duration-[250ms] group-hover:scale-[1.04]"
                />
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-4 grid min-h-[180px] place-items-center rounded-[12px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface))]">
            <span className="px-4 text-center text-[12px] font-black tracking-[0.15em] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
              FOTO TIDAK TERSEDIA
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
