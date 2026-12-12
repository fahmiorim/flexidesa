import type { CSSProperties } from "react";

import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Kanvas tiap surface: lebar eksplisit per surface agar utilitas
 * Tailwind-nya ikut ter-generate (class harus literal, bukan hasil
 * interpolasi), warna aksen permukaan, dan penyempitan mobile (≤700px) yang
 * semula hanya berlaku untuk beranda/data/media/layanan. Beranda tidak
 * mendefinisikan aksen sendiri (memakai bawaan `#b4532a`).
 *
 * Aturan turunan untuk konten halaman bersama (kartu/panel/input/tabel/
 * button) tinggal di `PERMUKAAN_GLOBAL` di bawah, mengikuti pola Samudra —
 * CSS module lama sudah dihapus.
 */
const PERMUKAAN: Record<SurfaceKey, { lebar: string; aksen?: string; sempit?: boolean }> = {
  beranda: { lebar: "w-[min(1240px,calc(100%-40px))]", sempit: true },
  profil: { lebar: "w-[min(1180px,calc(100%-40px))]", aksen: "#b4532a" },
  konten: { lebar: "w-[min(1180px,calc(100%-40px))]", aksen: "#9a3412" },
  data: { lebar: "w-[min(1180px,calc(100%-40px))]", aksen: "#a16207", sempit: true },
  media: { lebar: "w-[min(1180px,calc(100%-40px))]", aksen: "#c2410c", sempit: true },
  layanan: { lebar: "w-[min(1040px,calc(100%-40px))]", aksen: "#b4532a", sempit: true },
};

/**
 * Aturan turunan untuk konten halaman bersama (semula CSS module lama):
 * kartu/panel/input/tabel/button di dalam surface memakai token dan aksen
 * permukaan `--arunika-surface-accent` (bawaan `#b4532a`, per surface lewat
 * inline `style` di bawah). Underscore di `\_\_panel` wajib di-escape
 * (perangkap Tailwind v4); spasi di dalam arbitrary value ditulis `_`.
 *
 * Konstanta ini WAJIB `String.raw`: string biasa melucuti satu tingkat
 * backslash saat runtime, sehingga nama class di DOM tidak lagi sama dengan
 * yang diharapkan selektor CSS hasil kompilasi dan aturan marker (`__panel`
 * dkk.) diam-diam tidak berlaku. `String.raw` menjaga teks file = runtime.
 */
