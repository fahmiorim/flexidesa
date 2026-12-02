import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Boundary visual tiap surface Songket.
 *
 * Setiap keluarga halaman mendapat kanvas, ritme judul, dan aksen yang
 * berbeda sehingga halaman berita, data, media, dan layanan tetap terasa
 * satu tema tanpa menyalin isi halaman. Data halaman tetap berasal dari
 * route/use case publik; paket hanya mengatur presentasi.
 */
const SURFACE_CLASS: Record<SurfaceKey, string | undefined> = {
  beranda: "pt-0 pb-0 [&_.surfacePita]:hidden",
  profil: "pt-8.5 [&>_*:not(.surfacePita)]:w-[min(1080px,100%)] [&>_*:not(.surfacePita)]:mx-auto",
  konten:
    "bg-[color-mix(in_srgb,var(--sk-pekat)_4%,var(--sk-kanvas))] [&>_*:not(.surfacePita)]:w-[min(1120px,100%)] [&>_*:not(.surfacePita)]:mx-auto [&_article]:bg-(--sk-kartu) [&_article]:border [&_article]:border-(--sk-garis) [&_article]:rounded-(--sk-radius) [&_article]:shadow-(--sk-bayang-kecil) [&_article]:p-5.5",
  data: "bg-[color-mix(in_srgb,var(--sk-pekat)_7%,var(--sk-kanvas))] [&>_*:not(.surfacePita)]:w-[min(1180px,100%)] [&>_*:not(.surfacePita)]:mx-auto [&_article]:bg-(--sk-kartu) [&_article]:border [&_article]:border-(--sk-garis) [&_article]:rounded-(--sk-radius) [&_article]:shadow-(--sk-bayang-kecil) [&_article]:p-5 [&_.card]:bg-(--sk-kartu) [&_.card]:border [&_.card]:border-(--sk-garis) [&_.card]:rounded-(--sk-radius) [&_.card]:shadow-(--sk-bayang-kecil) [&_.card]:p-5 [&_dl]:text-(--sk-tinta) [&_strong]:text-(--sk-tinta)",
  media:
    "bg-(--sk-panel-pekat) text-[#f4f6f4] [&>_*:not(.surfacePita)]:w-[min(1240px,100%)] [&>_*:not(.surfacePita)]:mx-auto [&_h1]:text-[#ffffff] [&_h2]:text-[#ffffff] [&_h3]:text-[#ffffff] [&_p]:text-[rgba(244,246,244,0.78)] [&_small]:text-[rgba(244,246,244,0.78)] [&_a:not([class])]:text-(--sk-emas) [&_img]:rounded-[calc(var(--sk-radius)_-_4px)] [&_.surfacePita]:opacity-90",
  layanan:
    "bg-[color-mix(in_srgb,var(--sk-emas)_5%,var(--sk-kanvas))] [&>_*:not(.surfacePita)]:w-[min(1140px,100%)] [&>_*:not(.surfacePita)]:mx-auto [&_input]:w-full [&_input]:py-3 [&_input]:px-3.5 [&_input]:border [&_input]:border-(--sk-garis) [&_input]:rounded-[12px] [&_input]:bg-(--sk-kartu) [&_input]:text-(--sk-tinta) [&_input]:font-[inherit] [&_input]:text-sm [&_select]:w-full [&_select]:py-3 [&_select]:px-3.5 [&_select]:border [&_select]:border-(--sk-garis) [&_select]:rounded-[12px] [&_select]:bg-(--sk-kartu) [&_select]:text-(--sk-tinta) [&_select]:font-[inherit] [&_select]:text-sm [&_textarea]:w-full [&_textarea]:py-3 [&_textarea]:px-3.5 [&_textarea]:border [&_textarea]:border-(--sk-garis) [&_textarea]:rounded-[12px] [&_textarea]:bg-(--sk-kartu) [&_textarea]:text-(--sk-tinta) [&_textarea]:font-[inherit] [&_textarea]:text-sm [&_input:focus]:border-(--sk-aksen-teks) [&_input:focus]:outline-none [&_input:focus]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--sk-pekat)_16%,transparent)] [&_select:focus]:border-(--sk-aksen-teks) [&_select:focus]:outline-none [&_select:focus]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--sk-pekat)_16%,transparent)] [&_textarea:focus]:border-(--sk-aksen-teks) [&_textarea:focus]:outline-none [&_textarea:focus]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--sk-pekat)_16%,transparent)] [&_button]:py-3 [&_button]:px-5 [&_button]:border-0 [&_button]:rounded-[12px] [&_button]:bg-(--sk-tombol) [&_button]:text-[#ffffff] [&_button]:font-(--sk-kepala) [&_button]:font-bold [&_button]:text-sm [&_button]:cursor-pointer [&_button:hover]:bg-(--sk-panel-pekat) [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-(--sk-emas) [&_button:focus-visible]:outline-offset-[3px] [&_label]:block [&_label]:mb-1.5 [&_label]:text-xs [&_label]:font-bold [&_label]:text-(--sk-tinta)",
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
      className={`${"relative block pt-10.5 px-6 pb-16 [&_h1]:text-[clamp(26px,3.4vw,40px)] [&_h1]:font-extrabold [&_h1]:text-balance [&_h2]:text-[clamp(21px,2.4vw,28px)] [&_h2]:text-balance [&_h3]:text-[clamp(17px,1.8vw,20px)] [&_h3]:font-bold [&_p]:text-(--sk-redup) [&_section]:mb-5 [&_section:last-child]:mb-0 [&_a:not([class])]:text-(--sk-aksen-teks) [&_a:not([class])]:font-semibold [&_a:not([class]):hover]:text-(--sk-aksen-teks) [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_thead_th]:bg-[color-mix(in_srgb,var(--sk-pekat)_8%,transparent)] [&_thead_th]:text-(--sk-aksen-teks) [&_thead_th]:font-(--sk-kepala) [&_thead_th]:text-xs [&_thead_th]:font-bold [&_thead_th]:tracking-[0.06em] [&_thead_th]:text-left [&_thead_th]:uppercase [&_thead_th]:py-3 [&_thead_th]:px-3.5 [&_thead_th]:border-b [&_thead_th]:border-b-(--sk-garis) [&_tbody_td]:py-3 [&_tbody_td]:px-3.5 [&_tbody_td]:border-b [&_tbody_td]:border-b-(--sk-garis) [&_tbody_td]:text-(--sk-tinta) [&_tbody_td]:align-top [&_tbody_tr:hover]:bg-[color-mix(in_srgb,var(--sk-emas)_6%,transparent)] [&_blockquote]:m-0 [&_blockquote]:py-4.5 [&_blockquote]:px-5.5 [&_blockquote]:border-l-3 [&_blockquote]:border-l-(--sk-emas) [&_blockquote]:bg-[color-mix(in_srgb,var(--sk-emas)_8%,transparent)] [&_blockquote]:rounded-tr-(--sk-radius) [&_blockquote]:rounded-br-(--sk-radius) [&_blockquote]:italic [&_blockquote]:text-(--sk-aksen-teks) max-[620px]:pt-6.5 max-[620px]:px-4 max-[620px]:pb-12"} ${SURFACE_CLASS[surface] ?? ""}`}
    >
      <span
        className="block w-[min(1180px,100%)] h-[1px] mt-0 mx-[auto] mb-6 bg-[color-mix(in_srgb,var(--sk-emas)_40%,transparent)] surfacePita"
        aria-hidden="true"
      />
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
