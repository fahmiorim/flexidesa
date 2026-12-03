import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Utilitas Tailwind untuk permukaan Cakrawala.
 *
 * Lebar efektif mengikuti kemenangan spesifisitas CSS lama: aturan
 * `.konten[data-surface]` (lebih spesifik) menimpa lebar `.konten`, dan
 * `.surfaceBeranda` (lebih akhir di berkas) menimpa lebar beranda — jadi
 * beranda 1360px, profil 1240px, konten 1120px, data 1320px, media 1360px,
 * layanan 1080px. Di bawah 700px semuanya mengecil ke `calc(100% - 32px)`
 * karena aturan `[data-surface]` lebih spesifik daripada aturan 620px.
 *
 * String `data`/`media`/`layanan` yang memuat varian marker (`__metric`,
 * `__galleryGrid`, ...) WAJIB `String.raw`: string biasa melucuti satu
 * tingkat backslash saat runtime, sehingga nama class di DOM tidak lagi
 * sama dengan yang diharapkan selektor CSS hasil kompilasi dan aturan
 * marker diam-diam tidak berlaku.
 */
const SURFACE_CLASS: Record<SurfaceKey, string> = {
  beranda: "mx-auto w-[min(1360px,calc(100%-48px))] min-w-0 pb-12 max-[700px]:w-[calc(100%-32px)]",
  profil:
    "mx-auto w-[min(1240px,calc(100%-48px))] min-w-0 pb-12 max-[700px]:w-[calc(100%-32px)] [&>section:first-child]:mb-5",
  konten:
    "mx-auto w-[min(1120px,calc(100%-48px))] min-w-0 pb-12 max-[700px]:w-[calc(100%-32px)] [&>section:first-child]:mb-5 [&>section:not(:first-child)]:rounded-[20px]",
  data: String.raw`mx-auto w-[min(1320px,calc(100%-48px))] min-w-0 pb-12 max-[700px]:w-[calc(100%-32px)] [&>section:first-child]:mb-5 [&>section:not(:first-child)]:rounded-[20px] [&_[class*='\\_\\_metricGrid']]:gap-[1.35rem] [&_[class*='\\_\\_summaryGrid']]:gap-[1.35rem]`,
  media: String.raw`mx-auto w-[min(1360px,calc(100%-48px))] min-w-0 pb-12 max-[700px]:w-[calc(100%-32px)] [&>section:first-child]:mb-5 [&_[class*='\\_\\_galleryGrid']]:gap-4 [&_[class*='\\_\\_photoGrid']]:gap-4`,
  layanan: String.raw`mx-auto w-[min(1080px,calc(100%-48px))] min-w-0 pb-12 max-[700px]:w-[calc(100%-32px)] [&>section:first-child]:mb-5 [&>section:not(:first-child)]:rounded-[20px] [&_[class*='\\_\\_serviceGrid']]:gap-4 [&_[class*='\\_\\_layananGrid']]:gap-4`,
};

/**
 * Kartu/panel halaman bersama di dalam permukaan: bingkai tipis, radius,
 * dan bayangan dari token tema.
 */
const PERMUKAAN_KARTU =
  "[&_[class*='Card']]:border [&_[class*='Card']]:border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] [&_[class*='Card']]:rounded-(--ck-radius) [&_[class*='Card']]:[box-shadow:var(--ck-shadow)] " +
  "[&_[class*='card']]:border [&_[class*='card']]:border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] [&_[class*='card']]:rounded-(--ck-radius) [&_[class*='card']]:[box-shadow:var(--ck-shadow)] " +
  "[&_[class*='Panel']]:border [&_[class*='Panel']]:border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] [&_[class*='Panel']]:rounded-(--ck-radius) [&_[class*='Panel']]:[box-shadow:var(--ck-shadow)] " +
  "[&_[class*='panel']]:border [&_[class*='panel']]:border-[color-mix(in_srgb,var(--ck-ink)_14%,transparent)] [&_[class*='panel']]:rounded-(--ck-radius) [&_[class*='panel']]:[box-shadow:var(--ck-shadow)]";

/**
 * Boundary visual tiap surface Cakrawala.
 * Semua data halaman tetap berasal dari route/use case; paket hanya
 * menentukan ritme, lebar kanvas, dan bahasa visual surface.
 */
function Permukaan({ surface, children }: ThemePageProps & { surface: SurfaceKey }) {
  return (
    <section
      data-surface={surface}
      data-tema="cakrawala"
      className={`${SURFACE_CLASS[surface]} ${PERMUKAAN_KARTU}`}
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
