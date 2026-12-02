import Image from "next/image";

import type { proyeksikanKelompokRings } from "@/features/pertanahan-gis/gis/domain/peta-cetak";

import type { AreaShape } from "./bagian-wilayah";

type ProyeksiPeta = ReturnType<typeof proyeksikanKelompokRings>;

export function PetaWilayah({
  namaDesa,
  shapes,
  projected,
  mapPhoto,
}: {
  namaDesa: string | null;
  shapes: AreaShape[];
  projected: ProyeksiPeta;
  mapPhoto: string | null | undefined;
}) {
  return (
    <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[10px]">
      <h2 className="mb-[5px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
        <span className="text-[29px] leading-none text-(--public-accent)">◫</span> Peta Wilayah{" "}
        {namaDesa ?? "Desa"}
      </h2>
      <p className="mb-[11px] text-[11px] leading-[1.5] text-(--public-text)/80">
        Peta batas wilayah dan pembagian dusun yang telah dipublikasikan.
      </p>
      <div
        className="relative isolate grid min-h-[320px] place-items-center overflow-hidden rounded-[12px] bg-[#718d61] shadow-[inset_0_0_0_1px_#fff] max-[640px]:min-h-[240px]"
        id="peta-wilayah"
      >
        {mapPhoto ? (
          <Image
            className="z-[0] object-cover saturate-[1.12] contrast-[1.04]"
            src={mapPhoto}
            alt="Citra wilayah desa"
            fill
            unoptimized
            sizes="(max-width: 900px) 100vw, 60vw"
          />
        ) : null}
        {shapes.length ? (
          <svg
            className="relative z-[1] block h-full min-h-[320px] w-full bg-transparent [aspect-ratio:1.54] drop-shadow-[0_4px_5px_#132c3b50] max-[640px]:min-h-[240px]"
            viewBox="0 0 1000 650"
            role="img"
            aria-label={`Peta GIS batas wilayah ${namaDesa ?? "desa"}`}
          >
            <defs>
              <pattern id="terrain" width="100" height="100" patternUnits="userSpaceOnUse">
                <rect width="100" height="100" fill="#dce8d0" />
                <path
                  d="M0 12L30 0 58 18 100 8M-8 62L25 45 51 60 88 43 110 55M8 100L33 78 65 92 100 70"
                  fill="none"
                  stroke="#a8bd93"
                  strokeWidth="3"
                  opacity=".65"
                />
              </pattern>
            </defs>
            {!mapPhoto ? <rect width="1000" height="650" fill="url(#terrain)" /> : null}
            {shapes.map((shape, i) =>
              (projected[i] ?? []).map((ring, j) => (
                <polygon
                  key={`${shape.id}-${j}`}
                  points={ring
                    .map((point) => `${point.x.toFixed(2)},${point.y.toFixed(2)}`)
                    .join(" ")}
                  fill={shape.color}
                  fillOpacity=".78"
                  stroke="#fff"
                  strokeWidth="9"
                  strokeLinejoin="round"
                />
              )),
            )}
            <path
              d="M500 285c-20-27-48-14-48 10 0 29 48 67 48 67s48-38 48-67c0-24-28-37-48-10z"
              fill="#ed174c"
              stroke="#fff"
              strokeWidth="8"
            />
            <circle cx="500" cy="295" r="13" fill="#fff" />
          </svg>
        ) : (
          <div className="relative z-[1] grid min-h-[320px] content-center justify-items-center p-6 text-center">
            <span className="text-[40px] text-(--public-accent)">⌖</span>
            <strong className="mt-2 text-[14px]">Peta wilayah belum tersedia</strong>
            <p className="max-w-[350px] text-[11px] leading-[1.5] text-(--public-text)/70">
              Tambahkan dan publikasikan polygon serta area GIS agar peta batas desa dapat
              ditampilkan.
            </p>
          </div>
        )}
        <div className="absolute top-3 left-3 z-[2] grid h-[38px] w-[38px] place-items-center rounded-full bg-(--public-surface) text-[10px] leading-[1.1] font-black text-(--public-text) shadow-[0_2px_7px_#142c4c40]">
          N<br />↑
        </div>
        <div className="absolute right-[10px] bottom-[10px] z-[2] rounded-lg bg-(--public-surface)/90 px-[9px] py-[6px] text-[9px] font-extrabold text-(--public-text)/80">
          {shapes.length} area GIS terpublikasi
        </div>
      </div>
      <div className="mt-[10px] flex flex-wrap gap-[6px]">
        <a
          className="inline-flex min-h-[34px] items-center justify-center gap-[6px] rounded-[10px] border border-(--public-primary) bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-3 py-[7px] text-[10px] font-extrabold text-white no-underline max-[640px]:min-h-[31px] max-[640px]:px-2 max-[640px]:py-[6px] max-[640px]:text-[12px]"
          href="#peta-wilayah"
        >
          ▧ Peta Wilayah
        </a>
        <a
          className="inline-flex min-h-[34px] items-center justify-center gap-[6px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] px-3 py-[7px] text-[10px] font-extrabold text-(--public-text) no-underline max-[640px]:min-h-[31px] max-[640px]:px-2 max-[640px]:py-[6px] max-[640px]:text-[12px]"
          href="#peta-wilayah"
        >
          ▧ Satelit
        </a>
        <a
          className="inline-flex min-h-[34px] items-center justify-center gap-[6px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] px-3 py-[7px] text-[10px] font-extrabold text-(--public-text) no-underline max-[640px]:min-h-[31px] max-[640px]:px-2 max-[640px]:py-[6px] max-[640px]:text-[12px]"
          href="#batas-administratif"
        >
          ▱ Batas Administratif
        </a>
        <span className="inline-flex min-h-[34px] items-center justify-center gap-[6px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-(--public-surface) px-3 py-[7px] text-[10px] font-extrabold text-(--public-accent) max-[640px]:min-h-[31px] max-[640px]:px-2 max-[640px]:py-[6px] max-[640px]:text-[12px]">
          ⇩ Unduh Peta (PDF)
        </span>
      </div>
      <div className="flex flex-wrap gap-x-[14px] gap-y-2 pt-[9px]">
        {shapes.length ? (
          shapes.map((shape) => (
            <span
              key={shape.id}
              className="flex items-center gap-[6px] text-[10px] font-bold text-(--public-text)/80"
            >
              <i style={{ background: shape.color }} className="h-[11px] w-[11px] rounded-[3px]" />
              <span className="grid gap-[2px]">
                {shape.name}
                {shape.description ? (
                  <small className="max-w-[230px] text-[9px] leading-[1.35] font-medium text-(--public-text)/60">
                    {shape.description}
                  </small>
                ) : null}
              </span>
            </span>
          ))
        ) : (
          <span className="flex items-center gap-[6px] text-[10px] font-bold text-(--public-text)/80">
            Belum ada batas area yang dipublikasikan
          </span>
        )}
      </div>
    </section>
  );
}
