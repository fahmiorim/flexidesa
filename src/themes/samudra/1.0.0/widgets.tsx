import Image from "next/image";
import Link from "next/link";

import type { ThemeWidgetProps, ThemeWidgets } from "../../types";

/**
 * Widget paket `samudra@1.0.0`.
 *
 * Berbeda dari Cakrawala, widget di sini hidup di bilah atas yang ringkas:
 * jam tampil sebagai teks sebaris, statistik sebagai tautan pendek, dan foto
 * fallback mengisi bidang gambar tanpa kartu.
 */
function JamSamudra({ villageName }: ThemeWidgetProps) {
  const sekarang = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return (
    <p
      className="m-0 flex items-baseline gap-[0.4rem] rounded-full bg-[color-mix(in_srgb,var(--public-primary,#0e7a6d)_16%,transparent)] px-[0.6rem] py-[0.3rem] text-[0.8rem]"
      data-widget="jam"
    >
      <span className="text-[0.63rem] uppercase tracking-[0.07em] opacity-70">Waktu setempat</span>
      <strong className="text-[0.88rem]">
        {sekarang} <small>WIB</small>
      </strong>
      <span className="opacity-70">{villageName ?? "Desa"}</span>
    </p>
  );
}

function StatistikSamudra(_props: ThemeWidgetProps) {
  return (
    <p className="m-0 text-[0.84rem]" data-widget="statistik">
      <Link href="/statistik" className="font-semibold text-(--public-accent)">
        Statistik desa →
      </Link>
    </p>
  );
}

function FotoFallbackSamudra({ fotoUrl }: ThemeWidgetProps & { fotoUrl: string | null }) {
  if (!fotoUrl) {
    return (
      <div
        className="h-auto w-full rounded-[calc(var(--public-radius,15px)*0.6)] bg-[color-mix(in_srgb,var(--public-text,#e6f4f1)_8%,transparent)] object-cover"
        data-widget="foto-fallback"
        aria-hidden="true"
      />
    );
  }
  return (
    <Image
      className="h-auto w-full rounded-[calc(var(--public-radius,15px)*0.6)] bg-[color-mix(in_srgb,var(--public-text,#e6f4f1)_8%,transparent)] object-cover"
      src={fotoUrl}
      alt="Foto tidak tersedia"
      data-widget="foto-fallback"
      height={160}
      width={280}
      unoptimized
    />
  );
}

export const widgetSamudra: ThemeWidgets = {
  jam: JamSamudra,
  statistik: StatistikSamudra,
  fotoFallback: FotoFallbackSamudra,
};