const PERMUKAAN_GLOBAL = String.raw`[&_[class*='\\_\\_panel']]:border-[color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_18%,transparent)] [&_[class*='\\_\\_panel']]:rounded-(--public-radius,18px) [&_[class*='\\_\\_panel']]:shadow-[0_12px_32px_-24px_color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_48%,transparent)] [&_[class*='\\_\\_card']]:border-[color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_18%,transparent)] [&_[class*='\\_\\_card']]:rounded-(--public-radius,18px) [&_[class*='\\_\\_card']]:shadow-[0_12px_32px_-24px_color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_48%,transparent)] [&_[class*='\\_\\_Panel']]:border-[color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_18%,transparent)] [&_[class*='\\_\\_Panel']]:rounded-(--public-radius,18px) [&_[class*='\\_\\_Panel']]:shadow-[0_12px_32px_-24px_color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_48%,transparent)] [&_[class*='\\_\\_Card']]:border-[color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_18%,transparent)] [&_[class*='\\_\\_Card']]:rounded-(--public-radius,18px) [&_[class*='\\_\\_Card']]:shadow-[0_12px_32px_-24px_color-mix(in_srgb,var(--arunika-surface-accent,#b4532a)_48%,transparent)] [&_input]:text-(--public-text,#0f172a) [&_input]:bg-(--public-surface,#ffffff) [&_input]:border [&_input]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_20%,transparent)] [&_input]:rounded-[calc(var(--public-radius,18px)*0.55)] [&_select]:text-(--public-text,#0f172a) [&_select]:bg-(--public-surface,#ffffff) [&_select]:border [&_select]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_20%,transparent)] [&_select]:rounded-[calc(var(--public-radius,18px)*0.55)] [&_textarea]:text-(--public-text,#0f172a) [&_textarea]:bg-(--public-surface,#ffffff) [&_textarea]:border [&_textarea]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_20%,transparent)] [&_textarea]:rounded-[calc(var(--public-radius,18px)*0.55)] [&_input]:placeholder:text-[color-mix(in_srgb,var(--public-text,#0f172a)_55%,transparent)] [&_textarea]:placeholder:text-[color-mix(in_srgb,var(--public-text,#0f172a)_55%,transparent)] [&_input]:focus-visible:outline-2 [&_input]:focus-visible:outline-solid [&_input]:focus-visible:outline-[var(--public-accent,#b4532a)] [&_input]:focus-visible:outline-offset-2 [&_select]:focus-visible:outline-2 [&_select]:focus-visible:outline-solid [&_select]:focus-visible:outline-[var(--public-accent,#b4532a)] [&_select]:focus-visible:outline-offset-2 [&_textarea]:focus-visible:outline-2 [&_textarea]:focus-visible:outline-solid [&_textarea]:focus-visible:outline-[var(--public-accent,#b4532a)] [&_textarea]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-solid [&_button]:focus-visible:outline-[var(--public-accent,#b4532a)] [&_button]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-solid [&_a]:focus-visible:outline-[var(--public-accent,#b4532a)] [&_a]:focus-visible:outline-offset-2 [&_table]:text-(--public-text,#0f172a) [&_table]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_16%,transparent)] [&_th]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_14%,transparent)] [&_td]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_14%,transparent)] [&_[class*='site']]:bg-(--public-background,#f8fafc)! [&_[class*='site']]:text-(--public-text,#0f172a) [&_:is([class*='card'],[class*='Card'],[class*='panel'],[class*='Panel'],[class*='featuredPanel'],[class*='allNews'],[class*='sideCard'],[class*='statTabs'],[class*='aboutCard'],[class*='historyCard'],[class*='regionCard'],[class*='visionCard'],[class*='potentialCard'],[class*='facilityCard'],[class*='generalData'],[class*='detailCard'],[class*='contactItem'],[class*='doc'])]:bg-(--public-surface,#ffffff) [&_:is([class*='card'],[class*='Card'],[class*='panel'],[class*='Panel'],[class*='featuredPanel'],[class*='allNews'],[class*='sideCard'],[class*='statTabs'],[class*='aboutCard'],[class*='historyCard'],[class*='regionCard'],[class*='visionCard'],[class*='potentialCard'],[class*='facilityCard'],[class*='generalData'],[class*='detailCard'],[class*='contactItem'],[class*='doc'])]:border-[color-mix(in_srgb,var(--public-text,#0f172a)_14%,transparent)] [&_:is([class*='card'],[class*='Card'],[class*='panel'],[class*='Panel'],[class*='featuredPanel'],[class*='allNews'],[class*='sideCard'],[class*='statTabs'],[class*='aboutCard'],[class*='historyCard'],[class*='regionCard'],[class*='visionCard'],[class*='potentialCard'],[class*='facilityCard'],[class*='generalData'],[class*='detailCard'],[class*='contactItem'],[class*='doc'])]:rounded-(--public-radius,18px) [&_:is([class*='card'],[class*='Card'],[class*='panel'],[class*='Panel'],[class*='featuredPanel'],[class*='allNews'],[class*='sideCard'],[class*='statTabs'],[class*='aboutCard'],[class*='historyCard'],[class*='regionCard'],[class*='visionCard'],[class*='potentialCard'],[class*='facilityCard'],[class*='generalData'],[class*='detailCard'],[class*='contactItem'],[class*='doc']):is(h2,h3,p,label,li,dt,dd,th,td)]:text-(--public-text,#0f172a) [&_button]:rounded-[calc(var(--public-radius,18px)*0.55)] [&_[role='button']]:rounded-[calc(var(--public-radius,18px)*0.55)] [&_[role='button']]:focus-visible:outline-2 [&_[role='button']]:focus-visible:outline-solid [&_[role='button']]:focus-visible:outline-[var(--public-accent,#b4532a)] [&_[role='button']]:focus-visible:outline-offset-2`;

/** Paket Arunika: gaya kartu berlapis dengan bidang aksen terakota lembut. */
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
      } [&>section:not(:first-child)]:mt-5 [&_h1]:text-balance [&_h2]:text-balance ${PERMUKAAN_GLOBAL}`}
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
