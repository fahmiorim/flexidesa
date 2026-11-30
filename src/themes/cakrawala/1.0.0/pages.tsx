import type { SurfaceKey, ThemePageProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Boundary visual tiap surface Cakrawala.
 * Semua data halaman tetap berasal dari route/use case; paket hanya
 * menentukan ritme, lebar kanvas, dan bahasa visual surface.
 */
const SURFACE_CLASS: Record<SurfaceKey, string | undefined> = {
  beranda: styles.surfaceBeranda,
  profil: styles.surfaceProfil,
  konten: styles.surfaceKonten,
  data: styles.surfaceData,
  media: styles.surfaceMedia,
  layanan: styles.surfaceLayanan,
};

function Permukaan({ surface, children }: ThemePageProps & { surface: SurfaceKey }) {
  return (
    <section
      data-surface={surface}
      data-tema="cakrawala"
      className={`${styles.konten} ${SURFACE_CLASS[surface] ?? ""}`}
    >
      {children}
    </section>
  );
}

export function BerandaCakrawala(props: ThemePageProps) {
  return <Permukaan {...props} surface="beranda" />;
}
export function ProfilCakrawala(props: ThemePageProps) {
  return <Permukaan {...props} surface="profil" />;
}
export function KontenCakrawala(props: ThemePageProps) {
  return <Permukaan {...props} surface="konten" />;
}
export function DataCakrawala(props: ThemePageProps) {
  return <Permukaan {...props} surface="data" />;
}
export function MediaCakrawala(props: ThemePageProps) {
  return <Permukaan {...props} surface="media" />;
}
export function LayananCakrawala(props: ThemePageProps) {
  return <Permukaan {...props} surface="layanan" />;
}

export const halamanCakrawala: Record<SurfaceKey, (props: ThemePageProps) => React.ReactNode> = {
  beranda: BerandaCakrawala,
  profil: ProfilCakrawala,
  konten: KontenCakrawala,
  data: DataCakrawala,
  media: MediaCakrawala,
  layanan: LayananCakrawala,
};
