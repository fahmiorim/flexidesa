import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { getPembangunanPublikBySlug } from "@/features/pembangunan-aset/pembangunan/application/use-cases";
import {
  formatAnggaran,
  statusPembangunanLabel,
} from "@/features/pembangunan-aset/pembangunan/domain/pembangunan";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const data = await getPembangunanPublikBySlug(slug);
    return {
      title: data.proyek.judul ?? "Pembangunan Desa",
      description: "Detail kegiatan pembangunan desa beserta anggaran dan status pelaksanaannya.",
    };
  } catch {
    return { title: "Pembangunan Desa" };
  }
}

export default async function DetailPembangunanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const tema = await muatTemaPublik(desa.id);
  let data;
  try {
    data = await getPembangunanPublikBySlug(slug);
  } catch {
    notFound();
  }
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const p = data.proyek;
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={[desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
          .filter(Boolean)
          .join(", ")}
        logoUrl={logoUrl}
        activePath="/pembangunan"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={[desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
          .filter(Boolean)
          .join(", ")}
        activePath="/pembangunan"
        surface="data"
      >
        <section className="bg-[linear-gradient(120deg,var(--public-primary),var(--public-secondary))] py-[48px] pb-[58px] text-white max-[600px]:py-8 max-[600px]:pb-[50px]">
          <div className="mx-auto w-[min(1160px,calc(100%-40px))] max-[600px]:w-[min(100%-28px,1160px)]">
            <nav className="mb-[30px] flex items-center gap-[10px] text-[12px] text-white/80">
              <Link href="/" className="text-white no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/pembangunan" className="text-white no-underline">
                Pembangunan Desa
              </Link>
              <span>›</span>
              <span>{p.judul}</span>
            </nav>
            <span className="inline-block text-[11px] font-[850] tracking-[0.13em] text-white/80">
              DETAIL PEMBANGUNAN
            </span>
            <h1 className="my-3 max-w-[760px] text-[clamp(30px,4vw,46px)] leading-[1.12] tracking-[-0.04em]">
              {p.judul}
            </h1>
            <p className="m-0 max-w-[720px] text-[15px] leading-[1.7] text-white/85">
              {p.lokasi ?? "Lokasi belum dicantumkan"} · Tahun Anggaran {p.tahunAnggaran}
            </p>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).detail}
          className="dtl dtl-tunggal mx-auto w-[min(1160px,calc(100%-40px))] max-[600px]:w-[min(100%-28px,1160px)]"
        >
          <article className="dtl-utama my-7 overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-6 shadow-[0_5px_18px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-[600px]:p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-block rounded-[30px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[10px] py-[5px] text-[11px] font-extrabold text-(--public-primary)">
                {statusPembangunanLabel(p.status)}
              </span>
              <strong className="text-[23px] text-(--public-primary)">
                {formatAnggaran(p.anggaran)}
              </strong>
            </div>
            <p className="text-[14px] leading-[1.8] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
              {p.deskripsi ?? "Deskripsi kegiatan belum tersedia."}
            </p>
            <div className="mt-3 mb-[7px] flex justify-between gap-3 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              <span>Progres pekerjaan</span>
              <b className="text-(--public-text)">{p.progres}%</b>
            </div>
            <div className="h-[9px] overflow-hidden rounded-[30px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)]">
              <i
                style={{ width: p.progres + "%" }}
                className="block h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--public-primary),var(--public-accent))]"
              />
            </div>
            <dl className="mt-6 grid grid-cols-[repeat(3,1fr)] gap-[14px] border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] pt-5 max-[600px]:grid-cols-2">
              <div className="grid gap-[5px]">
                <dt className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Sumber dana
                </dt>
                <dd className="m-0 text-[13px] font-[750]">{p.sumberDana ?? "—"}</dd>
              </div>
              <div className="grid gap-[5px]">
                <dt className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Pelaksana
                </dt>
                <dd className="m-0 text-[13px] font-[750]">{p.pelaksana ?? "—"}</dd>
              </div>
              <div className="grid gap-[5px]">
                <dt className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Mulai
                </dt>
                <dd className="m-0 text-[13px] font-[750]">{p.mulai ?? "—"}</dd>
              </div>
              <div className="grid gap-[5px]">
                <dt className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Selesai
                </dt>
                <dd className="m-0 text-[13px] font-[750]">{p.selesai ?? "—"}</dd>
              </div>
              <div className="grid gap-[5px]">
                <dt className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Volume
                </dt>
                <dd className="m-0 text-[13px] font-[750]">
                  {p.volume ?? "—"} {p.satuan ?? ""}
                </dd>
              </div>
              <div className="grid gap-[5px]">
                <dt className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Koordinat GPS
                </dt>
                <dd className="m-0 text-[13px] font-[750]">
                  {p.latitude !== null && p.longitude !== null ? (
                    <a
                      href={
                        "https://www.openstreetmap.org/?mlat=" +
                        p.latitude +
                        "&mlon=" +
                        p.longitude +
                        "#map=16/" +
                        p.latitude +
                        "/" +
                        p.longitude
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      Lihat lokasi di peta ↗
                    </a>
                  ) : (
                    "Belum tersedia"
                  )}
                </dd>
              </div>
            </dl>
            {p.hasil ? (
              <section>
                <h2 className="text-[17px]">Hasil dan Manfaat</h2>
                <p>{p.hasil}</p>
              </section>
            ) : null}
          </article>
          <section className="my-7">
            <div className="mt-9 mb-[18px] flex items-end justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
              <div>
                <span className="inline-block text-[11px] font-[850] tracking-[0.13em] text-(--public-accent)">
                  DOKUMENTASI
                </span>
                <h2 className="my-[6px] text-[24px] tracking-[-0.03em]">
                  Foto Pelaksanaan Kegiatan
                </h2>
              </div>
              <span>{data.dokumentasi.length} foto</span>
            </div>
            {data.dokumentasi.length ? (
              <div className="grid grid-cols-[repeat(3,1fr)] gap-[14px] max-[850px]:grid-cols-2 max-[600px]:grid-cols-1">
                {data.dokumentasi.map((x) => {
                  const src = mediaUrl(x.gambar, desa.id);
                  return src ? (
                    <figure
                      key={x.id}
                      className="m-0 overflow-hidden rounded-[13px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface)"
                    >
                      <Image
                        src={src}
                        alt={x.judul ?? p.judul}
                        width={480}
                        height={190}
                        unoptimized
                        className="block h-[190px] w-full object-cover"
                      />
                      <figcaption className="grid gap-[5px] p-3">
                        <strong className="text-[12px]">{x.judul ?? "Dokumentasi kegiatan"}</strong>
                        <span className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                          {x.keterangan ?? ""}
                        </span>
                      </figcaption>
                    </figure>
                  ) : null;
                })}
              </div>
            ) : (
              <p className="rounded-(--public-radius) border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-(--public-surface) p-7 text-center text-[13px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Dokumentasi foto belum tersedia.
              </p>
            )}
          </section>
          <Link
            className="mt-3 mb-[34px] inline-block font-extrabold text-(--public-primary) no-underline"
            href="/pembangunan"
          >
            ← Kembali ke daftar pembangunan
          </Link>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter
        desa={desa}
        location={[desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
          .filter(Boolean)
          .join(", ")}
        logoUrl={logoUrl}
      />
    </main>
  );
}
