import type { ThemeLayoutProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Songket 1.0.0 — paket tema bernuansa Melayu pesisir.
 *
 * Kanvas terang dengan panel zamrud pekat dan aksen emas. Seluruh styling
 * dimuat dari stylesheet paket ini; root menandai identitas paket agar
 * selector global tetap terbatas pada situs tenant yang memakai tema ini.
 */
export default function SongketLayout(props: ThemeLayoutProps) {
  return (
    <div className={styles.themeRoot} data-tema="songket" data-tema-paket="songket-songket">
      <div className={styles.content}>{props.children}</div>
    </div>
  );
}
