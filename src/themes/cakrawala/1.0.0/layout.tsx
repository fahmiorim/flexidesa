import "./cakrawala-publik.css";
import "./vars.css";

import type { ThemeLayoutProps } from "../../types";

/** Cakrawala V2: Village Digital Experience. Seluruh styling tema dimuat dari paket ini. */
export default function CakrawalaLayout(props: ThemeLayoutProps) {
  return (
    <div
      className="block w-full bg-[#f6f4ec] pb-16 font-[Inter,ui-sans-serif,system-ui,-apple-system,'Segoe_UI',sans-serif] text-(--public-text) [&_a]:transition-[color_.18s_ease,background-color_.18s_ease,transform_.18s_ease]"
      data-tema="cakrawala"
      data-tema-paket="cakrawala-v2"
    >
      <div className="mx-auto w-[min(1280px,calc(100%-56px))] max-[900px]:w-[min(100%-32px,680px)] max-[560px]:w-[calc(100%-24px)]">
        {props.children}
      </div>
    </div>
  );
}
