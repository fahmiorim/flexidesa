import Link from "next/link";

import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";

import { persen, tanggal, type DokumenLaporan, type LaporanKeuangan } from "./bagian-laporan";

export function RealisasiApbdes({ laporan }: { laporan: LaporanKeuangan }) {
  return (
    <section className="lkp-realisasi min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-[11px]">
      <div className="mb-3 flex items-center gap-[9px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ▥
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Realisasi APBDes {laporan.tahun}
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Ringkasan pendapatan, belanja, dan pembiayaan desa.
          </p>
        </div>
      </div>
      <div className="overflow-auto rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)]">
        <table className="lkp-tabel w-full border-collapse text-[10px] max-[720px]:text-xs">
          <thead>
            <tr>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-2 py-[10px] text-left font-black whitespace-normal text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                Uraian
              </th>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-2 py-[10px] text-right font-black whitespace-nowrap text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                Anggaran (Rp)
              </th>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-2 py-[10px] text-right font-black whitespace-nowrap text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                Realisasi (Rp)
              </th>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-2 py-[10px] text-right font-black whitespace-nowrap text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                Persentase
              </th>
            </tr>
          </thead>
          <tbody>
            {laporan.baris.map((row, index) => (
              <tr
                key={row.kode}
                className="even:bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)]"
              >
                <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-[10px] text-left font-extrabold whitespace-normal text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                  <span
                    className={
                      index === 1
                        ? "mr-[7px] inline-block h-2 w-2 rounded-full bg-(--public-primary)"
                        : index === 2
                          ? "mr-[7px] inline-block h-2 w-2 rounded-full bg-(--public-accent)"
                          : "mr-[7px] inline-block h-2 w-2 rounded-full bg-(--public-secondary)"
                    }
                  />
                  {row.uraian}
                </td>
                <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-[10px] text-right whitespace-nowrap text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                  {formatRupiah(row.anggaran)}
                </td>
                <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-[10px] text-right whitespace-nowrap text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                  {formatRupiah(row.realisasi)}
                </td>
                <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-[10px] text-right whitespace-nowrap text-(--public-text) max-[720px]:px-[6px] max-[720px]:py-2">
                  {persen(row.persen)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-2 py-[10px] text-left font-black whitespace-normal text-(--public-primary) max-[720px]:px-[6px] max-[720px]:py-2">
                Total Pendapatan + Belanja + Pembiayaan
              </th>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-2 py-[10px] text-right font-black whitespace-nowrap text-(--public-primary) max-[720px]:px-[6px] max-[720px]:py-2">
                {formatRupiah(laporan.total.anggaran)}
              </th>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-2 py-[10px] text-right font-black whitespace-nowrap text-(--public-primary) max-[720px]:px-[6px] max-[720px]:py-2">
                {formatRupiah(laporan.total.realisasi)}
              </th>
              <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-2 py-[10px] text-right font-black whitespace-nowrap text-(--public-primary) max-[720px]:px-[6px] max-[720px]:py-2">
                —
              </th>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="m-0 mt-[9px] text-[9px] leading-[1.5] text-(--public-text)/60">
        Nilai ditampilkan berdasarkan pencatatan APBDes tenant desa yang sedang diakses.
      </div>
    </section>
  );
}

export function RincianBidang({ bidang }: { bidang: LaporanKeuangan["bidang"] }) {
  return (
    <section className="lkp-bidang min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-[11px]">
      <div className="mb-3 flex items-center gap-[9px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ▤
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Rincian Belanja per Bidang
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Perbandingan anggaran dan realisasi pada setiap bidang belanja.
          </p>
        </div>
      </div>
      {bidang.length ? (
        <div className="grid gap-[13px]">
          {bidang.map((row) => (
            <div
              className="grid grid-cols-[minmax(0,1fr)_minmax(90px,0.9fr)_52px] items-center gap-[10px] max-[720px]:grid-cols-[minmax(0,1fr)_48px] max-[720px]:gap-[6px]"
              key={row.kode}
            >
              <div className="grid min-w-0 gap-1">
                <strong className="text-[10px] text-(--public-text)">{row.uraian}</strong>
                <small className="text-[9px] text-(--public-text)/70">
                  {formatRupiah(row.realisasi)} / {formatRupiah(row.anggaran)}
                </small>
              </div>
              <div className="h-[10px] overflow-hidden rounded-[20px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)] max-[720px]:col-[1/-1] max-[720px]:row-2">
                <i
                  className="block h-full rounded-[20px] bg-[linear-gradient(90deg,var(--public-primary),var(--public-secondary))]"
                  style={{ width: Math.min(100, Math.max(0, row.persen)) + "%" }}
                />
              </div>
              <b className="text-right text-[10px] text-(--public-text)">{persen(row.persen)}</b>
            </div>
          ))}
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Rincian bidang belanja belum tersedia.
        </p>
      )}
    </section>
  );
}

export function DokumenTerkait({ dokumen }: { dokumen: DokumenLaporan[] }) {
  return (
    <section className="lkp-dokumen min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-[11px]">
      <div className="mb-3 flex items-center gap-[9px]">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ▧
        </span>
        <div>
          <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
            Dokumen Terkait
          </h2>
          <p className="m-0 mt-[3px] text-[10px] text-(--public-text)/70 max-[720px]:text-xs">
            Dokumen APBDes yang telah diserahkan dan dapat diakses publik.
          </p>
        </div>
      </div>
      {dokumen.length ? (
        <div className="grid gap-0">
          {dokumen.map((doc) => (
            <article
              key={doc.id}
              className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] p-2 last:border-b-0"
            >
              <span className="grid h-9 w-[31px] flex-none place-items-center rounded-md bg-(--public-accent) text-[9px] font-[950] text-white">
                PDF
              </span>
              <div className="grid min-w-0 flex-1 gap-1">
                <strong className="text-[10px] text-(--public-text) [overflow-wrap:anywhere]">
                  {doc.judul}
                </strong>
                <small className="text-[9px] text-(--public-text)/70">
                  {doc.tahun} · {doc.semesterLabel} · Diserahkan {tanggal(doc.diserahkanPada)}
                </small>
              </div>
              <Link
                href={"/desa/apbdes/dokumen/" + doc.id + "/berkas"}
                aria-label={"Unduh " + doc.judul}
                className="grid h-[29px] w-[29px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-xl font-black text-(--public-primary)"
              >
                ↓
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Belum ada dokumen APBDes yang dipublikasikan untuk tahun ini. Dokumen akan muncul setelah
          Admin Desa mengunggah dan mencatat penyerahannya.
        </p>
      )}
    </section>
  );
}
