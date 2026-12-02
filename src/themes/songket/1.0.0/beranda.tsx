import Image from "next/image";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `songket@1.0.0`.
 *
 * Alur halaman mengikuti referensi desain: pusat layanan berbentuk bento,
 * deret angka desa + panel IDM, muka kabar (berita utama, indeks berita,
 * pengumuman, agenda), sambutan sebagai kutipan emas, profil dengan pita
 * foto, lalu tautan resmi desa. Seluruh angka, judul, tanggal, kutipan, dan
 * tautan berasal dari `ThemeBerandaData` yang dihitung halaman dari use case
 * publik — paket tidak menambah data contoh.
 */
const LAYANAN = [
  {
    href: "/layanan/surat",
    ikon: "✉",
    label: "Pengajuan Surat Online",
    teks: "Ajukan surat keterangan usaha, domisili, dan keterangan tidak mampu tanpa antre.",
    sorot: true,
  },
  {
    href: "/pengaduan/lacak",
    ikon: "⌕",
    label: "Lacak Permohonan",
    teks: "Pantau progres berkas yang sudah diajukan melalui nomor resi.",
  },
  {
    href: "/pengaduan/baru",
    ikon: "✦",
    label: "Lapor & Aspirasi Warga",
    teks: "Sampaikan keluhan infrastruktur, irigasi, atau usulan pembangunan dusun.",
  },
  {
    href: "/transparansi/apbdes",
    ikon: "▤",
    label: "Transparansi APBDes",
    teks: "Pendapatan, belanja, dan realisasi anggaran desa tahun berjalan.",
  },
  {
    href: "/statistik",
    ikon: "▦",
    label: "Statistik & Demografi",
    teks: "Data kependudukan terpadu sebagai dasar perencanaan desa.",
  },
  {
    href: "/galeri",
    ikon: "▣",
    label: "Galeri Kegiatan",
    teks: "Dokumentasi kegiatan pemerintahan, pembangunan, dan potensi desa.",
  },
];

