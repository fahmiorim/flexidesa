import type { TataPemerintahan } from "@/themes/tata-halaman";

import { BpdSection, LembagaDesaSection, PerangkatDesaSection } from "./bagian-lembaga";
import type { LembagaPemerintahan, PerangkatPemerintahan } from "./bagian-pemerintahan";
import { StrukturOrganisasi } from "./bagian-struktur";
import { TugasFungsiSection } from "./bagian-tugas";

/**
 * Isi halaman Pemerintahan di bawah kepala halaman. Markupnya satu untuk
 * semua tema; susunan bagian dan bentuk kartu diatur `data-tata` sesuai
 * resep tema (lihat `src/themes/tata-halaman.ts` dan blok `.pmr` di CSS).
 */
export function IsiPemerintahan({
  tata,
  perangkat,
  kepalaDesa,
  lembaga,
  desaId,
}: {
  tata: TataPemerintahan;
  perangkat: PerangkatPemerintahan[];
  kepalaDesa: PerangkatPemerintahan | undefined;
  lembaga: LembagaPemerintahan[];
  desaId: number;
}) {
  return (
    <div
      className="pmr relative z-[2] mx-auto w-[min(1180px,calc(100%-48px))] pt-[14px] max-[640px]:w-[calc(100%-24px)]"
      data-tata={tata}
    >
      <aside className="pmr-nav min-h-[350px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px_13px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:min-h-0 max-[640px]:p-[10px]">
        <h2 className="mb-[14px] flex items-center gap-[10px] font-(--public-heading-font) text-[16px] font-black max-[640px]:mb-[7px] max-[640px]:text-[14px]">
          <span className="text-[24px] text-(--public-primary)">♙</span> Pemerintahan Desa
        </h2>
        <a
          className="pmr-tautan my-[3px] flex items-center gap-[10px] rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-primary) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
          href="#struktur"
        >
          <span className="w-5 text-center text-[17px] text-(--public-primary)">♧</span>
          Struktur Organisasi
        </a>
        <a
          className="pmr-tautan my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
          href="#perangkat"
        >
          <span className="w-5 text-center text-[17px] text-(--public-text)">♙</span>Perangkat Desa
        </a>
        <a
          className="pmr-tautan my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
          href="#bpd"
        >
          <span className="w-5 text-center text-[17px] text-(--public-text)">▣</span>BPD
        </a>
        <a
          className="pmr-tautan my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
          href="#lembaga"
        >
          <span className="w-5 text-center text-[17px] text-(--public-text)">♧</span>Lembaga Desa
        </a>
        <a
          className="pmr-tautan my-[3px] flex items-center gap-[10px] rounded-[9px] px-[10px] py-[9px] text-[12px] font-[750] text-(--public-text) max-[640px]:m-[2px] max-[640px]:inline-flex max-[640px]:p-[7px]"
          href="#tugas"
        >
          <span className="w-5 text-center text-[17px] text-(--public-text)">ⓘ</span>Tugas &amp;
          Fungsi
        </a>
      </aside>

      <StrukturOrganisasi perangkat={perangkat} kepalaDesa={kepalaDesa} desaId={desaId} />

      <PerangkatDesaSection perangkat={perangkat} desaId={desaId} />
      <BpdSection lembaga={lembaga} desaId={desaId} />
      <LembagaDesaSection lembaga={lembaga} desaId={desaId} />
      <TugasFungsiSection />
    </div>
  );
}
