import { formatRupiah } from "@/features/keuangan-desa/keuangan/domain/keuangan";

import { JudulSeksi, type LaporanApbdes } from "./bagian-apbdes";

export function RincianPendapatan({
  pendapatan,
  totalPendapatan,
}: {
  pendapatan: LaporanApbdes["pendapatan"];
  totalPendapatan: string;
}) {
  return (
    <section
      id="laporan"
      className="apb-pendapatan min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none [ &_h2]:text-sm"
    >
      <JudulSeksi
        ikon="♧"
        judul="Rincian Pendapatan Desa"
        keterangan="Rencana per sumber pendapatan."
      />
      {pendapatan.length ? (
        <div className="overflow-auto rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)]">
          <table className="w-full border-collapse text-[10px]">
            <thead>
              <tr>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-2 text-left align-top font-black whitespace-nowrap text-(--public-text)">
                  No
                </th>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-2 text-left align-top font-black whitespace-nowrap text-(--public-text)">
                  Sumber Pendapatan
                </th>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-2 text-right align-top font-black whitespace-nowrap text-(--public-text)">
                  Rencana (Rp)
                </th>
              </tr>
            </thead>
            <tbody>
              {pendapatan.map((row, index) => (
                <tr key={row.kode}>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-2 text-center align-top text-(--public-text)">
                    {index + 1}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-2 text-left align-top text-(--public-text)">
                    {row.uraian}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-2 text-right align-top whitespace-nowrap text-(--public-text)">
                    {formatRupiah(row.anggaran)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th
                  colSpan={2}
                  className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[7px] py-2 text-left align-top font-black text-(--public-primary)"
                >
                  Total Pendapatan Desa
                </th>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[7px] py-2 text-right align-top font-black whitespace-nowrap text-(--public-primary)">
                  {formatRupiah(totalPendapatan)}
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Rincian sumber pendapatan belum diisi pada APBDes.
        </p>
      )}
    </section>
  );
}

export function RincianBelanja({
  bidang,
  totalBelanja,
}: {
  bidang: LaporanApbdes["bidang"];
  totalBelanja: string;
}) {
  return (
    <section className="apb-belanja min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none [ &_h2]:text-sm">
      <JudulSeksi
        ikon="🛒"
        judul="Rincian Belanja Desa"
        keterangan="Rencana anggaran per bidang."
      />
      {bidang.length ? (
        <div className="overflow-auto rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)]">
          <table className="w-full border-collapse text-[10px]">
            <thead>
              <tr>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-2 text-left align-top font-black whitespace-nowrap text-(--public-text)">
                  No
                </th>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-2 text-left align-top font-black whitespace-nowrap text-(--public-text)">
                  Bidang Belanja
                </th>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-2 text-right align-top font-black whitespace-nowrap text-(--public-text)">
                  Rencana (Rp)
                </th>
              </tr>
            </thead>
            <tbody>
              {bidang.map((row, index) => (
                <tr key={row.kode}>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-2 text-center align-top text-(--public-text)">
                    {index + 1}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-2 text-left align-top text-(--public-text)">
                    {row.uraian}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[7px] py-2 text-right align-top whitespace-nowrap text-(--public-text)">
                    {formatRupiah(row.anggaran)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th
                  colSpan={2}
                  className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[7px] py-2 text-left align-top font-black text-(--public-primary)"
                >
                  Total Belanja Desa
                </th>
                <th className="border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[7px] py-2 text-right align-top font-black whitespace-nowrap text-(--public-primary)">
                  {formatRupiah(totalBelanja)}
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Rincian bidang belanja belum diisi pada APBDes.
        </p>
      )}
    </section>
  );
}
