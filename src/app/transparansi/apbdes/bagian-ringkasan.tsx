import type { CSSProperties } from "react";

import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";

import { JudulSeksi, persen, type LaporanApbdes } from "./bagian-apbdes";

type BarisBidang = LaporanApbdes["bidang"][number];
type DonutBidang = BarisBidang & { color: string; start: number; end: number };

export function RingkasanApbdes({
  laporan,
  namaDesa,
  totalPendapatan,
  totalBelanja,
  totalPembiayaan,
}: {
  laporan: LaporanApbdes;
  namaDesa: string | null;
  totalPendapatan: string;
  totalBelanja: string;
  totalPembiayaan: string;
}) {
  return (
    <section
      id="apbdes"
      className="apb-ringkasan min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-3"
    >
      <JudulSeksi
        ikon="▥"
        judul={"Ringkasan APBDes Tahun " + laporan.tahun}
        keterangan={"Rencana pendapatan, belanja, dan pembiayaan " + (namaDesa ?? "desa") + "."}
      />
      <div className="apb-angka grid grid-cols-3 gap-[9px] max-[720px]:grid-cols-1">
        <article className="flex min-w-0 items-center gap-[9px] rounded-[11px] bg-[color-mix(in_srgb,var(--public-secondary)_12%,var(--public-surface))] p-[11px] max-[720px]:p-[9px]">
          <span className="grid h-[37px] w-[37px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_22%,transparent)] text-[27px] font-black text-(--public-secondary)">
            ↓
          </span>
          <div className="grid min-w-0 gap-1">
            <small className="text-[10px] font-[850] text-slate-900">Pendapatan Desa</small>
            <strong className="text-[17px] font-[950] tracking-[-0.035em] text-slate-900 [overflow-wrap:anywhere] max-[720px]:text-base">
              {formatRupiah(totalPendapatan)}
            </strong>
          </div>
        </article>
        <article className="flex min-w-0 items-center gap-[9px] rounded-[11px] bg-[color-mix(in_srgb,var(--public-accent)_12%,var(--public-surface))] p-[11px] max-[720px]:p-[9px]">
          <span className="grid h-[37px] w-[37px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_22%,transparent)] text-[27px] font-black text-(--public-accent)">
            ↑
          </span>
          <div className="grid min-w-0 gap-1">
            <small className="text-[10px] font-[850] text-slate-900">Belanja Desa</small>
            <strong className="text-[17px] font-[950] tracking-[-0.035em] text-slate-900 [overflow-wrap:anywhere] max-[720px]:text-base">
              {formatRupiah(totalBelanja)}
            </strong>
          </div>
        </article>
        <article className="flex min-w-0 items-center gap-[9px] rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface))] p-[11px] max-[720px]:p-[9px]">
          <span className="grid h-[37px] w-[37px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] text-[27px] font-black text-(--public-primary)">
            =
          </span>
          <div className="grid min-w-0 gap-1">
            <small className="text-[10px] font-[850] text-slate-900">Pembiayaan (Netto)</small>
            <strong className="text-[17px] font-[950] tracking-[-0.035em] text-slate-900 [overflow-wrap:anywhere] max-[720px]:text-base">
              {formatRupiah(totalPembiayaan)}
            </strong>
          </div>
        </article>
      </div>
    </section>
  );
}

export function KomposisiBelanja({
  donut,
  donutStyle,
  totalBelanja,
  komposisiTotal,
}: {
  donut: DonutBidang[];
  donutStyle: CSSProperties | undefined;
  totalBelanja: string;
  komposisiTotal: number;
}) {
  return (
    <section className="apb-komposisi min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-3">
      <JudulSeksi
        ikon="▱"
        judul="Komposisi Belanja Desa"
        keterangan="Alokasi anggaran berdasarkan bidang belanja."
      />
      {donut.length ? (
        <div className="apb-donat-isi grid grid-cols-[minmax(180px,0.72fr)_minmax(0,1.45fr)] items-center gap-[15px] max-[720px]:grid-cols-1 max-[720px]:gap-2">
          <div className="grid place-items-center p-[5px]">
            <div
              className="relative grid aspect-square w-[min(100%,185px)] place-items-center rounded-full before:absolute before:inset-[20%] before:rounded-full before:bg-(--public-surface) before:content-[''] max-[720px]:w-40"
              style={donutStyle}
            >
              <div className="relative grid gap-1 text-center">
                <small className="text-[10px] text-(--public-text)/70">Total Belanja</small>
                <strong className="text-base font-[950] text-(--public-text)">
                  {formatRupiah(totalBelanja)}
                </strong>
              </div>
            </div>
          </div>
          <div className="grid gap-[9px] max-[720px]:gap-2">
            {donut.map((row) => (
              <div
                key={row.kode}
                className="grid grid-cols-[11px_minmax(0,1fr)_auto_auto] items-center gap-2 text-[10px] max-[720px]:grid-cols-[10px_minmax(0,1fr)_auto] max-[720px]:gap-1.5 max-[720px]:text-xs"
              >
                <i className="h-[10px] w-[10px] rounded-full" style={{ background: row.color }} />
                <span className="text-(--public-text)">{row.uraian}</span>
                <strong className="whitespace-nowrap text-[10px] text-(--public-text) max-[720px]:text-xs">
                  {formatRupiah(row.anggaran)}
                </strong>
                <small className="min-w-[42px] text-right text-(--public-text)/70 max-[720px]:col-2 max-[720px]:row-2 max-[720px]:text-left">
                  {persen(komposisiTotal ? (Number(row.anggaran) / komposisiTotal) * 100 : 0)}
                </small>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Rincian bidang belanja belum tersedia untuk tahun anggaran ini.
        </p>
      )}
    </section>
  );
}
