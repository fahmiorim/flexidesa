import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `warta@1.0.0` — bergaya koran desa.
 *
 * Kanvas kertas krem, tinta hitam, satu aksen merah, judul serif, garis
 * pemisah tegas, dan sudut tajam. Layout hanya membungkus konten di antara
 * header dan footer bersama; hero, beranda, dan footer native dirender oleh
 * komponen paket masing-masing.
 */
export default function WartaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="warta"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#faf7f0)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
