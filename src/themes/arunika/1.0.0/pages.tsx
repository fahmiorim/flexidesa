import type { SurfaceKey, ThemePageProps } from "../../types";
import styles from "./theme.module.css";

const SURFACE_CLASS: Record<SurfaceKey, string | undefined> = {
  beranda: styles.surfaceBeranda,
  profil: styles.surfaceProfil,
  konten: styles.surfaceKonten,
  data: styles.surfaceData,
  media: styles.surfaceMedia,
  layanan: styles.surfaceLayanan,
};

/** Paket Arunika: gaya kartu berlapis dengan bidang aksen ungu lembut. */
function Permukaan({ surface, children }: ThemePageProps & { surface: SurfaceKey }) {
  return (
    <section
      data-surface={surface}
      data-tema="arunika"
      className={`${styles.surface} ${SURFACE_CLASS[surface] ?? ""}`}
    >
      {children}
    </section>
  );
}

export function BerandaArunika(props: ThemePageProps) {
  return <Permukaan {...props} surface="beranda" />;
}
export function ProfilArunika(props: ThemePageProps) {
  return <Permukaan {...props} surface="profil" />;
}
export function KontenArunika(props: ThemePageProps) {
  return <Permukaan {...props} surface="konten" />;
}
export function DataArunika(props: ThemePageProps) {
  return <Permukaan {...props} surface="data" />;
}
export function MediaArunika(props: ThemePageProps) {
  return <Permukaan {...props} surface="media" />;
}
export function LayananArunika(props: ThemePageProps) {
  return <Permukaan {...props} surface="layanan" />;
}

export const halamanArunika: Record<SurfaceKey, (props: ThemePageProps) => React.ReactNode> = {
  beranda: BerandaArunika,
  profil: ProfilArunika,
  konten: KontenArunika,
  data: DataArunika,
  media: MediaArunika,
  layanan: LayananArunika,
};
