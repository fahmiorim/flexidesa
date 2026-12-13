import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";

import { persen, type DokumenLaporan, type LaporanKeuangan } from "./bagian-laporan";

export function MetaLaporan({
  laporan,
  dokumen,
}: {
  laporan: LaporanKeuangan;
  dokumen: DokumenLaporan[];
}) {
  return (
    <section className="lkp-meta mb-[10px] grid grid-cols-[1fr_1.35fr_1fr] gap-[9px] max-[1000px]:grid-cols-2 max-[720px]:grid-cols-1">
      <article className="flex min-w-0 items-center gap-[11px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[linear-gradient(140deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_6%,transparent))] p-[13px] shadow-[0_3px_10px_rgb(30_67_128/0.04)] max-[1000px]:col-[1/-1] max-[720px]:col-auto max-[720px]:p-[10px]">
        <span className="grid h-[52px] w-12 flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[32px] text-(--public-primary)">
          ▤
        </span>
        <div className="grid min-w-0 gap-[5px]">
          <strong className="text-xs font-[950] text-(--public-text)">
            APBDes Tahun {laporan.tahun}
          </strong>
          <small
            className={
              dokumen.length
                ? "inline-block w-max rounded-[20px] bg-[color-mix(in_srgb,var(--public-secondary)_16%,transparent)] px-2 py-1 text-[10px] leading-[1.45] font-black text-(--public-secondary)"
                : "inline-block w-max rounded-[20px] bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] px-2 py-1 text-[10px] leading-[1.45] font-[850] text-(--public-text)"
            }
          >
            {dokumen.length ? "✓　Dokumen dipublikasikan" : "Belum ada dokumen diserahkan"}
          </small>
        </div>
      </article>
      <article className="flex min-w-0 items-center gap-[11px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[linear-gradient(140deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_6%,transparent))] p-[13px] shadow-[0_3px_10px_rgb(30_67_128/0.04)] max-[720px]:p-[10px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[25px] text-(--public-primary)">
          ▦
        </span>
        <div className="grid min-w-0 gap-[5px]">
          <strong className="text-xs font-[950] text-(--public-text)">Periode Laporan</strong>
          <small className="text-[10px] leading-[1.45] text-(--public-text)/70">
            Data tahun anggaran {laporan.tahun}; realisasi triwulan mengikuti pencatatan yang
            tersedia.
          </small>
        </div>
      </article>
      <article className="flex min-w-0 items-center gap-[11px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[linear-gradient(140deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_6%,transparent))] p-[13px] shadow-[0_3px_10px_rgb(30_67_128/0.04)] max-[720px]:p-[10px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[25px] text-(--public-primary)">
          ▣
        </span>
        <div className="grid min-w-0 gap-[5px]">
          <strong className="text-xs font-[950] text-(--public-text)">Dokumen Publik</strong>
          <small className="text-[10px] leading-[1.45] text-(--public-text)/70">
            {dokumen.length} dokumen APBDes telah diserahkan untuk tahun ini.
          </small>
        </div>
      </article>
    </section>
  );
}

