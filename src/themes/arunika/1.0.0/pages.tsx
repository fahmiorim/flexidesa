import type { CSSProperties } from "react";

import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Kanvas tiap surface (semula dari `theme.module.css`): lebar eksplisit per
 * surface agar utilitas Tailwind-nya ikut ter-generate (class harus literal,
 * bukan hasil interpolasi), warna aksen permukaan yang dipakai aturan turunan
 * kartu/panel di `theme.module.css`, dan penyempitan mobile (≤700px) yang
 * semula hanya berlaku untuk beranda/data/media/layanan. Beranda tidak
 * mendefinisikan aksen sendiri (memakai bawaan `#7c3aed`).
 */
const PERMUKAAN: Record<SurfaceKey, { lebar: string; aksen?: string; sempit?: boolean }> = {
  beranda: { lebar: "w-[min(1240px,calc(100%-40px))]", sempit: true },
  profil: { lebar: "w-[min(1180px,calc(100%-40px))]", aksen: "#7c3aed" },
  konten: { lebar: "w-[min(1180px,calc(100%-40px))]", aksen: "#6366f1" },
  data: { lebar: "w-[min(1280px,calc(100%-40px))]", aksen: "#0d9488", sempit: true },
  media: { lebar: "w-[min(1320px,calc(100%-40px))]", aksen: "#c026d3", sempit: true },
  layanan: { lebar: "w-[min(1040px,calc(100%-40px))]", aksen: "#7c3aed", sempit: true },
};

/** Paket Arunika: gaya kartu berlapis dengan bidang aksen ungu lembut. */
function Permukaan({ surface, children }: ThemePageProps & { surface: SurfaceKey }) {
  const { lebar, aksen, sempit } = PERMUKAAN[surface];
  const gaya =
    aksen !== undefined ? ({ "--arunika-surface-accent": aksen } as CSSProperties) : undefined;
  return (
    <section
      data-surface={surface}
      data-tema="arunika"
      style={gaya}
      className={`mx-auto ${lebar} pt-6 pb-12 text-(--public-text,#0f172a) ${
        sempit ? "max-[700px]:w-[calc(100%-32px)]" : ""
      } [&>section:not(:first-child)]:mt-5 [&_h1]:text-balance [&_h2]:text-balance`}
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
