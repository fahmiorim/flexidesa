import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  muatHalamanPublik,
  muatTemaPublik,
} from "@/features/info-desa/publik/application/website-admin";
import { sanitasiHtml } from "@/lib/sanitize";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const desa = await getIdentitasFromRequest();
  const halaman = await muatHalamanPublik(desa.id, slug);
  return {
    title: halaman
      ? `${halaman.judul} | ${desa.namaDesa ?? "Website Desa"}`
      : "Halaman tidak ditemukan",
  };
}

export default async function HalamanStatisPage({ params }: Props) {
  const { slug } = await params;
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const halaman = await muatHalamanPublik(desa.id, slug);
  if (!halaman) notFound();
  const lokasi = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = desa.logo
    ? `/api/publik/media/${desa.logo.split("/").map(encodeURIComponent).join("/")}`
    : null;
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={lokasi}
        logoUrl={logoUrl}
        activePath={`/halaman/${slug}`}
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={lokasi}
        activePath="/halaman"
        surface="konten"
      >
        <div
          data-tata={resepTata(tema?.slug).detail}
          className="dtl dtl-tunggal dtl-halaman mx-auto w-[min(1120px,calc(100%-40px))] py-[30px] pb-[72px] max-[600px]:w-[min(100%-28px,1120px)] max-[600px]:py-5 max-[600px]:pb-[44px]"
        >
          <nav
            className="mb-[22px] flex items-center gap-[10px] text-[13px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="text-(--public-primary) no-underline">
              Beranda
            </Link>
            <span>›</span>
            <span>{halaman.judul}</span>
          </nav>
          <article className="dtl-utama rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[clamp(22px,4vw,48px)] shadow-[0_12px_32px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[600px]:rounded-[13px] max-[600px]:px-[18px] max-[600px]:py-[22px]">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-(--public-accent)">
              Informasi Desa
            </span>
            <h1 className="mt-[10px] mb-[26px] text-[clamp(28px,4vw,42px)] leading-[1.15] text-(--public-text)">
              {halaman.judul}
            </h1>
            <div
              className="text-[16px] leading-[1.85] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] [overflow-wrap:anywhere] max-[600px]:text-[15px] [&_a]:text-(--public-accent) [&_a]:underline [&_blockquote]:my-[1.3em] [&_blockquote]:border-l-[3px] [&_blockquote]:border-l-(--public-primary) [&_blockquote]:bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] [&_blockquote]:px-[18px] [&_blockquote]:py-3 [&_h2]:mt-[1.5em] [&_h2]:mb-[0.55em] [&_h2]:leading-[1.3] [&_h2]:text-(--public-text) [&_h3]:mt-[1.5em] [&_h3]:mb-[0.55em] [&_h3]:leading-[1.3] [&_h3]:text-(--public-text) [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[12px] [&_ol]:pl-[1.5em] [&_p]:mb-[1.1em] [&_ul]:pl-[1.5em]"
              dangerouslySetInnerHTML={{ __html: sanitasiHtml(halaman.isi) }}
            />
          </article>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={lokasi} logoUrl={logoUrl} />
    </main>
  );
}
