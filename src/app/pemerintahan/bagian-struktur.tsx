import type { ReactNode } from "react";

import { FotoPerangkat, namaLengkap, type PerangkatPemerintahan } from "./bagian-pemerintahan";

export function StrukturOrganisasi({
  perangkat,
  kepalaDesa,
  desaId,
}: {
  perangkat: PerangkatPemerintahan[];
  kepalaDesa: PerangkatPemerintahan | undefined;
  desaId: number;
}) {
  const anakPerangkat = (atasanId: number) =>
    perangkat
      .filter((item) => item.atasanId === atasanId)
      .sort((a, b) => a.urut - b.urut || a.nama.localeCompare(b.nama, "id"));
  const akarStruktur = perangkat
    .filter(
      (item) =>
        item.id === kepalaDesa?.id ||
        !item.atasanId ||
        !perangkat.some((parent) => parent.id === item.atasanId),
    )
    .sort((a, b) => (a.id === kepalaDesa?.id ? -1 : b.id === kepalaDesa?.id ? 1 : a.urut - b.urut));
  const renderNode = (
    item: PerangkatPemerintahan,
    depth = 0,
    visited = new Set<number>(),
  ): ReactNode => {
    if (visited.has(item.id)) return null;
    const nextVisited = new Set(visited);
    nextVisited.add(item.id);
    const children = anakPerangkat(item.id).filter((child) => !nextVisited.has(child.id));
    return (
      <article
        className={
          depth > 0
            ? "relative flex min-h-0 min-w-0 flex-col items-center justify-start gap-[5px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[8px_5px] text-center shadow-[0_3px_7px_rgb(0_0_0/0.05)]"
            : "relative flex min-h-[106px] flex-col items-center justify-start gap-[5px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[9px_5px] text-center shadow-[0_3px_7px_rgb(0_0_0/0.05)] before:absolute before:-top-[18px] before:left-1/2 before:h-[17px] before:w-px before:bg-[color-mix(in_srgb,var(--public-text)_55%,transparent)] before:content-[''] after:absolute after:-top-[21px] after:left-[calc(50%-3px)] after:h-1.5 after:w-1.5 after:rounded-full after:bg-[color-mix(in_srgb,var(--public-text)_70%,transparent)] after:content-[''] max-[900px]:before:hidden max-[900px]:after:hidden max-[640px]:min-h-[85px]"
        }
        key={item.id}
        data-depth={depth}
      >
        <span className="text-[22px] leading-none text-(--public-primary)">♙</span>
        <strong
          className={
            depth > 0
              ? "text-[9px] font-black leading-[1.25]"
              : "text-[10px] font-black leading-[1.25]"
          }
        >
          {item.jabatan ?? "Perangkat Desa"}
        </strong>
        <span
          className={
            depth > 0
              ? "last:text-[10px] last:leading-[1.25] [overflow-wrap:anywhere]"
              : "last:text-[10px] last:leading-[1.25]"
          }
        >
          {namaLengkap(item)}
        </span>
        {children.length ? (
          <div className="mt-2 grid w-full grid-cols-[repeat(2,minmax(0,1fr))] gap-2 border-t border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] pt-2 max-[640px]:grid-cols-1">
            {children.map((child) => renderNode(child, depth + 1, nextVisited))}
          </div>
        ) : null}
      </article>
    );
  };

  return (
    <section
      className="min-w-0 overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[13px_15px_16px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:p-[11px]"
      id="struktur"
    >
      <div className="mb-[13px] flex items-center justify-between gap-3 max-[640px]:items-start">
        <h2 className="m-0 flex items-center gap-[10px] font-(--public-heading-font) text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[15px]">
          <span className="text-[25px] leading-none text-(--public-primary) max-[640px]:text-[21px]">
            ♧
          </span>{" "}
          Struktur Organisasi Pemerintahan Desa
        </h2>
        <span className="whitespace-nowrap text-[10px] font-[750] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-[640px]:text-[12px]">
          Data aparatur aktif
        </span>
      </div>
      {perangkat.length ? (
        <div className="pmr-bagan relative flex min-h-[275px] flex-col items-center px-1 pt-2 max-[640px]:min-h-0 max-[640px]:pt-[5px]">
          {kepalaDesa ? (
            <div className="flex min-h-[65px] w-[min(270px,100%)] items-center gap-3 rounded-[13px] border border-[color-mix(in_srgb,var(--public-accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--public-accent)_10%,transparent)] p-[7px_12px] shadow-[0_4px_10px_rgb(0_0_0/0.06)] max-[640px]:w-[min(250px,100%)]">
              <FotoPerangkat
                item={kepalaDesa}
                desaId={desaId}
                className="relative grid h-[54px] w-[54px] flex-none place-items-center overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] font-black text-(--public-primary)"
              />
              <div>
                <strong className="block text-[13px] font-black">{namaLengkap(kepalaDesa)}</strong>
                <span className="mt-[3px] block text-[11px]">{kepalaDesa.jabatan}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] p-3 text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
              Kepala Desa belum tercatat sebagai perangkat aktif.
            </div>
          )}
          {akarStruktur.some((item) => item.id !== kepalaDesa?.id) ? (
            <div
              className="h-[23px] w-px bg-[color-mix(in_srgb,var(--public-text)_55%,transparent)]"
              aria-hidden="true"
            />
          ) : null}
          <div className="relative grid w-full grid-cols-[repeat(6,minmax(0,1fr))] gap-[9px] pt-[17px] before:absolute before:top-0 before:right-[8.33%] before:left-[8.33%] before:h-px before:bg-[color-mix(in_srgb,var(--public-text)_55%,transparent)] before:content-[''] max-[900px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[900px]:before:hidden max-[640px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:gap-[7px]">
            {(kepalaDesa ? anakPerangkat(kepalaDesa.id) : akarStruktur).map((item) =>
              renderNode(item),
            )}
          </div>
          {kepalaDesa
            ? akarStruktur
                .filter((item) => item.id !== kepalaDesa.id)
                .map((item) => renderNode(item))
            : null}
        </div>
      ) : (
        <div className="grid min-h-[110px] content-center justify-items-center rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[18px] text-center">
          <strong className="text-[12px]">Struktur organisasi belum tersedia</strong>
          <p className="m-0 mt-[5px] max-w-[500px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            Data perangkat desa yang telah dipublikasikan akan ditampilkan dalam bagan organisasi.
          </p>
        </div>
      )}
    </section>
  );
}
