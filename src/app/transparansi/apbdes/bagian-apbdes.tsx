import type { listLaporanDokumenApbdesPublik } from "@/features/keuangan-desa/keuangan/application/laporan-dokumen-publik-use-cases";
import type { getLaporanApbdesPublik } from "@/features/keuangan-desa/keuangan/application/laporan-publik-use-cases";

export type LaporanApbdes = Awaited<ReturnType<typeof getLaporanApbdesPublik>>;
export type DokumenApbdes = Awaited<ReturnType<typeof listLaporanDokumenApbdesPublik>>[number];

/** Warna grafik mengikuti token tema agar diagram ikut berganti saat tema diganti. */
export const palette = [
  "var(--public-primary)",
  "var(--public-accent)",
  "var(--public-secondary)",
  "color-mix(in srgb, var(--public-primary) 50%, var(--public-surface))",
  "color-mix(in srgb, var(--public-accent) 55%, var(--public-text))",
];

export function persen(value: number) {
  return value.toLocaleString("id-ID", { maximumFractionDigits: 2 }) + "%";
}

export function JudulSeksi({
  ikon,
  judul,
  keterangan,
}: {
  ikon: string;
  judul: string;
  keterangan?: string;
}) {
  return (
    <div className="mb-[11px] flex items-center gap-[9px]">
      <span className="grid h-[33px] w-[33px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
        {ikon}
      </span>
      {keterangan ? (
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            {judul}
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            {keterangan}
          </p>
        </div>
      ) : (
        <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
          {judul}
        </h2>
      )}
    </div>
  );
}
