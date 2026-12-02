import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { resolveTema } from "@/themes/registry";
import { TemaRenderer } from "@/themes/renderer";
import { opsiYa, validasiOpsiTenant, warnaDasarDari, type SurfaceKey } from "@/themes/types";

import { FooterTemaPublik } from "../public-theme-footer";

type GalleryShellProps = {
  villageName: string;
  /** Bila diisi, shell memuat tema aktif desa agar tampilan mengikuti template. */
  villageId?: number;
  /** Surface tema yang dirender; detail galeri memakai surface media. */
  surface?: SurfaceKey;
  /** Lokasi desa (kecamatan, kabupaten, provinsi) untuk layout dan footer tema. */
  location?: string;
  /** Logo desa untuk footer tema; null bila tidak ada. */
  logoUrl?: string | null;
  /** Kontak desa untuk footer tema; null bila tidak ada. */
  alamat?: string | null;
  telepon?: string | null;
  email?: string | null;
  /** Path halaman saat ini, diteruskan ke tema agar penanda aktifnya benar. */
  activePath?: string;
  children?: ReactNode;
};

/*
 * Override header Cakrawala (dulu stylesheet paket, bagian Topbar):
 * bilah kaca putih + tombol masuk emerald. Diekspresikan sebagai varian
 * ancestor `[main[data-tema=cakrawala]_&]` agar tetap terbatas pada header
 * situs tenant Cakrawala — bukan `body:has(...)`.
 */
const CK_HEADER =
  "[main[data-tema=cakrawala]_&]:bg-[color-mix(in_srgb,var(--public-surface)_82%,transparent)] [main[data-tema=cakrawala]_&]:backdrop-blur-[14px] [main[data-tema=cakrawala]_&]:border-b-[color-mix(in_srgb,var(--public-text)_9%,transparent)] [main[data-tema=cakrawala]_&]:shadow-[0_12px_32px_-24px_rgb(16_24_40/0.12)]";
const CK_NAV_TAUTAN =
  "[main[data-tema=cakrawala]_&]:rounded-full [main[data-tema=cakrawala]_&]:hover:bg-[color-mix(in_srgb,var(--public-accent)_8%,transparent)] [main[data-tema=cakrawala]_&]:hover:text-(--public-accent)";
const CK_MASUK =
  "[main[data-tema=cakrawala]_&]:min-w-[104px] [main[data-tema=cakrawala]_&]:justify-center [main[data-tema=cakrawala]_&]:rounded-full [main[data-tema=cakrawala]_&]:bg-[color-mix(in_srgb,var(--public-accent,#0b7a5f)_25%,#063d31)] [main[data-tema=cakrawala]_&]:text-white [main[data-tema=cakrawala]_&]:shadow-[0_12px_32px_-24px_rgb(16_24_40/0.2)] [main[data-tema=cakrawala]_&]:hover:brightness-[1.08]";

/*
 * Navigasi galeri di layar kecil (≤680px) tetap berupa baris yang bisa
 * digeser horizontal di bawah merek — bukan disembunyikan.
 */
const NAV_KECIL =
  "[&_nav]:max-[680px]:order-3 [&_nav]:max-[680px]:w-full [&_nav]:max-[680px]:max-w-full [&_nav]:max-[680px]:gap-4 [&_nav]:max-[680px]:overflow-x-auto [&_nav]:max-[680px]:whitespace-nowrap [&_nav]:max-[680px]:pb-2 [&_nav]:max-[680px]:[scrollbar-width:none] max-[680px]:[&_nav::-webkit-scrollbar]:hidden [&_nav_a]:max-[680px]:inline-flex [&_nav_a]:max-[680px]:min-h-9 [&_nav_a]:max-[680px]:flex-none [&_nav_a]:max-[680px]:items-center";

