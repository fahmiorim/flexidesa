import Link from "next/link";

import { formatSkor } from "@/features/program-data-desa/idm/domain/idm";
import { formatNumber } from "@/lib/format-tanggal";

import {
  namaLengkap,
  type PerangkatBeranda,
  type RekapIdm,
  type StatistikDesa,
} from "./bagian-beranda";

const quickLinks = [
  {
    href: "/layanan/surat",
    icon: "▤",
    title: "Pengajuan Surat",
    description: "Layanan administrasi surat menyurat",
  },
  {
    href: "/kontak",
    icon: "◉",
    title: "Pengaduan",
    description: "Sampaikan aspirasi dan keluhan",
  },
  {
    href: "/statistik",
    icon: "▥",
    title: "Data Desa",
    description: "Data kependudukan dan potensi desa",
  },
  {
    href: "/transparansi/apbdes",
    icon: "▱",
    title: "APBDes",
    description: "Transparansi anggaran desa",
  },
  {
    href: "/agenda",
    icon: "▦",
    title: "Jadwal Kegiatan",
    description: "Agenda dan kegiatan pemerintah desa",
  },
  {
    href: "/layanan",
    icon: "♧",
    title: "Layanan Lainnya",
    description: "Lihat semua layanan desa",
  },
];

/**
 * Tautan cepat: string literal penuh per posisi (6 item, urutan tetap).
 *
 * Meniru aturan `:nth-child` CSS lama: desktop 6 kolom (garis kanan kecuali
 * terakhir), ≤900px 3 kolom (item ke-3 tanpa garis kanan, baris ke-2 bergaris
 * atas), ≤620px 2 kolom (ganjil bergaris kanan, baris ke-2+ bergaris atas).
 */
const TAUTAN_CEPAT = [
  "flex min-w-0 items-center gap-2.5 border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[9px] py-[7px] max-[620px]:gap-[7px] max-[620px]:px-1 max-[620px]:py-[7px] max-[620px]:border-r-0",
  "flex min-w-0 items-center gap-2.5 border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[9px] py-[7px] max-[620px]:gap-[7px] max-[620px]:px-1 max-[620px]:py-[7px]",
  "flex min-w-0 items-center gap-2.5 border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[9px] py-[7px] max-[620px]:gap-[7px] max-[620px]:px-1 max-[620px]:py-[7px] max-[900px]:border-r-0 max-[620px]:border-r-0 max-[620px]:border-t",
  "flex min-w-0 items-center gap-2.5 border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[9px] py-[7px] max-[620px]:gap-[7px] max-[620px]:px-1 max-[620px]:py-[7px] max-[900px]:border-t max-[620px]:border-t",
  "flex min-w-0 items-center gap-2.5 border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[9px] py-[7px] max-[620px]:gap-[7px] max-[620px]:px-1 max-[620px]:py-[7px] max-[900px]:border-t max-[620px]:border-r-0 max-[620px]:border-t",
  "flex min-w-0 items-center gap-2.5 border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[9px] py-[7px] max-[620px]:gap-[7px] max-[620px]:px-1 max-[620px]:py-[7px] max-[900px]:border-t max-[620px]:border-r max-[620px]:border-t",
];

/** Kartu panel beranda: permukaan + teks dari token tema (gelap ikut Samudra). */
const KARTU_SAMBUTAN =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] relative min-h-[205px] overflow-hidden bg-[linear-gradient(110deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface)))] p-[15px_19px] max-[620px]:min-h-[170px] max-[620px]:p-3";
const KARTU_STATISTIK =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) shadow-[0_6px_20px_rgba(0,0,0,0.05)] p-[15px] max-[620px]:p-[11px]";
/** Lingkaran ikon ubin statistik: tint primer + teks primer, aksen saat tema gelap. */
const IKON_UBIN =
  "row-span-2 grid h-9 w-9 place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[20px] text-(--public-primary) [.site[data-gelap=ya]_&]:bg-[color-mix(in_srgb,var(--public-primary)_24%,transparent)] [.site[data-gelap=ya]_&]:text-(--public-accent)";

export function AksesCepat() {
  return (
    <nav
      className="relative z-[3] -mt-px grid grid-cols-6 rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-surface)_94%,transparent)] p-[10px_12px] shadow-[0_7px_22px_rgba(0,0,0,0.08)] max-[900px]:grid-cols-3 max-[620px]:grid-cols-2 max-[620px]:p-[7px]"
      aria-label="Akses cepat"
    >
      {quickLinks.map((item, index) => (
        <Link href={item.href} className={TAUTAN_CEPAT[index]} key={item.title}>
          <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))] text-[23px] text-(--public-primary) [.site[data-gelap=ya]_&]:bg-[color-mix(in_srgb,var(--public-primary)_26%,transparent)] [.site[data-gelap=ya]_&]:text-(--public-accent) max-[620px]:h-[33px] max-[620px]:w-[33px] max-[620px]:text-[18px]">
            {item.icon}
          </span>
          <span className="grid min-w-0 gap-[3px]">
            <strong className="text-[11px] font-[850] max-[620px]:text-[12px]">{item.title}</strong>
            <small className="text-[9px] leading-[1.35] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-[620px]:text-[12px]">
              {item.description}
            </small>
          </span>
        </Link>
      ))}
    </nav>
  );
}

