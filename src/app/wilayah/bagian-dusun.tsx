import Image from "next/image";

import type { daftarWilayahPublik } from "@/features/info-desa/wilayah/application/wilayah-publik";
import { formatNumber } from "@/lib/format-tanggal";

import { palette } from "./bagian-wilayah";

type WilayahRow = Awaited<ReturnType<typeof daftarWilayahPublik>>[number];
type DusunGroup = { name: string; items: WilayahRow[]; luas: number | null };

export function TabelDusun({
  namaDesa,
  groups,
  totalLuas,
  jumlahRt,
  totalKk,
  totalPenduduk,
  pendudukPerDusun,
  kkPerDusun,
}: {
  namaDesa: string | null;
  groups: DusunGroup[];
  totalLuas: number;
  jumlahRt: number;
  totalKk: number;
  totalPenduduk: number;
  pendudukPerDusun: Map<string, number>;
  kkPerDusun: Map<string, number>;
}) {
  return (
    <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[10px]">
      <h2 className="mb-[5px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
        <span className="text-[29px] leading-none text-(--public-accent)">♙</span> Pembagian Wilayah
        Dusun
      </h2>
      <p className="mb-[11px] text-[11px] leading-[1.5] text-(--public-text)/80">
        Daftar dusun, luas wilayah, dan jumlah penduduk di {namaDesa ?? "desa"}.
      </p>
      {groups.length ? (
        <div className="overflow-x-auto rounded-[9px]">
          <table className="w-full border-collapse whitespace-nowrap">
            <thead>
              <tr>
                <th className="bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-left text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                  No
                </th>
                <th className="bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-left text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                  Dusun
                </th>
                <th className="bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-left text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                  Luas Wilayah
                </th>
                <th className="bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-left text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                  Jumlah RT
                </th>
                <th className="bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-left text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                  Jumlah KK
                </th>
                <th className="bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[9px] text-left text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                  Jumlah Penduduk
                </th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group, i) => (
                <tr key={group.name}>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[10px] text-center text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                    {i + 1}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[10px] text-[10px] font-extrabold text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                    <i
                      style={{ background: palette[i % palette.length] }}
                      className="mr-2 inline-block h-[13px] w-[13px] rounded-[4px] align-[-2px]"
                    />
                    {group.name}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[10px] text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                    {group.luas !== null ? `${formatNumber(group.luas)} Ha` : "—"}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[10px] text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                    {new Set(group.items.filter((r) => r.rt).map((r) => `${r.rw ?? ""}::${r.rt}`))
                      .size || "—"}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[10px] text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                    {kkPerDusun.get(group.name) !== undefined
                      ? `${formatNumber(kkPerDusun.get(group.name)!)} KK`
                      : "—"}
                  </td>
                  <td className="border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 py-[10px] text-[10px] text-(--public-text) max-[640px]:px-[6px] max-[640px]:py-2 max-[640px]:text-[12px]">
                    {pendudukPerDusun.get(group.name) !== undefined
                      ? `${formatNumber(pendudukPerDusun.get(group.name)!)} jiwa`
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-3 text-[10px] leading-[1.5] text-(--public-text)/70">
          Data dusun belum tersedia.
        </div>
      )}
      <div className="flex justify-around gap-2 rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[6px] py-[10px] text-[10px] font-black text-(--public-accent) max-[640px]:flex-wrap max-[640px]:text-[12px]">
        <span>Total</span>
        <span>Luas: {totalLuas > 0 ? `${formatNumber(totalLuas)} Ha` : "—"}</span>
        <span>{jumlahRt} RT</span>
        <span>{formatNumber(totalKk)} KK</span>
        <span>{formatNumber(totalPenduduk)} jiwa</span>
      </div>
      <p className="mt-[9px] text-[9px] leading-[1.45] text-(--public-text)/70">
        Luas per dusun diisi lewat data wilayah; jumlah KK dan penduduk per dusun diambil dari data
        kependudukan.
      </p>
    </section>
  );
}

export function KondisiGeografis({
  namaDesa,
  details,
  mapPhoto,
}: {
  namaDesa: string | null;
  details: [string, string][];
  mapPhoto: string | null | undefined;
}) {
  return (
    <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[10px]">
      <h2 className="mb-[5px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
        <span className="text-[29px] leading-none text-(--public-accent)">⌁</span> Kondisi Geografis
      </h2>
      <p className="mt-2 mb-3 text-[12px] leading-[1.55] text-(--public-text)">
        {details.length
          ? `Kondisi geografis ${namaDesa ?? "desa"} berdasarkan informasi yang dikelola pemerintah desa.`
          : `Informasi kondisi geografis ${namaDesa ?? "desa"} belum dilengkapi oleh pemerintah desa.`}
      </p>
      {details.length ? (
        <dl className="m-0 grid">
          {details.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[80px_minmax(0,1fr)] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]"
            >
              <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
                {label}
              </dt>
              <dd className="m-0 text-left text-[11px] text-(--public-text) max-[640px]:text-[12px]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {mapPhoto ? (
        <div className="relative min-h-[130px] overflow-hidden rounded-[10px] bg-[linear-gradient(135deg,#d9e8f6,#a8c7b4)] max-[640px]:min-h-[115px]">
          <Image
            src={mapPhoto}
            alt="Dokumentasi area wilayah desa"
            fill
            unoptimized
            sizes="(max-width: 700px) 100vw, 30vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="relative grid min-h-[130px] place-items-center overflow-hidden rounded-[10px] bg-[linear-gradient(135deg,#d9e8f6,#a8c7b4)] p-[18px] text-center text-[10px] text-(--public-text)/70 max-[640px]:min-h-[115px]">
          Foto kondisi geografis belum tersedia
        </div>
      )}
    </section>
  );
}
