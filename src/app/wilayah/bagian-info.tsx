import { formatNumber } from "@/lib/format-tanggal";

import { type ProfilWilayah } from "./bagian-wilayah";

export function InformasiWilayah({
  profil,
  jumlahDusun,
  jumlahRw,
  jumlahRt,
  totalPenduduk,
  totalKk,
}: {
  profil: ProfilWilayah | null;
  jumlahDusun: number;
  jumlahRw: number;
  jumlahRt: number;
  totalPenduduk: number;
  totalKk: number;
}) {
  return (
    <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[10px]">
      <h2 className="mb-2 flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
        <span className="text-[29px] leading-none text-(--public-accent)">ⓘ</span> Informasi Wilayah
      </h2>
      <dl className="m-0 grid">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ⌖ Luas Wilayah
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {profil?.luasWilayah
              ? `${formatNumber(Number(profil.luasWilayah))} Ha`
              : "Belum tersedia"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ▧ Jumlah Dusun
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {jumlahDusun || "—"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            Jumlah RW
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {jumlahRw || "—"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            Jumlah RT
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {jumlahRt || "—"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ♧ Jumlah Penduduk
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {formatNumber(totalPenduduk)} jiwa
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ⌂ Jumlah KK
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {formatNumber(totalKk)} KK
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ⌁ Ketinggian
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {profil?.ketinggian ?? "Belum tersedia"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ♨ Suhu Rata-rata
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {profil?.suhuRataRata ?? "Belum tersedia"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ≋ Curah Hujan
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {profil?.curahHujan ?? "Belum tersedia"}
          </dd>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-2 last:border-0 max-[640px]:py-[7px]">
          <dt className="text-[11px] font-extrabold text-(--public-text) max-[640px]:text-[12px]">
            ▱ Topografi
          </dt>
          <dd className="m-0 text-right text-[11px] text-(--public-text) max-[640px]:text-[12px]">
            {profil?.topografi ?? "Belum tersedia"}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export function BatasWilayah({ rows }: { rows: (string | null | undefined)[][] }) {
  return (
    <section
      className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[10px]"
      id="batas-administratif"
    >
      <h2 className="mb-2 flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
        <span className="text-[29px] leading-none text-(--public-accent)">⇄</span> Batas Wilayah
        Administratif
      </h2>
      {rows.length ? (
        <dl className="m-0 grid">
          {rows.map(([label, value]) => (
            <div
              key={label ?? ""}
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
      ) : (
        <p className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-3 text-[10px] leading-[1.5] text-(--public-text)/70">
          Informasi batas administratif belum dilengkapi.
        </p>
      )}
    </section>
  );
}
