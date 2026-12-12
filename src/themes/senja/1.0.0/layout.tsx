import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `senja@1.0.0` — sinematis bernuansa matahari terbenam.
 *
 * Kanvas krem hangat dengan kartu putih membulat besar, jingga sebagai warna
 * utama, merah muda sebagai aksen, dan indigo malam untuk hero dan footer.
 * Layout hanya membungkus konten di antara header dan footer bersama.
 */
export default function SenjaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="senja"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#fffaf5)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
