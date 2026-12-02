import type { ThemeLayoutProps } from "../../types";

import "./vars.css";

/**
 * Songket 1.0.0 — paket tema bernuansa Melayu pesisir.
 *
 * Kanvas terang dengan panel zamrud pekat dan aksen emas. Styling memakai
 * utilitas Tailwind di file .tsx; variabel internal paket didefinisikan di
 * `vars.css`. Root menandai identitas paket agar variabel tema tetap
 * terbatas pada situs tenant yang memakai tema ini.
 */
export default function SongketLayout(props: ThemeLayoutProps) {
  return (
    <div
      className="bg-(--sk-kanvas) text-(--sk-tinta) font-[Inter,ui-sans-serif,system-ui,-apple-system,sans-serif] text-base leading-[1.6] antialiased [&_a]:text-inherit [&_a]:no-underline [&_h1]:font-(--sk-kepala) [&_h1]:tracking-[-0.015em] [&_h1]:leading-[1.2] [&_h1]:m-0 [&_h1]:text-inherit [&_h2]:font-(--sk-kepala) [&_h2]:tracking-[-0.015em] [&_h2]:leading-[1.2] [&_h2]:m-0 [&_h2]:text-inherit [&_h3]:font-(--sk-kepala) [&_h3]:tracking-[-0.015em] [&_h3]:leading-[1.2] [&_h3]:m-0 [&_h3]:text-inherit [&_h4]:font-(--sk-kepala) [&_h4]:tracking-[-0.015em] [&_h4]:leading-[1.2] [&_h4]:m-0 [&_h4]:text-inherit [&_p]:m-0 [&_ul]:m-0 [&_ul]:p-0 [&_ul]:list-none [&_ol]:m-0 [&_ol]:p-0 [&_ol]:list-none [&_img]:max-w-full [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-(--sk-emas) [&_:focus-visible]:outline-offset-[3px] [&_:focus-visible]:rounded-[6px] max-[620px]:text-[15px]"
      data-tema="songket"
      data-tema-paket="songket"
    >
      <div className="block">{props.children}</div>
    </div>
  );
}
