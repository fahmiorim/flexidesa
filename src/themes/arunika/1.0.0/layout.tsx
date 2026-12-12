import type { ThemeLayoutProps } from "../../types";

/**
 * Paket kompatibilitas `arunika@1.0.0`.
 *
 * Mempertahankan tampilan token saat ini (header + footer bersama dari
 * `public-site-layout.tsx` tetap menjadi render utama halaman). Layout ini
 * hanya membungkus konten utama dengan kerangka tema berlatar token; nama
 * desa sudah tampil di header situs sehingga tidak diulang di sini.
 *
 * Kerangka memakai utilitas Tailwind; aturan turunan untuk konten halaman
 * bersama (kartu/panel/input/tabel) kini juga utilitas Tailwind di `pages.tsx`
 * (`PERMUKAAN_GLOBAL`), dan `theme.module.css` sudah dihapus.
 */
export default function ArunikaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="arunika"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#f8fafc)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
