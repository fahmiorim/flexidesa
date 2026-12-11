import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `balai@1.0.0` — gaya formal pemerintahan.
 *
 * Kanvas abu kebiruan dengan navy, emas, dan aksen merah-putih. Layout hanya
 * membungkus konten di antara header dan footer bersama; hero, beranda, dan
 * footer native dirender oleh komponen paket masing-masing.
 */
export default function BalaiLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="balai"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#f3f5f9)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
