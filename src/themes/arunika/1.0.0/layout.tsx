import type { ThemeLayoutProps } from "../../types";

import "./theme.module.css";

/**
 * Paket kompatibilitas `arunika@1.0.0`.
 *
 * Mempertahankan tampilan token saat ini (header + footer bersama dari
 * `public-site-layout.tsx` tetap menjadi render utama halaman). Layout ini
 * hanya membungkus konten utama dengan kerangka tema: band identitas desa
 * di atas dan pemisah pada bawah, tanpa mengubah field atau data.
 *
 * Kerangka memakai utilitas Tailwind; aturan turunan untuk konten halaman
 * bersama (kartu/panel/input/tabel) masih tinggal di `theme.module.css`
 * sampai halaman bersama memakai token secara langsung.
 */
export default function ArunikaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="arunika"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#f8fafc)"
    >
      <div className="mx-auto flex max-w-[76rem] flex-wrap items-baseline gap-x-6 gap-y-1 px-4 pt-5 pb-1">
        <p className="m-0 text-[1.05rem] font-bold text-(--public-text,#0f172a)">
          {props.villageName ?? "Sistem Informasi Desa"}
        </p>
        {props.location ? (
          <p className="m-0 text-[0.85rem] text-[color-mix(in_srgb,var(--public-text,#0f172a)_72%,transparent)]">
            {props.location}
          </p>
        ) : null}
      </div>
      <section className="contents">{props.children}</section>
    </div>
  );
}
