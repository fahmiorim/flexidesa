import Image from "next/image";
import Link from "next/link";

import type { ThemeWidgetProps, ThemeWidgets } from "../../types";

/**
 * Widget paket `songket@1.0.0`.
 *
 * Jam tampil sebagai pil monospace dengan titik emas, statistik sebagai
 * tautan ringkas, dan foto fallback memakai bingkai emas tipis agar tetap
 * konsisten dengan bahasa visual paket.
 */
function JamSongket({ villageName }: ThemeWidgetProps) {
  const sekarang = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return (
    <span
      className="inline-flex items-center gap-2 text-inherit font-(--sk-mono) text-xs font-semibold [&_small]:opacity-70 [&_small]:text-[11px]"
      data-widget="jam"
    >
      <i className="w-1.5 h-1.5 rounded-full bg-(--sk-emas)" aria-hidden="true" />
      {sekarang} WIB
      <small>{villageName ?? "Desa"}</small>
    </span>
  );
}

function StatistikSongket(_props: ThemeWidgetProps) {
  return (
    <span
      className="inline-flex items-center gap-2 text-inherit font-(--sk-mono) text-xs font-semibold [&_small]:opacity-70 [&_small]:text-[11px]"
      data-widget="statistik"
    >
      <Link href="/statistik">Statistik desa →</Link>
    </span>
  );
}

function FotoFallbackSongket({ fotoUrl }: ThemeWidgetProps & { fotoUrl: string | null }) {
  if (!fotoUrl) {
    return (
      <span
        className="block border border-[color-mix(in_srgb,var(--sk-emas)_45%,transparent)] rounded-[14px] bg-[color-mix(in_srgb,var(--sk-pekat)_12%,transparent)]"
        data-widget="foto-fallback"
        aria-hidden="true"
      />
    );
  }
  return (
    <Image
      className="block border border-[color-mix(in_srgb,var(--sk-emas)_45%,transparent)] rounded-[14px] bg-[color-mix(in_srgb,var(--sk-pekat)_12%,transparent)]"
      src={fotoUrl}
      alt="Foto tidak tersedia"
      data-widget="foto-fallback"
      width={140}
      height={140}
      unoptimized
    />
  );
}

export const widgetSongket: ThemeWidgets = {
  jam: JamSongket,
  statistik: StatistikSongket,
  fotoFallback: FotoFallbackSongket,
};
