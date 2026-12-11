import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `terang@1.0.0` — kontras tinggi dan ramah lansia.
 *
 * Kanvas putih, teks hitam, garis tebal, aksen biru tua dan kuning. Layout hanya
 * membungkus konten di antara header dan footer bersama; hero, beranda, dan
 * footer native dirender oleh komponen paket masing-masing.
 */
export default function TerangLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="terang"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#ffffff)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
