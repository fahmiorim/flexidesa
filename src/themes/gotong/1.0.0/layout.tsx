import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `gotong@1.0.0` — ceria bergaya neo-brutalis untuk desa yang guyub.
 *
 * Kanvas krem kekuningan, garis hitam tebal dengan bayangan tegas, biru
 * kobalt sebagai warna utama, serta kuning dan merah muda sebagai aksen.
 * Layout hanya membungkus konten di antara header dan footer bersama.
 */
export default function GotongLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="gotong"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#fffbea)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
