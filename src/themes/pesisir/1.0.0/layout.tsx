import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `pesisir@1.0.0` — bahari untuk desa pantai dan nelayan.
 *
 * Kanvas pasir hangat dengan kartu putih membulat, biru laut sebagai warna
 * utama, dan koral sebagai aksen. Layout hanya membungkus konten di antara
 * header dan footer bersama; hero, beranda, dan footer native dirender oleh
 * komponen paket masing-masing.
 */
export default function PesisirLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="pesisir"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#fbf8f1)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
