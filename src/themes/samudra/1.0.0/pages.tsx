import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Utilitas Tailwind untuk permukaan Samudra.
 *
 * Lebar efektif mengikuti CSS lama setelah kemenangan spesifisitas:
 * aturan `.permukaan[data-surface]` (spesifisitas lebih tinggi) menimpa
 * lebar `.permukaanX`, jadi lebar yang dipakai adalah 74rem/68rem/78rem/
 * 82rem/66rem — bukan 1120px/1040px/1240px/1320px/1000px. Hanya beranda
 * (1180px) yang mengecil ke `calc(100% - 32px)` di bawah 56rem, karena
 * permukaan lain dikunci aturan `[data-surface]` yang lebih spesifik.
 *
 * String `data`/`media`/`layanan` yang memuat varian marker (`__metric`,
 * `__galleryGrid`, ...) WAJIB `String.raw`: string biasa melucuti satu
 * tingkat backslash saat runtime, sehingga nama class di DOM tidak lagi
 * sama dengan yang diharapkan selektor CSS hasil kompilasi dan aturan
 * marker diam-diam tidak berlaku.
 */
const SURFACE_CLASS: Record<SurfaceKey, string> = {
  beranda: "mx-auto w-[min(1180px,calc(100%-40px))] pt-2 max-[56rem]:w-[calc(100%-32px)]",
  profil:
    "mx-auto w-[min(74rem,calc(100%-40px))] pt-5 pb-12 [&>section]:border-t [&>section]:border-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_26%,transparent)]",
  konten:
    "mx-auto w-[min(68rem,calc(100%-40px))] pt-5 pb-12 [&>section]:border-t [&>section]:border-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_26%,transparent)]",
  data: String.raw`mx-auto w-[min(78rem,calc(100%-40px))] pt-5 pb-14 [&>section]:border-t [&>section]:border-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_26%,transparent)] [&_[class*='\\_\\_metric']]:rounded-[var(--public-radius,12px)] [&_[class*='\\_\\_metric']]:shadow-none [&_[class*='\\_\\_summary']]:rounded-[var(--public-radius,12px)] [&_[class*='\\_\\_summary']]:shadow-none`,
  media: String.raw`mx-auto w-[min(82rem,calc(100%-40px))] pt-5 pb-14 [&>section]:border-t [&>section]:border-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_26%,transparent)] [&_[class*='\\_\\_galleryGrid']]:gap-3 [&_[class*='\\_\\_photoGrid']]:gap-3`,
  layanan:
    "mx-auto w-[min(66rem,calc(100%-40px))] pt-5 pb-12 [&>section]:border-t [&>section]:border-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_26%,transparent)]",
};

/**
 * Aturan global permukaan: kontrol formulir, tabel, dan fokus di dalam
 * permukaan memakai warna token dan permukaan gelap tema.
 */
const PERMUKAAN_GLOBAL =
  "[&_input]:text-(--public-text) [&_select]:text-(--public-text) [&_textarea]:text-(--public-text) [&_input]:bg-[color-mix(in_srgb,var(--public-surface,#0f2b36)_25%,var(--sd-panel))] [&_select]:bg-[color-mix(in_srgb,var(--public-surface,#0f2b36)_25%,var(--sd-panel))] [&_textarea]:bg-[color-mix(in_srgb,var(--public-surface,#0f2b36)_25%,var(--sd-panel))] [&_input]:border [&_input]:border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_24%,transparent)] [&_select]:border [&_select]:border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_24%,transparent)] [&_textarea]:border [&_textarea]:border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_24%,transparent)] [&_input]:rounded-[calc(var(--public-radius,16px)*0.55)] [&_select]:rounded-[calc(var(--public-radius,16px)*0.55)] [&_textarea]:rounded-[calc(var(--public-radius,16px)*0.55)] [&_input]:placeholder:text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_58%,transparent)] [&_textarea]:placeholder:text-[color-mix(in_srgb,var(--public-text,#e6f4f1)_58%,transparent)] [&_input]:focus-visible:outline-2 [&_input]:focus-visible:outline-solid [&_input]:focus-visible:outline-[var(--public-accent,#f59e0b)] [&_input]:focus-visible:outline-offset-2 [&_select]:focus-visible:outline-2 [&_select]:focus-visible:outline-solid [&_select]:focus-visible:outline-[var(--public-accent,#f59e0b)] [&_select]:focus-visible:outline-offset-2 [&_textarea]:focus-visible:outline-2 [&_textarea]:focus-visible:outline-solid [&_textarea]:focus-visible:outline-[var(--public-accent,#f59e0b)] [&_textarea]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-solid [&_button]:focus-visible:outline-[var(--public-accent,#f59e0b)] [&_button]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-solid [&_a]:focus-visible:outline-[var(--public-accent,#f59e0b)] [&_a]:focus-visible:outline-offset-2 [&_table]:text-(--public-text) [&_table]:border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_18%,transparent)] [&_th]:border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] [&_td]:border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)]";

function Permukaan({ surface, children }: ThemePageProps & { surface: SurfaceKey }) {
  return (
    <div
      data-surface={surface}
      data-tema="samudra"
      className={`${SURFACE_CLASS[surface]} ${PERMUKAAN_GLOBAL}`}
    >
      {children}
    </div>
  );
}

export function BerandaSamudra({ slots, children, ...props }: ThemePageProps) {
  if (!slots || Object.keys(slots).length === 0) {
    return (
      <Permukaan {...props} surface="beranda">
        {children}
      </Permukaan>
    );
  }
  return (
    <div
      data-surface="beranda"
      data-tema="samudra"
      className="mx-auto grid w-[min(1180px,calc(100%-40px))] gap-5 pt-2 max-[620px]:w-[calc(100%-28px)]"
    >
      {slots.sambutan ? <div className="min-w-0">{slots.sambutan}</div> : null}
      <div className="grid grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] items-start gap-4 max-[56rem]:grid-cols-1">
        <div className="grid min-w-0 gap-5">
          {slots.berita}
          {slots.profil}
        </div>
        <aside
          className="grid min-w-0 gap-5 border-t border-[color-mix(in_srgb,var(--public-text,#e6f4f1)_16%,transparent)] pt-[0.9rem] [&_nav[aria-label='Akses_cepat']]:mt-0 [&_nav[aria-label='Akses_cepat']]:grid-cols-1 [&_[class*='\\_\\_relatedLinks']>div]:grid-cols-1 max-[56rem]:[&_nav[aria-label='Akses_cepat']]:grid-cols-2"
          aria-label="Akses cepat dan tautan terkait"
        >
          {slots.akses}
          {slots.tautan}
        </aside>
      </div>
      {slots.idm ? <div className="min-w-0">{slots.idm}</div> : null}
    </div>
  );
}

export function ProfilSamudra(props: ThemePageProps) {
  return <Permukaan {...props} surface="profil" />;
}
export function KontenSamudra(props: ThemePageProps) {
  return <Permukaan {...props} surface="konten" />;
}
export function DataSamudra(props: ThemePageProps) {
  return <Permukaan {...props} surface="data" />;
}
export function MediaSamudra(props: ThemePageProps) {
  return <Permukaan {...props} surface="media" />;
}
export function LayananSamudra(props: ThemePageProps) {
  return <Permukaan {...props} surface="layanan" />;
}

export const halamanSamudra: Record<SurfaceKey, (props: ThemePageProps) => React.ReactNode> = {
  beranda: BerandaSamudra,
  profil: ProfilSamudra,
  konten: KontenSamudra,
  data: DataSamudra,
  media: MediaSamudra,
  layanan: LayananSamudra,
};
