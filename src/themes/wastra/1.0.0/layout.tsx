import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `wastra@1.0.0` — budaya bernuansa kain nusantara.
 *
 * Kanvas krem, marun sebagai warna utama, emas sebagai aksen, judul serif,
 * dan pola kawung halus pada hero, kepala halaman, dan footer. Layout hanya
 * membungkus konten di antara header dan footer bersama.
 */
export default function WastraLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="wastra"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#fdf8f0)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
