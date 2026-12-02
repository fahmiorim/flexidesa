import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getNavPublik } from "@/features/info-desa/publik/application/nav-publik";
import { mediaUrl } from "@/lib/media-url";

import { PublicShell } from "../../public-shell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pengaduan Terkirim" };

export default async function PengaduanBerhasilPage({
  searchParams,
}: {
  searchParams: Promise<{ tiket?: string }>;
}) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const tiket = params.tiket?.match(/^PGD-[0-9]{8}-[0-9]{4,}$/)?.[0] ?? null;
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
      activePath="/pengaduan/berhasil"
    >
      <section className="pt-[62px] pb-[90px] max-[700px]:pt-11 max-[700px]:pb-[66px]">
        <div className="mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <div className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-7 shadow-[0_8px_24px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[700px]:p-5">
            <p className="m-0 text-[10px] font-extrabold tracking-[0.15em] text-(--public-accent)">
              PENGADUAN TERCATAT
            </p>
            <h1 className="my-3 font-(--public-heading-font) text-[28px] leading-[1.2] font-extrabold tracking-[-0.04em] text-(--public-text)">
              Terima kasih, laporan Anda sudah diterima.
            </h1>
            <p className="m-0 text-[14px] leading-[1.8] text-(--public-text)">
              Simpan nomor tiket untuk memantau laporan.
            </p>
            {tiket ? (
              <p
                className="m-0 mt-3 text-[10px] font-extrabold tracking-[0.15em] text-(--public-accent)"
                style={{ fontSize: "1.25rem" }}
              >
                {tiket}
              </p>
            ) : (
              <p className="m-0 mt-3 text-[14px] leading-[1.8] text-(--public-text)">
                Nomor tiket tidak tersedia. Silakan hubungi kantor desa.
              </p>
            )}
            <div className="modul-form-actions">
              <Link className="button button-primary" href="/pengaduan/lacak">
                Lacak Pengaduan
              </Link>
              <Link className="button button-secondary" href="/">
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
