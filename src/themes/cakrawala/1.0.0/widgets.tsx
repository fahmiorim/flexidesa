import Image from "next/image";
import Link from "next/link";

import type { ThemeWidgetProps, ThemeWidgets } from "../../types";

/**
 * Widget paket `cakrawala@1.0.0`.
 *
 * Cakrawala menampilkan jam dan statistik sebagai kartu di bilah samping, dan
 * memakai gambar fallback tenant ketika foto asli tidak tersedia.
 */
function JamCakrawala({ villageName }: ThemeWidgetProps) {
  const sekarang = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return (
    <div
      className="flex flex-wrap items-baseline gap-2 rounded-full bg-[rgb(255_255_255/0.07)] px-[1.1rem] py-[0.7rem] text-[0.82rem]"
      data-widget="jam"
    >
      <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-[rgb(232_237_244/0.55)]">
        Waktu setempat
      </span>
      <strong className="text-[1rem]">
        {sekarang} <small className="text-[0.7rem] font-bold">WIB</small>
      </strong>
      <small className="text-[rgb(232_237_244/0.55)]">{villageName ?? "Desa"}</small>
    </div>
  );
}

function StatistikCakrawala(_props: ThemeWidgetProps) {
  return (
    <div
      className="flex flex-wrap items-baseline gap-2 rounded-full bg-[rgb(255_255_255/0.07)] px-[1.1rem] py-[0.7rem] text-[0.82rem]"
      data-widget="statistik"
    >
      <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-[rgb(232_237_244/0.55)]">
        Data desa
      </span>
      <strong className="text-[1rem]">
        <Link href="/statistik" className="font-extrabold text-[#efc65f]">
          Statistik Desa →
        </Link>
      </strong>
      <small className="text-[rgb(232_237_244/0.55)]">
        Jumlah penduduk, pekerjaan, dan pendidikan.
      </small>
    </div>
  );
}

function FotoFallbackCakrawala({ fotoUrl }: ThemeWidgetProps & { fotoUrl: string | null }) {
  if (!fotoUrl) {
    return (
      <div
        className="aspect-[3/2] h-auto w-full rounded-2xl bg-[color-mix(in_srgb,var(--ck-ink)_6%,var(--ck-surface))] object-cover"
        data-widget="foto-fallback"
        aria-hidden="true"
      />
    );
  }
  return (
    <Image
      className="aspect-[3/2] h-auto w-full rounded-2xl bg-[color-mix(in_srgb,var(--ck-ink)_6%,var(--ck-surface))] object-cover"
      src={fotoUrl}
      alt="Foto tidak tersedia"
      data-widget="foto-fallback"
      height={120}
      width={120}
      unoptimized
    />
  );
}

export const widgetCakrawala: ThemeWidgets = {
  jam: JamCakrawala,
  statistik: StatistikCakrawala,
  fotoFallback: FotoFallbackCakrawala,
};
