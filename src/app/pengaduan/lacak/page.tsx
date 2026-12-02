import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getNavPublik } from "@/features/info-desa/publik/application/nav-publik";
import { mediaUrl } from "@/lib/media-url";

import { PublicShell } from "../../public-shell";
import { FormLacakPengaduan } from "./form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Lacak Pengaduan" };

export default async function LacakPengaduanPage() {
  const desa = await getIdentitasFromRequest();
  return (
    <PublicShell
      villageName={desa.namaDesa ?? "Pemerintah Desa"}
      villageId={desa.id}
      surface="layanan"
      brandLabel="Pengaduan Masyarakat"
      navigation={await getNavPublik(desa.id)}
      location={[desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
        .filter(Boolean)
        .join(", ")}
      logoUrl={mediaUrl(desa.logo, desa.id)}
      alamat={desa.alamatKantor}
      telepon={desa.telepon}
      email={desa.emailDesa}
      activePath="/pengaduan/lacak"
    >
      <section className="relative overflow-hidden border-b border-white/20 bg-[radial-gradient(circle_at_82%_20%,rgb(255_255_255/0.18),transparent_28%),linear-gradient(112deg,var(--public-primary)_0%,color-mix(in_srgb,var(--public-primary)_70%,var(--public-accent))_48%,var(--public-accent)_100%)] pt-[54px] pb-[62px] text-white max-[700px]:pt-10 max-[700px]:pb-[46px]">
        <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <div className="flex gap-[10px] text-[10px] text-white/80">
            <Link href="/" className="font-bold text-white">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/pengaduan" className="font-bold text-white">
              Pengaduan
            </Link>
            <span>/</span>
            <span>Lacak Tiket</span>
          </div>
          <p className="mt-8 text-[10px] font-extrabold tracking-[0.15em] text-white/85">
            PELACAKAN PENGADUAN
          </p>
          <h1 className="my-3 font-(--public-heading-font) text-[clamp(36px,5vw,56px)] leading-[1.1] font-extrabold tracking-[-0.06em] text-white">
            Periksa Status Pengaduan
          </h1>
          <p className="m-0 max-w-[700px] text-[13px] leading-[1.8] text-white/90">
            Masukkan nomor tiket dan identitas pelapor.
          </p>
        </div>
      </section>
      <section className="pt-[62px] pb-[90px] max-[700px]:pt-11 max-[700px]:pb-[66px]">
        <div className="mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <FormLacakPengaduan />
        </div>
      </section>
    </PublicShell>
  );
}
