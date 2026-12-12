import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `cakrawala@1.0.0` — biru langit modern bergaya dasbor layanan.
 *
 * Kanvas abu kebiruan, kartu putih membulat, biru langit sebagai warna utama,
 * dan hijau mint sebagai aksen.
 * Layout hanya membungkus konten di antara header dan footer bersama.
 */
export default function CakrawalaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="cakrawala"
      data-varian={props.tema?.layout ?? "klasik"}
      className="grid gap-0 bg-(--public-background,#f3f6fa)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
