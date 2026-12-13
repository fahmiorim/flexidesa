import Link from "next/link";

import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";

import {
  persen,
  type Kuartal,
  type LaporanKeuangan,
  type TriwulanKeuangan,
} from "./bagian-laporan";

export function GrafikRealisasi({
  serapan,
  realisasiBelanja,
  sisaBelanjaTampil,
}: {
  serapan: number;
  realisasiBelanja: string;
  sisaBelanjaTampil: string;
}) {
  return (
    <section className="lkp-donat min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] text-center shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-[11px]">
      <div className="mb-3 flex items-center gap-[9px] text-left">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ◔
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Grafik Realisasi Anggaran
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Persentase realisasi belanja tahunan.
          </p>
        </div>
      </div>
      <div
        className="relative mx-auto my-2 mb-[14px] grid aspect-square w-[174px] max-w-full place-items-center rounded-full before:absolute before:inset-[19%] before:rounded-full before:bg-(--public-surface) before:content-['']"
        style={{
          background:
            "conic-gradient(var(--public-primary) " +
            serapan +
            "%, color-mix(in srgb, var(--public-primary) 15%, transparent) 0)",
        }}
      >
        <div className="relative grid gap-1">
          <small className="text-[11px] text-(--public-text)/70">Realisasi</small>
          <strong className="text-[21px] font-[950] text-(--public-text)">{persen(serapan)}</strong>
        </div>
      </div>
      <div className="mx-auto grid max-w-[280px] gap-[9px] text-left">
        <span className="grid grid-cols-[12px_1fr] gap-x-2 gap-y-[5px] text-[10px] text-(--public-text)">
          <i className="row-span-2 h-[11px] w-[11px] rounded bg-(--public-primary)" />
          Realisasi{" "}
          <b className="col-2 text-[11px] text-(--public-text)">{formatRupiah(realisasiBelanja)}</b>
        </span>
        <span className="grid grid-cols-[12px_1fr] gap-x-2 gap-y-[5px] text-[10px] text-(--public-text)">
          <i className="row-span-2 h-[11px] w-[11px] rounded bg-[color-mix(in_srgb,var(--public-primary)_15%,transparent)]" />
          Sisa anggaran{" "}
          <b className="col-2 text-[11px] text-(--public-text)">{sisaBelanjaTampil}</b>
        </span>
      </div>
    </section>
  );
}

export function GrafikTriwulan({
  quarters,
  maxQuarter,
  totalBelanja,
}: {
  quarters: Kuartal[];
  maxQuarter: number;
  totalBelanja: string;
}) {
  return (
    <section className="lkp-triwulan min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-[11px]">
      <div className="mb-3 flex items-center gap-[9px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ▥
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Realisasi Penyerapan per Triwulan
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Akumulasi nilai triwulan dibanding pagu anggaran.
          </p>
        </div>
      </div>
      <div className="grid min-h-[210px] grid-cols-4 items-end gap-[9px] border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_42px,color-mix(in_srgb,var(--public-text)_8%,transparent)_43px)] px-2 pt-[14px] max-[720px]:gap-[5px] max-[720px]:px-[2px]">
        {quarters.map((quarter) => (
          <div
            className="grid min-w-0 grid-rows-[auto_135px_auto_auto] items-end gap-[5px] text-center max-[720px]:grid-rows-[auto_110px_auto_auto]"
            key={quarter.label}
          >
            <strong className="text-[10px] text-(--public-text)">
              {persen(
                Number(totalBelanja) > 0 ? (Number(quarter.value) / Number(totalBelanja)) * 100 : 0,
              )}
            </strong>
            <div className="flex h-[135px] items-end justify-center overflow-hidden rounded-t-[7px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] max-[720px]:h-[110px]">
              <i
                className="block min-h-0 w-full rounded-t-[7px] bg-[linear-gradient(180deg,var(--public-primary),var(--public-secondary))]"
                style={{ height: (Number(quarter.value) / maxQuarter) * 100 + "%" }}
              />
            </div>
            <b className="text-[9px] text-(--public-text) max-[720px]:text-xs">{quarter.label}</b>
            <small className="text-[8px] text-(--public-text)/70 max-[720px]:text-[7px]">
              {quarter.period}
            </small>
          </div>
        ))}
      </div>
      <p className="m-0 mt-[9px] text-[9px] leading-[1.5] text-(--public-text)/60">
        Triwulan tanpa pencatatan ditampilkan sebagai Rp0, bukan estimasi.
      </p>
    </section>
  );
}

export function InfoLaporan({
  laporan,
  dokumenCount,
  triwulan,
}: {
  laporan: LaporanKeuangan;
  dokumenCount: number;
  triwulan: TriwulanKeuangan;
}) {
  return (
    <section className="lkp-info min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-[11px]">
      <div className="mb-3 flex items-center gap-[9px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ⓘ
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Informasi Laporan
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Keterangan data yang ditampilkan.
          </p>
        </div>
      </div>
      <dl className="m-0 mb-3 grid gap-0">
        <div className="flex justify-between gap-[10px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[9px] text-[10px]">
          <dt className="text-(--public-text)/70">Tahun anggaran</dt>
          <dd className="m-0 font-black text-(--public-text)">{laporan.tahun}</dd>
        </div>
        <div className="flex justify-between gap-[10px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[9px] text-[10px]">
          <dt className="text-(--public-text)/70">Dokumen diserahkan</dt>
          <dd className="m-0 font-black text-(--public-text)">{dokumenCount}</dd>
        </div>
        <div className="flex justify-between gap-[10px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[9px] text-[10px]">
          <dt className="text-(--public-text)/70">Realisasi triwulan</dt>
          <dd className="m-0 font-black text-(--public-text)">{triwulan.baris.length} bidang</dd>
        </div>
      </dl>
      <Link
        href={"/transparansi/apbdes?tahun=" + laporan.tahun}
        className="block rounded-[22px] border border-(--public-primary) p-[10px] text-center text-[10px] font-black text-(--public-primary)"
      >
        Lihat APBDes lengkap　→
      </Link>
    </section>
  );
}
