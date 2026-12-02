import type { ThemeLayoutProps } from "../../types";

import "./vars.css";

/**
 * Senja 1.0.0 — paket tema bernuansa senja oranye hangat.
 *
 * Kanvas krem hangat dengan panel senja bergradasi (sienna pekat ke amber)
 * dan matahari terbenam sebagai aksen. Seluruh styling memakai utilitas
 * Tailwind; variabel internal paket didefinisikan di `vars.css`. Root
 * menandai identitas paket agar selector global tetap terbatas pada situs
 * tenant yang memakai tema ini.
 */
export default function SenjaLayout(props: ThemeLayoutProps) {
  return (
    <div
      className="min-h-full bg-(--sj-kanvas) font-sans text-(--sj-teks)"
      data-tema="senja"
      data-tema-paket="senja"
    >
      <div className="mx-auto max-w-[1180px] px-6 pb-[72px] max-[900px]:px-[18px] max-[900px]:pb-14 max-[620px]:px-[14px] max-[620px]:pb-12">
        {props.children}
      </div>
    </div>
  );
}
