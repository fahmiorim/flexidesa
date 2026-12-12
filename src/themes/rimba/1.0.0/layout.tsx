import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `rimba@1.0.0` — gelap dan imersif bernuansa hutan tropis.
 *
 * Kanvas hijau pucat, kartu putih membulat besar, hijau hutan sebagai warna
 * utama, dan hijau limau sebagai aksen.
 * Layout hanya membungkus konten di antara header dan footer bersama.
 */
export default function RimbaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="rimba"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#f6f8f1)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