export function BerandaSongket({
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

  return (
    <div className="block w-full pb-5" data-native="songket">
      {/* Pusat layanan berbentuk bento. */}
      <section
        className="w-[min(1180px,100%)] mx-auto pt-11.5 px-6 pb-0 max-[620px]:pt-8.5 max-[620px]:px-4 max-[620px]:pb-0"
        id="layanan-mandiri"
        aria-labelledby="songket-layanan"
      >
        <header className="flex flex-wrap items-end justify-between gap-3.5 mb-5.5 max-[620px]:flex-col max-[620px]:items-start">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Pelayanan publik digital
            </p>
            <h2
              id="songket-layanan"
              className="mt-1.5 text-(--sk-tinta) text-[clamp(22px,2.8vw,32px)] font-extrabold"
            >
              Pusat layanan mandiri warga
            </h2>
          </div>
          <p className="max-w-[46ch] text-(--sk-redup) text-[13px] leading-[1.65] max-[620px]:text-xs">
            Urus administrasi dari rumah tanpa antre. Pilih layanan di bawah untuk memulai pengajuan
            atau pengecekan.
          </p>
        </header>

        <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {LAYANAN.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${"flex flex-col gap-2 p-5.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:translate-y-[-4px] hover:border-[color-mix(in_srgb,var(--sk-emas)_55%,transparent)] hover:shadow-(--sk-bayang) motion-reduce:transition-none motion-reduce:hover:transform-none"} ${item.sorot ? "border-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] bg-(--sk-panel) text-[#ffffff] [&_.kartuJudul]:text-[#ffffff] [&_.kartuTeks]:text-[rgba(236,246,240,0.82)] [&_.kartuTautan]:text-[#fbd48d] [&_.ikonLayanan]:bg-[color-mix(in_srgb,var(--sk-emas)_26%,transparent)] [&_.ikonLayanan]:text-[#fbd48d]" : ""}`}
            >
              <span
                className="inline-flex items-center justify-center w-11 h-11 mb-1 rounded-[14px] bg-[color-mix(in_srgb,var(--sk-pekat)_10%,transparent)] text-(--sk-aksen-teks) text-lg ikonLayanan"
                aria-hidden="true"
              >
                {item.ikon}
              </span>
              <span className="flex items-center gap-2 text-(--sk-tinta) font-(--sk-kepala) text-base kartuJudul">
                {item.label}
                {item.sorot ? (
                  <i className="py-0.5 px-[7px] rounded-[6px] bg-(--sk-emas) text-[#14180f] text-[9px] not-italic font-extrabold tracking-[0.06em] uppercase">
                    Utama
                  </i>
                ) : null}
              </span>
              <span className="text-(--sk-redup) text-[13px] leading-[1.65] kartuTeks">
                {item.teks}
              </span>
              <span className="inline-flex items-center gap-1.5 mt-[auto] pt-3 text-(--sk-aksen-teks) text-xs font-bold kartuTautan">
                Buka layanan <i aria-hidden="true">→</i>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deret angka desa + panel IDM. */}
      <section
        className="w-[min(1180px,100%)] mx-auto pt-11.5 px-6 pb-0 max-[620px]:pt-8.5 max-[620px]:px-4 max-[620px]:pb-0"
        id="angka-desa"
        aria-labelledby="songket-statistik"
      >
        <header className="flex flex-wrap items-end justify-between gap-3.5 mb-5.5 max-[620px]:flex-col max-[620px]:items-start">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Data desa
            </p>
            <h2
              id="songket-statistik"
              className="mt-1.5 text-(--sk-tinta) text-[clamp(22px,2.8vw,32px)] font-extrabold"
            >
              Statistik dan indeks desa
            </h2>
          </div>
          <p className="max-w-[46ch] text-(--sk-redup) text-[13px] leading-[1.65] max-[620px]:text-xs">
            Ringkasan kependudukan {villageName ?? "desa"}
            {location ? ` di ${location}` : ""} yang diperbarui dari basis data desa.
          </p>
        </header>

        <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          <div className="flex flex-col gap-1 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)">
            <span
              className="inline-flex items-center justify-center w-9.5 h-9.5 mb-2 rounded-[12px] bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-(--sk-aksen-teks) text-base"
              aria-hidden="true"
            >
              ♟
            </span>
            <strong className="text-(--sk-tinta) font-(--sk-mono) text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em]">
              {angka(statistik.penduduk)}
            </strong>
            <span className="text-(--sk-redup) text-xs font-semibold">Jiwa penduduk</span>
          </div>
          <div className="flex flex-col gap-1 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)">
            <span
              className="inline-flex items-center justify-center w-9.5 h-9.5 mb-2 rounded-[12px] bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-(--sk-aksen-teks) text-base"
              aria-hidden="true"
            >
              ⌂
            </span>
            <strong className="text-(--sk-tinta) font-(--sk-mono) text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em]">
              {angka(statistik.keluarga)}
            </strong>
            <span className="text-(--sk-redup) text-xs font-semibold">Kepala keluarga</span>
          </div>
          <div className="flex flex-col gap-1 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)">
            <span
              className="inline-flex items-center justify-center w-9.5 h-9.5 mb-2 rounded-[12px] bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-(--sk-aksen-teks) text-base"
              aria-hidden="true"
            >
              ⌖
            </span>
            <strong className="text-(--sk-tinta) font-(--sk-mono) text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em]">
              {angka(statistik.dusun)}
            </strong>
            <span className="text-(--sk-redup) text-xs font-semibold">Dusun administratif</span>
          </div>
          <div className="flex flex-col gap-1 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)">
            <span
              className="inline-flex items-center justify-center w-9.5 h-9.5 mb-2 rounded-[12px] bg-[color-mix(in_srgb,var(--sk-emas)_16%,transparent)] text-(--sk-aksen-teks) text-base"
              aria-hidden="true"
            >
              ▧
            </span>
            <strong className="text-(--sk-tinta) font-(--sk-mono) text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em]">
              {angka(statistik.wargaTerdata)}
            </strong>
            <span className="text-(--sk-redup) text-xs font-semibold">Warga terdata</span>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 mt-4 p-6 border border-[color-mix(in_srgb,var(--sk-emas)_34%,transparent)] rounded-[calc(var(--sk-radius)_+_2px)] bg-(--sk-panel) text-[#ffffff] shadow-(--sk-bayang) max-[900px]:grid-cols-1 max-[900px]:items-start">
          <div className="flex flex-col min-w-0">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                Indeks Desa Membangun
              </span>
              <span className="py-1 px-[11px] border border-[color-mix(in_srgb,#34d399_45%,transparent)] rounded-full bg-[rgba(52,211,153,0.14)] text-[#a7f3d0] text-[11px] font-extrabold tracking-[0.04em] uppercase">
                {idm.status ?? "Belum ditetapkan"}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 mt-1.5 [&_strong]:text-[#fbd48d] [&_strong]:font-(--sk-mono) [&_strong]:text-[clamp(30px,3.4vw,42px)] [&_strong]:font-extrabold [&_strong]:tracking-[-0.02em] [&_span]:text-[rgba(221,240,231,0.8)] [&_span]:text-xs [&_span]:font-semibold">
              <strong>{idm.skor ?? "—"}</strong>
              <span>tahun {idm.tahun}</span>
            </div>
            <p className="mt-2 text-[rgba(219,238,229,0.8)] text-[13px] max-w-[52ch]">
              {idm.dimensi.length
                ? "Capaian komposit ketahanan sosial, ekonomi, dan ekologi desa."
                : "Rincian dimensi IDM belum tersedia untuk tahun ini."}
            </p>
            {idm.dimensi.length ? (
              <ul className="grid gap-3 mt-4.5">
                {idm.dimensi.map((dimensi) => {
                  const nilai = persen(dimensi.skor);
                  return (
                    <li key={dimensi.label} className="grid gap-1.5">
                      <span className="flex items-center justify-between gap-2.5 text-[rgba(233,246,239,0.9)] text-xs font-semibold [&_b]:text-[#fbd48d] [&_b]:font-(--sk-mono) [&_b]:text-xs">
                        {dimensi.label}
                        <b>{dimensi.skor}</b>
                      </span>
                      <span
                        className="block h-2 rounded-full bg-[rgba(255,255,255,0.14)] overflow-hidden"
                        aria-hidden="true"
                      >
                        <i
                          className="block h-full w-0 rounded-full bg-[color-mix(in_srgb,var(--sk-emas)_70%,#fcd34d)]"
                          style={nilai === null ? undefined : { width: `${nilai}%` }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          <Link
            className="inline-flex items-center gap-2 py-3 px-4.5 border border-[rgba(255,255,255,0.24)] rounded-[12px] bg-[rgba(255,255,255,0.08)] text-[#ffffff] text-[13px] font-bold whitespace-nowrap hover:bg-[rgba(255,255,255,0.16)]"
            href="/desa/status-des"
          >
            Lihat status desa <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Muka kabar: berita, pengumuman, agenda. */}
      <section
        className="w-[min(1180px,100%)] mx-auto pt-11.5 px-6 pb-0 max-[620px]:pt-8.5 max-[620px]:px-4 max-[620px]:pb-0"
        id="kabar-desa"
        aria-labelledby="songket-kabar"
      >
        <header className="flex flex-wrap items-end justify-between gap-3.5 mb-5.5 max-[620px]:flex-col max-[620px]:items-start">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Kabar dan jadwal resmi
            </p>
            <h2
              id="songket-kabar"
              className="mt-1.5 text-(--sk-tinta) text-[clamp(22px,2.8vw,32px)] font-extrabold"
            >
              Berita desa dan agenda kegiatan
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 text-(--sk-aksen-teks) text-[13px] font-bold whitespace-nowrap hover:text-[#b45309]"
            href="/berita"
          >
            Semua publikasi <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-5 max-[900px]:grid-cols-1">
          <div className="flex flex-col gap-4">
            {utama ? (
              <article className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] overflow-hidden border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) max-[900px]:grid-cols-1">
                <Link
                  className="relative flex items-end min-h-57.5 p-3.5 bg-(--sk-panel) text-[rgba(255,255,255,0.5)] text-xs font-bold tracking-[0.1em] uppercase overflow-hidden [&_img]:object-cover max-[900px]:min-h-47.5"
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  aria-label={utama.judul}
                >
                  {utama.gambarUrl ? (
                    <Image
                      src={utama.gambarUrl}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 42vw"
                    />
                  ) : (
                    <span aria-hidden="true">Berita utama</span>
                  )}
                </Link>
                <div className="flex flex-col gap-2.5 p-5.5">
                  <p className="flex items-center gap-2 text-(--sk-redup) text-[11px] font-semibold">
                    <time>{utama.tanggal}</time>
                    <span aria-hidden="true">·</span>
                    <span>{villageName ?? "Desa"}</span>
                  </p>
                  <h3 className="font-(--sk-kepala) text-[clamp(18px,2vw,23px)] font-extrabold leading-[1.28] [&_a:hover]:text-[#b45309]">
                    <Link href={`/berita/${encodeURIComponent(utama.slug)}`}>{utama.judul}</Link>
                  </h3>
                  <p className="text-(--sk-redup) text-[13px] leading-[1.7]">
                    Baca liputan lengkap kegiatan dan kebijakan desa pada halaman berita.
                  </p>
                  <Link
                    className="inline-flex items-center gap-1.5 text-(--sk-aksen-teks) text-[13px] font-bold whitespace-nowrap hover:text-[#b45309]"
                    href={`/berita/${encodeURIComponent(utama.slug)}`}
                  >
                    Baca selengkapnya <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ) : (
              <p className="py-4.5 px-5 border border-dashed border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) text-(--sk-redup) text-[13px]">
                Belum ada berita yang dipublikasikan.
              </p>
            )}

            {lain.length ? (
              <ol className="grid grid-cols-2 gap-3 max-[620px]:grid-cols-1">
                {lain.map((item) => (
                  <li
                    key={item.id}
                    className="border border-(--sk-garis) rounded-[14px] bg-(--sk-kartu) transition-[border-color] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:border-[color-mix(in_srgb,var(--sk-emas)_55%,transparent)] [&_a]:flex [&_a]:flex-col [&_a]:gap-1.5 [&_a]:p-3.5 [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm [&_strong]:font-bold [&_strong]:leading-[1.4] [&_small]:text-(--sk-redup) [&_small]:text-[11px]"
                  >
                    <Link href={`/berita/${encodeURIComponent(item.slug)}`}>
                      <strong>{item.judul}</strong>
                      <small>{item.tanggal}</small>
                    </Link>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          <aside className="flex flex-col gap-4">
            <section
              className="flex flex-col gap-3 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)"
              aria-labelledby="songket-pengumuman"
            >
              <header className="flex flex-col gap-0.5 mb-3 [&_h3]:mt-1 [&_h3]:text-(--sk-tinta) [&_h3]:text-[17px]">
                <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                  Resmi
                </p>
                <h3 id="songket-pengumuman">Pengumuman</h3>
              </header>
              {pengumuman.length ? (
                <ul className="flex flex-col gap-2.5">
                  {pengumuman.slice(0, 5).map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-[3px] pb-2.5 border-b border-b-(--sk-garis) last:pb-0 last:border-b-0 [&_small]:text-(--sk-emas) [&_small]:text-[10px] [&_small]:font-bold [&_small]:tracking-[0.06em] [&_small]:uppercase [&_a]:text-(--sk-tinta) [&_a]:text-[13px] [&_a]:font-semibold [&_a]:leading-normal [&_a:hover]:text-[#b45309]"
                    >
                      <small>{item.keterangan ?? "Pengumuman"}</small>
                      <Link href={item.href}>{item.nama}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-4.5 px-5 border border-dashed border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) text-(--sk-redup) text-[13px]">
                  Belum ada pengumuman resmi.
                </p>
              )}
              <Link
                className="inline-flex items-center gap-1.5 text-(--sk-aksen-teks) text-xs font-bold"
                href="/pengumuman"
              >
                Semua pengumuman <span aria-hidden="true">→</span>
              </Link>
            </section>

            <section
              className="flex flex-col gap-3 p-5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil)"
              aria-labelledby="songket-agenda"
            >
              <header className="flex flex-col gap-0.5 mb-3 [&_h3]:mt-1 [&_h3]:text-(--sk-tinta) [&_h3]:text-[17px]">
                <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
                  Jadwal
                </p>
                <h3 id="songket-agenda">Agenda kegiatan</h3>
              </header>
              <p className="text-(--sk-redup) text-[13px] leading-[1.65]">
                Musyawarah desa, posyandu, dan kegiatan pelayanan warga dijadwalkan pada halaman
                agenda.
              </p>
              <Link
                className="inline-flex items-center gap-1.5 text-(--sk-aksen-teks) text-xs font-bold"
                href="/agenda"
              >
                Lihat agenda <span aria-hidden="true">→</span>
              </Link>
            </section>
          </aside>
        </div>
      </section>

      {/* Sambutan sebagai kutipan emas. */}
      <section
        className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] gap-7 w-[min(1180px,100%)] mt-11.5 mx-[auto] mb-0 py-7 px-7.5 rounded-[calc(var(--sk-radius)_+_4px)] bg-(--sk-kartu) border border-(--sk-garis) shadow-(--sk-bayang-kecil) max-[900px]:grid-cols-1 max-[620px]:mt-8.5 max-[620px]:mx-4 max-[620px]:mb-0 max-[620px]:p-5"
        aria-labelledby="songket-sambutan"
      >
        <div className="flex flex-col gap-2.5">
          <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
            Sambutan
          </p>
          <h2 id="songket-sambutan">Dari kepala desa</h2>
          <div className="flex items-center gap-3 mt-1.5 [&_strong]:block [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm [&_small]:text-(--sk-redup) [&_small]:text-[11px]">
            {sambutan.fotoUrl ? (
              <Image
                src={sambutan.fotoUrl}
                alt=""
                width={58}
                height={58}
                unoptimized
                className="rounded-[12px] object-cover border border-(--sk-garis)"
              />
            ) : null}
            <span>
              <strong>{sambutan.nama ?? "Kepala Desa"}</strong>
              <small>{sambutan.jabatan ?? "Kepala Desa"}</small>
            </span>
          </div>
        </div>
        <blockquote className="m-0 text-(--sk-aksen-teks) font-(--sk-kepala) text-[clamp(15px,1.7vw,19px)] font-semibold leading-[1.65] not-italic before:block before:text-[color-mix(in_srgb,var(--sk-emas)_70%,transparent)] before:text-[40px] before:leading-[0.6] before:mb-2 before:content-['“'] max-[620px]:before:text-[32px]">
          {sambutan.teks}
        </blockquote>
      </section>

      {/* Profil desa dan pita foto. */}
      <section
        className="w-[min(1180px,100%)] mx-auto pt-11.5 px-6 pb-0 max-[620px]:pt-8.5 max-[620px]:px-4 max-[620px]:pb-0"
        id="profil-desa"
        aria-labelledby="songket-profil"
      >
        <header className="flex flex-wrap items-end justify-between gap-3.5 mb-5.5 max-[620px]:flex-col max-[620px]:items-start">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Tentang desa
            </p>
            <h2
              id="songket-profil"
              className="mt-1.5 text-(--sk-tinta) text-[clamp(22px,2.8vw,32px)] font-extrabold"
            >
              Profil {villageName ?? "desa"}
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 text-(--sk-aksen-teks) text-[13px] font-bold whitespace-nowrap hover:text-[#b45309]"
            href="/profil"
          >
            Profil lengkap <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] gap-6 items-start max-[900px]:grid-cols-1">
          <p className="text-(--sk-tinta) text-sm leading-[1.85]">{profil.teks}</p>
          {profil.gambarUrl ? (
            <Image
              src={profil.gambarUrl}
              alt={`Dokumentasi ${villageName ?? "desa"}`}
              width={520}
              height={330}
              unoptimized
              className="w-full h-auto rounded-(--sk-radius) shadow-(--sk-bayang-kecil)"
            />
          ) : null}
        </div>

        {profil.tautan.length ? (
          <ul className="grid grid-cols-3 gap-3 mt-5 max-[900px]:grid-cols-3 max-[620px]:grid-cols-1">
            {profil.tautan.map((item) => (
              <li key={item.href}>
                <Link
                  className="flex flex-col gap-1 h-full p-4 border border-(--sk-garis) rounded-[14px] bg-(--sk-kartu) transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:translate-y-[-2px] hover:border-[color-mix(in_srgb,var(--sk-emas)_55%,transparent)] [&_strong]:text-(--sk-aksen-teks) [&_strong]:font-(--sk-kepala) [&_strong]:text-sm [&_small]:text-(--sk-redup) [&_small]:text-xs [&_small]:leading-[1.55] motion-reduce:transition-none motion-reduce:hover:transform-none"
                  href={item.href}
                >
                  <strong>{item.label}</strong>
                  <small>{item.deskripsi}</small>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        {galeri.albumSlug && galeri.foto.length ? (
          <div className="grid grid-cols-5 gap-2.5 mt-5 max-[900px]:grid-cols-3 max-[620px]:grid-cols-1 max-[620px]:grid-cols-2">
            {galeri.foto.slice(0, 5).map((foto) => (
              <Link
                key={foto.id}
                className="relative block aspect-[4_/_3] overflow-hidden rounded-[12px] border border-[color-mix(in_srgb,var(--sk-emas)_30%,transparent)] [&_img]:object-cover [&_img]:transition-[transform] [&_img]:duration-400 [&_img]:ease-[cubic-bezier(0.25,0.1,0.25,1)] [&:hover_img]:scale-[1.06] motion-reduce:[&_img]:transition-none"
                href={`/galeri/${encodeURIComponent(galeri.albumSlug!)}`}
              >
                <Image src={foto.url} alt={foto.judul} fill unoptimized sizes="20vw" />
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <footer className="w-[min(1180px,100%)] mt-10.5 mx-[auto] mb-0 pt-5.5 px-6 pb-0 border-t border-t-(--sk-garis) flex flex-wrap items-center justify-between gap-3.5 [&>_span]:text-(--sk-emas) [&>_span]:text-[11px] [&>_span]:font-extrabold [&>_span]:tracking-[0.14em] [&>_span]:uppercase max-[620px]:mt-7.5 max-[620px]:pt-4.5 max-[620px]:px-4 max-[620px]:pb-0 max-[620px]:flex-col max-[620px]:items-start">
        <span>Informasi lanjutan</span>
        <ul className="flex flex-wrap gap-y-2 gap-x-4.5 [&_a]:text-(--sk-redup) [&_a]:text-xs [&_a]:font-semibold [&_a:hover]:text-(--sk-aksen-teks)">
          <li>
            <Link href="/informasi">Informasi desa</Link>
          </li>
          <li>
            <Link href="/dokumen">Dokumen publik</Link>
          </li>
          <li>
            <Link href="/potensi">Potensi desa</Link>
          </li>
          <li>
            <Link href="/kontak">Kontak pemerintah desa</Link>
          </li>
        </ul>
      </footer>
    </div>
  );
}

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}

/** Skor IDM 0..1 → lebar bar 0..100; nilai tak terbaca tidak dipaksa jadi nol. */
function persen(skor: string): number | null {
  const nilai = Number(String(skor).replace(",", "."));
  if (!Number.isFinite(nilai)) return null;
  return Math.min(100, Math.max(0, Math.round(nilai * 100)));
}
