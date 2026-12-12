import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `keraton@1.0.0` — budaya bergaya pendopo keraton.
 *
 * Kanvas gading, coklat sogan sebagai warna utama, emas sebagai aksen, judul
 * serif, dan ornamen simetris pada hero dan footer. Layout hanya membungkus
 * konten di antara header dan footer bersama.
 */
export default function KeratonLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="keraton"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#fbf7ee)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
