import Image from "next/image";
import Link from "next/link";

import type { ThemeWidgetProps, ThemeWidgets } from "../../types";

/**
 * Widget paket `senja@1.0.0`.
 *
 * Jam tampil sebagai pil monospace dengan titik amber, statistik sebagai
 * tautan ringkas, dan foto fallback memakai bingkai amber tipis agar tetap
 * konsisten dengan bahasa visual paket.
 */
function JamSenja({ villageName }: ThemeWidgetProps) {
  const sekarang = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-(--sj-garis) bg-(--sj-permukaan) px-[14px] py-2 font-mono text-[13px] font-semibold text-(--sj-teks)"
      data-widget="jam"
    >
      <i className="size-2 rounded-full bg-(--sj-amber)" aria-hidden="true" />
      {sekarang} WIB
      <small className="font-normal text-(--sj-redup)">{villageName ?? "Desa"}</small>
    </span>
  );
}

function StatistikSenja(_props: ThemeWidgetProps) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-(--sj-garis) bg-(--sj-permukaan) px-[14px] py-2 font-mono text-[13px] font-semibold text-(--sj-teks)"
      data-widget="statistik"
    >
      <Link href="/statistik" className="text-(--sj-oranye) no-underline hover:underline">
        Statistik desa →
      </Link>
    </span>
  );
}

function FotoFallbackSenja({ fotoUrl }: ThemeWidgetProps & { fotoUrl: string | null }) {
  if (!fotoUrl) {
    return (
      <span
        className="block size-[140px] rounded-(--sj-radius) border border-(--sj-amber) bg-[linear-gradient(135deg,#fde68a,#fdba74)] object-cover"
        data-widget="foto-fallback"
        aria-hidden="true"
      />
    );
  }
  return (
    <Image
      className="block size-[140px] rounded-(--sj-radius) border border-(--sj-amber) bg-[linear-gradient(135deg,#fde68a,#fdba74)] object-cover"
      src={fotoUrl}
      alt="Foto tidak tersedia"
      data-widget="foto-fallback"
      width={140}
      height={140}
      unoptimized
    />
  );
}

export const widgetSenja: ThemeWidgets = {
  jam: JamSenja,
  statistik: StatistikSenja,
  fotoFallback: FotoFallbackSenja,
};
