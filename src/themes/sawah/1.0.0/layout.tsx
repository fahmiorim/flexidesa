import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `sawah@1.0.0` — pedesaan agraris bernuansa sawah berundak.
 *
 * Kanvas krem tanah, hijau padi sebagai warna utama, kuning gabah sebagai
 * aksen, judul sans membulat, dan garis pematang pada hero dan footer. Layout
 * hanya membungkus konten di antara header dan footer bersama.
 */
export default function SawahLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="sawah"
      data-varian={props.tema?.layout ?? "modern"}
      className="grid gap-0 bg-(--public-background,#f8f7ee)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