export function SambutanStatistik({
  intro,
  leader,
  statistik,
  rekapIdm,
  tahunIdm,
}: {
  intro: string;
  leader: PerangkatBeranda | undefined;
  statistik: StatistikDesa;
  rekapIdm: RekapIdm;
  tahunIdm: number;
}) {
  // Model konten Lapis 2: kartu statistik hanya tampil bila minimal satu
  // metrik terisi (tanpa angka 0 yang dipamerkan); ubin IDM hanya bila
  // skornya ada. Sambutan (Lapis 1) selalu tampil.
  const wargaTerdata = statistik.perDusun.reduce((sum, row) => sum + row.total, 0);
  const adaStatistik =
    statistik.total > 0 ||
    statistik.keluarga > 0 ||
    statistik.perDusun.length > 0 ||
    wargaTerdata > 0;
  const adaIdm = rekapIdm.skor !== null;
  return (
    <section
      className={
        adaStatistik
          ? "mt-[14px] grid grid-cols-[1.25fr_0.9fr] gap-[14px] max-[900px]:grid-cols-2 max-[620px]:grid-cols-1 max-[620px]:gap-2.5"
          : "mt-[14px] grid grid-cols-1 gap-[14px]"
      }
    >
      <article className={KARTU_SAMBUTAN}>
        <h2 className="m-0 font-(--public-heading-font) text-[17px] font-[850] leading-[1.25] tracking-[-0.03em] max-[620px]:text-[14px]">
          <span className="mr-[7px] text-[22px] text-(--public-primary)">✓</span> Sambutan Kepala
          Desa
        </h2>
        <p className="absolute left-9 top-[52px] m-0 font-[Georgia,serif] text-[55px] leading-none text-(--public-primary) max-[620px]:left-5 max-[620px]:top-11 max-[620px]:text-[42px]">
          “
        </p>
        <p className="relative z-[1] ml-[46px] mt-[17px] max-w-[75%] whitespace-pre-line text-[11px] leading-[1.55] max-[620px]:ml-8 max-[620px]:mt-3 max-[620px]:max-w-[88%] max-[620px]:text-[12px]">
          {intro}
        </p>
        {leader ? (
          <div className="absolute bottom-[14px] right-[22px] grid gap-[3px] text-right max-[620px]:bottom-2.5 max-[620px]:right-3">
            <strong className="text-[11px] max-[620px]:text-[12px]">{namaLengkap(leader)}</strong>
            <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-[620px]:text-[12px]">
              {leader.jabatan}
            </small>
          </div>
        ) : null}
      </article>
      {adaStatistik ? (
        <article className={KARTU_STATISTIK}>
          <div className="flex items-center justify-between gap-2.5">
            <h2 className="m-0 font-(--public-heading-font) text-[16px] font-[850] leading-[1.25] tracking-[-0.03em] max-[620px]:text-[14px]">
              ▥　Statistik Desa
            </h2>
            <Link
              href="/statistik"
              className="whitespace-nowrap text-[10px] font-extrabold text-(--public-primary) [.site[data-gelap=ya]_&]:text-(--public-accent)"
            >
              Lihat Detail →
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="grid grid-cols-[38px_1fr] grid-rows-[auto_auto] items-center gap-x-2 gap-y-px rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[9px]">
              <span className={IKON_UBIN}>♙</span>
              <strong className="text-[17px] font-black leading-[1.15] max-[620px]:text-[14px]">
                {formatNumber(statistik.total)}
              </strong>
              <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Jumlah Penduduk
              </small>
            </div>
            <div className="grid grid-cols-[38px_1fr] grid-rows-[auto_auto] items-center gap-x-2 gap-y-px rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[9px]">
              <span className={IKON_UBIN}>⌂</span>
              <strong className="text-[17px] font-black leading-[1.15] max-[620px]:text-[14px]">
                {formatNumber(statistik.keluarga)}
              </strong>
              <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Kepala Keluarga
              </small>
            </div>
            <div className="grid grid-cols-[38px_1fr] grid-rows-[auto_auto] items-center gap-x-2 gap-y-px rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[9px]">
              <span className={IKON_UBIN}>◎</span>
              <strong className="text-[17px] font-black leading-[1.15] max-[620px]:text-[14px]">
                {formatNumber(statistik.perDusun.length)}
              </strong>
              <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Dusun
              </small>
            </div>
            <div className="grid grid-cols-[38px_1fr] grid-rows-[auto_auto] items-center gap-x-2 gap-y-px rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[9px]">
              <span className={IKON_UBIN}>⌖</span>
              <strong className="text-[17px] font-black leading-[1.15] max-[620px]:text-[14px]">
                {formatNumber(wargaTerdata)}
              </strong>
              <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Warga terdata
              </small>
            </div>
            {adaIdm ? (
              <Link
                href="/desa/status-des"
                className="grid grid-cols-[38px_1fr] grid-rows-[auto_auto] items-center gap-x-2 gap-y-px rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[9px]"
              >
                <span className={IKON_UBIN}>◎</span>
                <strong className="text-[17px] font-black leading-[1.15] max-[620px]:text-[14px]">
                  {formatSkor(rekapIdm.skor)}
                </strong>
                <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Skor IDM {tahunIdm}
                  {rekapIdm.status ? ` · ${rekapIdm.status}` : ""}
                </small>
              </Link>
            ) : null}
          </div>
        </article>
      ) : null}
    </section>
  );
}
