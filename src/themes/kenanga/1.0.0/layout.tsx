import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `kenanga@1.0.0` — anggun dan lembut bergaya editorial.
 *
 * Kanvas krem merah muda, kartu putih membulat, plum sebagai warna utama,
 * persik sebagai aksen, dan judul serif.
 * Layout hanya membungkus konten di antara header dan footer bersama.
 */
export default function KenangaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="kenanga"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#fdf8f6)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
