import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";

import { palette, persen, type LaporanApbdes } from "./bagian-apbdes";

export function RealisasiAnggaran({
  laporan,
  realisasiBelanja,
  persenRealisasi,
  sisaBelanjaTampil,
}: {
  laporan: LaporanApbdes;
  realisasiBelanja: string;
  persenRealisasi: number;
  sisaBelanjaTampil: string;
}) {
  return (
    <section
      id="realisasi"
      className="apb-realisasi min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-3"
    >
      <div className="mb-[11px] flex items-center gap-[9px]">
        <span className="grid h-[33px] w-[33px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ▥
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Realisasi Anggaran {laporan.tahun}
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Perbandingan rencana dan realisasi yang telah dicatat pada tahun anggaran ini.
          </p>
        </div>
        <span className="ml-auto whitespace-nowrap rounded-[20px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[10px] py-[6px] text-[10px] font-[850] text-(--public-primary) max-[720px]:text-xs">
          Tahunan
        </span>
      </div>
      <div className="mb-[13px] grid grid-cols-3 gap-2 max-[720px]:grid-cols-1">
        <article className="flex min-w-0 items-center gap-2 rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] p-[10px]">
          <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] text-xl font-[950] text-(--public-primary)">
            ▤
          </span>
          <div className="grid min-w-0 gap-[3px]">
            <small className="text-[9px] text-(--public-text)/75">Realisasi Belanja</small>
            <strong className="text-[15px] font-[950] text-(--public-text) [overflow-wrap:anywhere]">
              {formatRupiah(realisasiBelanja)}
            </strong>
          </div>
        </article>
        <article className="flex min-w-0 items-center gap-2 rounded-[10px] bg-[color-mix(in_srgb,var(--public-secondary)_12%,var(--public-surface))] p-[10px]">
          <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_22%,transparent)] text-xl font-[950] text-(--public-secondary)">
            %
          </span>
          <div className="grid min-w-0 gap-[3px]">
            <small className="text-[9px] text-slate-900/75">Persentase</small>
            <strong className="text-[15px] font-[950] text-slate-900 [overflow-wrap:anywhere]">
              {persen(persenRealisasi)}
            </strong>
          </div>
        </article>
        <article className="flex min-w-0 items-center gap-2 rounded-[10px] bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] p-[10px]">
          <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_15%,transparent)] text-xl font-[950] text-(--public-accent)">
            ◷
          </span>
          <div className="grid min-w-0 gap-[3px]">
            <small className="text-[9px] text-(--public-text)/75">Sisa Anggaran</small>
            <strong className="text-[15px] font-[950] text-(--public-text) [overflow-wrap:anywhere]">
              {formatRupiah(sisaBelanjaTampil)}
            </strong>
          </div>
        </article>
      </div>
      {laporan.bidang.length ? (
        <div className="grid gap-[10px]">
          {laporan.bidang.map((row, index) => (
            <div
              className="grid grid-cols-[22px_minmax(120px,1fr)_minmax(70px,0.8fr)_minmax(110px,auto)_48px] items-center gap-2 text-[10px] max-[1000px]:grid-cols-[20px_minmax(90px,1fr)_minmax(50px,0.7fr)_auto_42px] max-[720px]:grid-cols-[20px_minmax(0,1fr)_46px] max-[720px]:gap-1.5"
              key={row.kode}
            >
              <span className="text-[17px]" style={{ color: palette[index % palette.length] }}>
                ✥
              </span>
              <strong className="text-(--public-text)">{row.uraian}</strong>
              <div className="h-[10px] overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)] max-[720px]:col-[2/4] max-[720px]:row-2">
                <i
                  className="block h-full rounded-[10px]"
                  style={{
                    width: Math.min(100, Math.max(0, row.persen)) + "%",
                    background: palette[index % palette.length],
                  }}
                />
              </div>
              <span className="text-right whitespace-nowrap text-(--public-text)/70 max-[1000px]:text-[9px] max-[720px]:col-2 max-[720px]:row-3 max-[720px]:text-left max-[720px]:whitespace-normal">
                {formatRupiah(row.realisasi)} / {formatRupiah(row.anggaran)}
              </span>
              <b className="text-right text-(--public-secondary) max-[720px]:col-3 max-[720px]:row-3">
                {persen(row.persen)}
              </b>
            </div>
          ))}
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Belum ada rincian realisasi per bidang.
        </p>
      )}
    </section>
  );
}