export async function GalleryShell({
  villageName,
  villageId,
  surface = "media",
  location = "",
  logoUrl = null,
  alamat = null,
  telepon = null,
  email = null,
  activePath = "/galeri",
  children,
}: GalleryShellProps) {
  const tema = typeof villageId === "number" ? await muatTemaPublik(villageId) : null;
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const opsiTema = definisiTema ? validasiOpsiTenant(definisiTema.opsi, tema?.templateOptions) : {};
  const warnaDasar = warnaDasarDari(opsiTema) ?? tema?.primary;
  const tampilkanMasuk = opsiYa(opsiTema, "pintasan_masuk");
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
      data-gelap={tema?.style === "gelap" ? "ya" : undefined}
      data-varian={tema?.layout ?? "klasik"}
    >
      {tema ? (
        <style>{`main[class*="site"]{--public-primary:${warnaDasar};--public-secondary:${tema.secondary};--public-accent:${tema.accent};--public-background:${tema.background};--public-surface:${tema.surface};--public-text:${tema.text};--public-heading-font:${tema.fontHeading === "serif" ? "Georgia,serif" : "inherit"};--public-radius:${tema.radius}}main[class*="site"]{background-color:var(--public-background)!important;color:var(--public-text)!important}main[class*="site"] h1,main[class*="site"] h2,main[class*="site"] h3{font-family:var(--public-heading-font)}main[class*="site"] a:hover{color:var(--public-accent)}main[class*="site"] [class*="card"]{border-radius:var(--public-radius);background-color:var(--public-surface)}${
          tema.style === "gelap"
            ? 'main[class*="site"]{background-color:var(--public-background)!important;color:var(--public-text)!important}main[class*="site"] :is(p,li,dt,dd,th,td,label,small){color:var(--public-text)!important}'
            : ""
        }`}</style>
      ) : null}
      <header
        className={`relative z-10 border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) text-(--public-text) ${CK_HEADER}`}
        data-varian={tema?.layout ?? "klasik"}
      >
        <div
          className={`mx-auto flex min-h-[72px] w-[min(1180px,calc(100%-36px))] items-center justify-between gap-[18px] max-[680px]:min-h-[64px] max-[680px]:w-[calc(100%-22px)] max-[680px]:flex-wrap max-[680px]:py-2.5 [&_nav]:flex [&_nav]:items-center [&_nav]:gap-[18px] [&_nav]:text-[12px] [&_nav]:font-[750] [&_nav]:text-(--public-text) [&_nav_a]:text-inherit [&_nav_a]:no-underline [&_nav_a]:hover:text-(--public-primary) [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-solid [&_a]:focus-visible:outline-[var(--public-accent,var(--public-primary,#0759aa))] [&_a]:focus-visible:outline-offset-[3px] ${NAV_KECIL}`}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 text-(--public-text) no-underline [&_img]:h-[42px] [&_img]:w-[42px] [&_img]:object-contain [&_span]:grid [&_span]:gap-[3px] [&_strong]:text-sm [&_strong]:font-black [&_small]:text-[10px] [&_small]:text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]"
          >
            {tema?.logoTampil !== false ? (
              <Image src="/images/logo.png" alt="" width={42} height={42} />
            ) : null}
            <span>
              <strong>{tema?.judulHero || villageName}</strong>
              <small>Galeri Desa</small>
            </span>
          </Link>
          <nav aria-label="Navigasi utama">
            <Link href="/" className={CK_NAV_TAUTAN}>
              Beranda
            </Link>
            <Link href="/profil" className={CK_NAV_TAUTAN}>
              Profil Desa
            </Link>
            <Link href="/berita" className={CK_NAV_TAUTAN}>
              Berita
            </Link>
            <Link href="/agenda" className={CK_NAV_TAUTAN}>
              Agenda
            </Link>
          </nav>
          {tampilkanMasuk ? (
            <Link
              href="/masuk"
              className={`rounded-(--public-radius) bg-(--public-primary) px-[15px] py-2.5 text-[11px] font-[850] text-white no-underline ${CK_MASUK}`}
            >
              Masuk ↗
            </Link>
          ) : null}
        </div>
      </header>

      {typeof villageId === "number" ? (
        <TemaRenderer
          villageId={villageId}
          villageName={villageName}
          location={location}
          activePath={activePath}
          surface={surface}
        >
          {children}
        </TemaRenderer>
      ) : (
        children
      )}

      {tema && typeof villageId === "number" && definisiTema?.footer ? (
        <FooterTemaPublik
          tema={tema}
          definisi={definisiTema}
          data={{ villageId, villageName, location, logoUrl, alamat, telepon, email }}
        />
      ) : (
        <footer className="mt-8 bg-(--public-secondary) text-white [&_span]:text-[10px] [&_span]:text-[#c3d0df]">
          <div className="mx-auto flex min-h-[82px] w-[min(1180px,calc(100%-36px))] items-center justify-between gap-4 max-[680px]:w-[calc(100%-22px)] max-[680px]:flex-col max-[680px]:items-start max-[680px]:justify-center max-[680px]:py-[18px]">
            <strong>{villageName}</strong>
            <span>
              © {new Date().getFullYear()} · Pemerintah {villageName}
            </span>
          </div>
        </footer>
      )}
    </main>
  );
}
