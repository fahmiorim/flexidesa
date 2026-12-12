import type { ReactNode } from "react";

import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Kanvas tiap surface Cakrawala. Class wajib literal agar Tailwind
 * meng-generate utilitasnya. Kartu, panel, input, dan tombol halaman bersama
 * mengikuti bahasa visual paket dengan fokus biru langit.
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
const PERMUKAAN_GLOBAL = String.raw`[&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:rounded-[20px] [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:border-[#dde5ee] [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:bg-(--public-surface,#ffffff) [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:shadow-none [&_:is(input,select,textarea)]:rounded-[12px] [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:border-[#64748b] [&_:is(input,select,textarea)]:bg-(--public-surface,#ffffff) [&_:is(input,select,textarea)]:text-(--public-text,#0c1930) [&_:is(input,textarea)]:placeholder:text-[#64748b] [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-3 [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-solid [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-[#0369a1] [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-offset-2 [&_:is(button,[role='button'])]:rounded-full [&_table]:text-(--public-text,#0c1930) [&_:is(th,td)]:border-[#dde5ee] [&_h1]:text-balance [&_h2]:text-balance [&_:is(h1,h2)]:font-['Plus_Jakarta_Sans','Segoe_UI',Arial,sans-serif]`;

function Permukaan({ surface, children }: { surface: SurfaceKey; children: ReactNode }) {
  const { lebar, sempit } = PERMUKAAN[surface];
  return (
    <section
      data-surface={surface}
      data-tema="cakrawala"
      className={`mx-auto ${lebar} pt-6 pb-14 text-(--public-text,#0c1930) ${
        sempit ? "max-[700px]:w-[calc(100%-32px)]" : ""
      } [&>section:not(:first-child)]:mt-6 ${PERMUKAAN_GLOBAL}`}
    >
      {children}
    </section>
  );
}

export const halamanCakrawala: Record<SurfaceKey, (props: ThemePageProps) => ReactNode> = {
  beranda: (props) => <Permukaan surface="beranda">{props.children}</Permukaan>,
  profil: (props) => <Permukaan surface="profil">{props.children}</Permukaan>,
  konten: (props) => <Permukaan surface="konten">{props.children}</Permukaan>,
  data: (props) => <Permukaan surface="data">{props.children}</Permukaan>,
  media: (props) => <Permukaan surface="media">{props.children}</Permukaan>,
  layanan: (props) => <Permukaan surface="layanan">{props.children}</Permukaan>,
};
