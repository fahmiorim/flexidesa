import type { ReactNode } from "react";

import type { SurfaceKey, ThemePageProps } from "../../types";

/**
 * Kanvas tiap surface Sawah. Class wajib literal agar Tailwind
 * meng-generate utilitasnya. Kartu, panel, input, dan tombol halaman bersama
 * mengikuti bahasa visual paket dengan fokus hijau padi.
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
const PERMUKAAN_GLOBAL = String.raw`[&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:rounded-[16px] [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:border-[#dfe3cf] [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:bg-(--public-surface,#ffffff) [&_:is([class*='\\_\\_panel'],[class*='\\_\\_card'],[class*='\\_\\_Panel'],[class*='\\_\\_Card'])]:shadow-none [&_:is(input,select,textarea)]:rounded-[10px] [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:border-[#66705a] [&_:is(input,select,textarea)]:bg-(--public-surface,#ffffff) [&_:is(input,select,textarea)]:text-(--public-text,#1f2a17) [&_:is(input,textarea)]:placeholder:text-[#66705a] [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-3 [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-solid [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-[#8a5a00] [&_:is(input,select,textarea,button,a,[role='button'])]:focus-visible:outline-offset-2 [&_:is(button,[role='button'])]:rounded-[10px] [&_table]:text-(--public-text,#1f2a17) [&_:is(th,td)]:border-[#dfe3cf] [&_h1]:text-balance [&_h2]:text-balance [&_:is(h1,h2)]:font-['Manrope',system-ui,sans-serif]`;

function Permukaan({ surface, children }: { surface: SurfaceKey; children: ReactNode }) {
  const { lebar, sempit } = PERMUKAAN[surface];
  return (
    <section
      data-surface={surface}
      data-tema="sawah"
      className={`mx-auto ${lebar} pt-6 pb-14 text-(--public-text,#1f2a17) ${
        sempit ? "max-[700px]:w-[calc(100%-32px)]" : ""
      } [&>section:not(:first-child)]:mt-6 ${PERMUKAAN_GLOBAL}`}
    >
      {children}
    </section>
  );
}

export const halamanSawah: Record<SurfaceKey, (props: ThemePageProps) => ReactNode> = {
  beranda: (props) => <Permukaan surface="beranda">{props.children}</Permukaan>,
  profil: (props) => <Permukaan surface="profil">{props.children}</Permukaan>,
  konten: (props) => <Permukaan surface="konten">{props.children}</Permukaan>,
  data: (props) => <Permukaan surface="data">{props.children}</Permukaan>,
  media: (props) => <Permukaan surface="media">{props.children}</Permukaan>,
  layanan: (props) => <Permukaan surface="layanan">{props.children}</Permukaan>,
};
