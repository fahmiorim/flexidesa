import Image from "next/image";
import Link from "next/link";

import type { ThemeWidgetProps, ThemeWidgets } from "../../types";
import styles from "./theme.module.css";

/**
 * Widget paket `songket@1.0.0`.
 *
 * Jam tampil sebagai pil monospace dengan titik emas, statistik sebagai
 * tautan ringkas, dan foto fallback memakai bingkai emas tipis agar tetap
 * konsisten dengan bahasa visual paket.
 */
function JamSongket({ villageName }: ThemeWidgetProps) {
  const sekarang = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return (
    <span className={styles.widget} data-widget="jam">
      <i className={styles.widgetTitik} aria-hidden="true" />
      {sekarang} WIB
      <small>{villageName ?? "Desa"}</small>
    </span>
  );
}

function StatistikSongket(_props: ThemeWidgetProps) {
  return (
    <span className={styles.widget} data-widget="statistik">
      <Link href="/statistik">Statistik desa →</Link>
    </span>
  );
}

function FotoFallbackSongket({ fotoUrl }: ThemeWidgetProps & { fotoUrl: string | null }) {
  if (!fotoUrl) {
    return <span className={styles.fotoFallback} data-widget="foto-fallback" aria-hidden="true" />;
  }
  return (
    <Image
      className={styles.fotoFallback}
      src={fotoUrl}
      alt="Foto tidak tersedia"
      data-widget="foto-fallback"
      width={140}
      height={140}
      unoptimized
    />
  );
}

export const widgetSongket: ThemeWidgets = {
  jam: JamSongket,
  statistik: StatistikSongket,
  fotoFallback: FotoFallbackSongket,
};
