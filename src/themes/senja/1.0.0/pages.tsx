import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Boundary visual tiap surface Senja.
 *
 * Setiap keluarga halaman mendapat kanvas, ritme judul, dan aksen yang
 * berbeda sehingga halaman berita, data, media, dan layanan tetap terasa
 * satu tema tanpa menyalin isi halaman. Data halaman tetap berasal dari
 * route/use case publik; paket hanya mengatur presentasi.
 */
const SURFACE_CLASS: Record<SurfaceKey, string> = {
  beranda: "bg-(--sj-kanvas)",
  profil: "bg-(--sj-krem)",
  konten: "bg-(--sj-kanvas)",
  data: "bg-(--sj-krem)",
  media: "bg-(--sj-kanvas)",
  layanan: "bg-(--sj-kanvas)",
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
      data-tema="senja"
      aria-label={SURFACE_LABEL[surface]}
      className={`relative pt-8 pb-2 max-[620px]:pt-5 ${SURFACE_CLASS[surface]}`}
    >
      <span
        className="mb-7 block h-[3px] rounded-full bg-[linear-gradient(90deg,var(--sj-amber),var(--sj-senja))]"
        aria-hidden="true"
      />
      {children}
    </section>
  );
}

export function BerandaSenja(props: ThemePageProps) {
  return <Permukaan {...props} surface="beranda" />;
}
export function ProfilSenja(props: ThemePageProps) {
  return <Permukaan {...props} surface="profil" />;
}
export function KontenSenja(props: ThemePageProps) {
  return <Permukaan {...props} surface="konten" />;
}
export function DataSenja(props: ThemePageProps) {
  return <Permukaan {...props} surface="data" />;
}
export function MediaSenja(props: ThemePageProps) {
  return <Permukaan {...props} surface="media" />;
}
export function LayananSenja(props: ThemePageProps) {
  return <Permukaan {...props} surface="layanan" />;
}

export const halamanSenja: Record<SurfaceKey, (props: ThemePageProps) => React.ReactNode> = {
  beranda: BerandaSenja,
  profil: ProfilSenja,
  konten: KontenSenja,
  data: DataSenja,
  media: MediaSenja,
  layanan: LayananSenja,
};