export function MetrikLaporan({
  laporan,
  totalPendapatan,
  totalBelanja,
  realisasiBelanja,
  sisaBelanjaTampil,
  serapan,
}: {
  laporan: LaporanKeuangan;
  totalPendapatan: string;
  totalBelanja: string;
  realisasiBelanja: string;
  sisaBelanjaTampil: string;
  serapan: number;
}) {
  return (
    <section className="lkp-metrik mb-[11px] grid grid-cols-4 gap-[9px] max-[1000px]:grid-cols-2 max-[720px]:grid-cols-2 max-[720px]:gap-[7px]">
      <article className="flex min-w-0 items-center gap-[10px] rounded-xl bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-secondary)_20%,var(--public-surface)),color-mix(in_srgb,var(--public-secondary)_6%,var(--public-surface)))] p-[13px] text-(--public-text) shadow-[0_3px_10px_rgb(30_67_128/0.07)] max-[720px]:gap-[7px] max-[720px]:p-[9px]">
        <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-[var(--public-secondary)] text-[28px] font-black text-white max-[720px]:h-[37px] max-[720px]:w-[37px] max-[720px]:text-[21px]">
          ⇩
        </span>
        <div className="grid min-w-0 gap-1">
          <small className="text-[11px] font-black max-[720px]:text-xs">Pendapatan</small>
          <strong className="text-[17px] font-[950] tracking-[-0.035em] [overflow-wrap:anywhere] max-[720px]:text-[13px]">
            {formatRupiah(totalPendapatan)}
          </strong>
          <em className="text-[9px] not-italic opacity-80 max-[720px]:text-xs">
            Anggaran tahun {laporan.tahun}
          </em>
        </div>
      </article>
      <article className="flex min-w-0 items-center gap-[10px] rounded-xl bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-primary)_20%,var(--public-surface)),color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface)))] p-[13px] text-(--public-text) shadow-[0_3px_10px_rgb(30_67_128/0.07)] max-[720px]:gap-[7px] max-[720px]:p-[9px]">
        <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-[var(--public-primary)] text-[28px] font-black text-white max-[720px]:h-[37px] max-[720px]:w-[37px] max-[720px]:text-[21px]">
          ▣
        </span>
        <div className="grid min-w-0 gap-1">
          <small className="text-[11px] font-black max-[720px]:text-xs">Belanja</small>
          <strong className="text-[17px] font-[950] tracking-[-0.035em] [overflow-wrap:anywhere] max-[720px]:text-[13px]">
            {formatRupiah(totalBelanja)}
          </strong>
          <em className="text-[9px] not-italic opacity-80 max-[720px]:text-xs">
            Anggaran tahun {laporan.tahun}
          </em>
        </div>
      </article>
      <article className="flex min-w-0 items-center gap-[10px] rounded-xl bg-[linear-gradient(90deg,color-mix(in_srgb,color-mix(in_srgb,var(--public-primary)_60%,var(--public-text))_20%,var(--public-surface)),color-mix(in_srgb,color-mix(in_srgb,var(--public-primary)_60%,var(--public-text))_6%,var(--public-surface)))] p-[13px] text-(--public-text) shadow-[0_3px_10px_rgb(30_67_128/0.07)] max-[720px]:gap-[7px] max-[720px]:p-[9px]">
        <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-[color-mix(in_srgb,var(--public-primary)_60%,var(--public-text))] text-[28px] font-black text-white max-[720px]:h-[37px] max-[720px]:w-[37px] max-[720px]:text-[21px]">
          ▥
        </span>
        <div className="grid min-w-0 gap-1">
          <small className="text-[11px] font-black max-[720px]:text-xs">Realisasi Belanja</small>
          <strong className="text-[17px] font-[950] tracking-[-0.035em] [overflow-wrap:anywhere] max-[720px]:text-[13px]">
            {formatRupiah(realisasiBelanja)}
          </strong>
          <em className="text-[9px] not-italic opacity-80 max-[720px]:text-xs">
            {persen(serapan)} dari anggaran
          </em>
        </div>
      </article>
      <article className="flex min-w-0 items-center gap-[10px] rounded-xl bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-accent)_20%,var(--public-surface)),color-mix(in_srgb,var(--public-accent)_6%,var(--public-surface)))] p-[13px] text-(--public-text) shadow-[0_3px_10px_rgb(30_67_128/0.07)] max-[720px]:gap-[7px] max-[720px]:p-[9px]">
        <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-[var(--public-accent)] text-[28px] font-black text-white max-[720px]:h-[37px] max-[720px]:w-[37px] max-[720px]:text-[21px]">
          ⚖
        </span>
        <div className="grid min-w-0 gap-1">
          <small className="text-[11px] font-black max-[720px]:text-xs">Sisa Anggaran</small>
          <strong className="text-[17px] font-[950] tracking-[-0.035em] [overflow-wrap:anywhere] max-[720px]:text-[13px]">
            {sisaBelanjaTampil}
          </strong>
          <em className="text-[9px] not-italic opacity-80 max-[720px]:text-xs">
            {persen(Math.max(0, 100 - serapan))} belum terserap
          </em>
        </div>
      </article>
    </section>
  );
}
