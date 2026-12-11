import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `bening@1.0.0` — minimalis dan ringan.
 *
 * Kanvas putih, garis tipis, satu aksen teal, sedikit foto. Layout hanya
 * membungkus konten di antara header dan footer bersama; hero, beranda, dan
 * footer native dirender oleh komponen paket masing-masing.
 */
export default function BeningLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="bening"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#ffffff)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
