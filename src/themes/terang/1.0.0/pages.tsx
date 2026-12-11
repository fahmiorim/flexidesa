import type { ReactNode } from "react";

import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Kanvas tiap surface Terang. Class wajib literal agar Tailwind
 * meng-generate utilitasnya. Kartu, panel, input, dan tombol halaman bersama
 * bergaris hitam tebal, huruf dasar 18px, dan fokus kuning-hitam yang tebal.
 */
const PERMUKAAN: Record<SurfaceKey, { lebar: string; sempit?: boolean }> = {
  beranda: { lebar: "w-[min(1240px,calc(100%-40px))]", sempit: true },
  profil: { lebar: "w-[min(1180px,calc(100%-40px))]" },
  konten: { lebar: "w-[min(1180px,calc(100%-40px))]" },
  data: { lebar: "w-[min(1280px,calc(100%-40px))]", sempit: true },
  media: { lebar: "w-[min(1320px,calc(100%-40px))]", sempit: true },
  layanan: { lebar: "w-[min(1040px,calc(100%-40px))]", sempit: true },
};

/** Wajib `String.raw` agar escape `\\_\\_` sama antara teks file dan runtime. */
const PERMUKAAN_GLOBAL = String.raw`[&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:rounded-[6px] [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:border-[#1f1f1f] [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:bg-(--public-surface,#ffffff) [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:shadow-none [&_:is(input,select,textarea)]:rounded-[6px] [&_:is(input,select,textarea)]:border-2 [&_:is(input,select,textarea)]:border-[#0a0a0a] [&_:is(input,select,textarea)]:bg-(--public-surface,#ffffff) [&_:is(input,select,textarea)]:text-(--public-text,#0a0a0a) [&_:is(input,textarea)]:placeholder:text-[#404040] [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-4 [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-solid [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-[#0a0a0a] [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-offset-2 [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:shadow-[0_0_0_8px_#ffd400] [&_:is(input,textarea,select)]:min-h-12 [&_:is(button,[role='button'])]:rounded-md [&_table]:text-(--public-text,#0a0a0a) [&_:is(th,td)]:border-[#1f1f1f] [&_h1]:text-balance [&_h2]:text-balance [&_:is(h1,h2)]:font-['Atkinson_Hyperlegible',Verdana,Tahoma,Arial,sans-serif]`;

function Permukaan({ surface, children }: { surface: SurfaceKey; children: ReactNode }) {
  const { lebar, sempit } = PERMUKAAN[surface];
  return (
    <section
      data-surface={surface}
      data-tema="terang"
      className={`mx-auto ${lebar} pt-6 pb-14 text-[18px] leading-relaxed text-(--public-text,#0a0a0a) ${
        sempit ? "max-[700px]:w-[calc(100%-32px)]" : ""
      } [&>section:not(:first-child)]:mt-6 ${PERMUKAAN_GLOBAL}`}
    >
      {children}
    </section>
  );
}

export const halamanTerang: Record<SurfaceKey, (props: ThemePageProps) => ReactNode> = {
  beranda: (props) => <Permukaan surface="beranda">{props.children}</Permukaan>,
  profil: (props) => <Permukaan surface="profil">{props.children}</Permukaan>,
  konten: (props) => <Permukaan surface="konten">{props.children}</Permukaan>,
  data: (props) => <Permukaan surface="data">{props.children}</Permukaan>,
  media: (props) => <Permukaan surface="media">{props.children}</Permukaan>,
  layanan: (props) => <Permukaan surface="layanan">{props.children}</Permukaan>,
};
