import type { SurfaceKey, ThemePageProps } from "../../types";
import styles from "./theme.module.css";

/**
 * Boundary visual tiap surface Songket.
 *
 * Setiap keluarga halaman mendapat kanvas, ritme judul, dan aksen yang
 * berbeda sehingga halaman berita, data, media, dan layanan tetap terasa
 * satu tema tanpa menyalin isi halaman. Data halaman tetap berasal dari
 * route/use case publik; paket hanya mengatur presentasi.
 */
const SURFACE_CLASS: Record<SurfaceKey, string | undefined> = {
  beranda: styles.surfaceBeranda,
  profil: styles.surfaceProfil,
  konten: styles.surfaceKonten,
  data: styles.surfaceData,
  media: styles.surfaceMedia,
  layanan: styles.surfaceLayanan,
};

const SURFACE_LABEL: Record<SurfaceKey, string> = {
  beranda: "Beranda desa",
  profil: "Profil desa",
  konten: "Kabar dan informasi desa",
  data: "Data dan transparansi desa",
  media: "Galeri desa",
  layanan: "Layanan warga",
};

function Permukaan({ surface, children }: ThemePageProps & { surface: SurfaceKey }) {
  return (
    <section
      data-surface={surface}
      data-tema="songket"
      aria-label={SURFACE_LABEL[surface]}
      className={`${styles.surface} ${SURFACE_CLASS[surface] ?? ""}`}
    >
      <span className={styles.surfacePita} aria-hidden="true" />
      {children}
    </section>
  );
}

export function BerandaSongket(props: ThemePageProps) {
  return <Permukaan {...props} surface="beranda" />;
}
export function ProfilSongket(props: ThemePageProps) {
  return <Permukaan {...props} surface="profil" />;
}
export function KontenSongket(props: ThemePageProps) {
  return <Permukaan {...props} surface="konten" />;
}
export function DataSongket(props: ThemePageProps) {
  return <Permukaan {...props} surface="data" />;
}
export function MediaSongket(props: ThemePageProps) {
  return <Permukaan {...props} surface="media" />;
}
export function LayananSongket(props: ThemePageProps) {
  return <Permukaan {...props} surface="layanan" />;
}

export const halamanSongket: Record<SurfaceKey, (props: ThemePageProps) => React.ReactNode> = {
  beranda: BerandaSongket,
  profil: ProfilSongket,
  konten: KontenSongket,
  data: DataSongket,
  media: MediaSongket,
  layanan: LayananSongket,
};
