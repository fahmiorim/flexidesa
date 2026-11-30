import type { ThemeLayoutProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Senja 1.0.0 — paket tema bernuansa senja oranye hangat.
 *
 * Kanvas krem hangat dengan panel senja bergradasi (sienna pekat ke amber)
 * dan matahari terbenam sebagai aksen. Seluruh styling dimuat dari
 * stylesheet paket ini; root menandai identitas paket agar selector global
 * tetap terbatas pada situs tenant yang memakai tema ini.
 */
export default function SenjaLayout(props: ThemeLayoutProps) {
  return (
    <div className={styles.themeRoot} data-tema="senja" data-tema-paket="senja">
      <div className={styles.content}>{props.children}</div>
    </div>
  );
}
