import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `praja@1.0.0` — pemerintahan desa yang tegas dan transparan.
 *
 * Kanvas putih kebiruan, biru toska sebagai warna utama, jingga sebagai aksen,
 * judul sans tegas, dan sudut tajam. Layout hanya membungkus konten di antara
 * header dan footer bersama.
 */
export default function PrajaLayout(props: ThemeLayoutProps) {
  return (
    <div
      data-tema="praja"
      data-varian={props.tema?.layout ?? "modern"}
      className="grid gap-0 bg-(--public-background,#f5f8f9)"
    >
      <section className="contents">{props.children}</section>
    </div>
  );
}
