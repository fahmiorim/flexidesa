import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `lumbung@1.0.0` — gaya hangat & lokal.
 *
 * Kanvas krem dengan hijau hutan, kunyit, dan tanah liat. Layout hanya
 * membungkus konten di antara header dan footer bersama; hero, beranda, dan
 * footer native dirender oleh komponen paket masing-masing.
 */
export default function LumbungLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="lumbung"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#faf6ee)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
