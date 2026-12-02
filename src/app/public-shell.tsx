import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { resolveTema } from "@/themes/registry";
import { TemaRenderer } from "@/themes/renderer";
import { opsiYa, validasiOpsiTenant, warnaDasarDari, type SurfaceKey } from "@/themes/types";

import { FooterTemaPublik } from "./public-theme-footer";

type PublicNavigationItem = {
  href: string;
  label: string;
  /** Tautan keluar dirender sebagai `<a>`, bukan navigasi klien Next. */
  eksternal?: boolean;
};

type PublicShellProps = {
  villageName: string;
  brandLabel: string;
  navigation: readonly PublicNavigationItem[];
  showMark?: boolean;
  /** Bila diisi, shell memuat tema aktif desa agar tampilan mengikuti template. */
  villageId?: number;
  /** Surface tema yang dirender; menentukan renderer halaman paket tema. */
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
 * Wadah konten (1120px; 1180px untuk Cakrawala/Samudra mengikuti aturan
 * `[class*="container"]` di stylesheet tema lama).
 */
const WADAH =
  "mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)] [main[data-tema=cakrawala]_&]:w-[min(1180px,calc(100%-40px))] [main[data-tema=samudra]_&]:w-[min(1180px,calc(100%-40px))]";

export async function PublicShell({
  villageName,
  brandLabel,
  navigation,
  showMark = true,
  villageId,
  surface = "layanan",
  location = "",
  logoUrl = null,
  alamat = null,
  telepon = null,
  email = null,
  activePath = "/",
  children,
}: PublicShellProps) {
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
        className={`border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) ${CK_HEADER}`}
        data-varian={tema?.layout ?? "klasik"}
      >
        <div
          className={`${WADAH} flex min-h-[82px] items-center justify-between gap-6 max-[700px]:min-h-[70px] max-[700px]:flex-wrap max-[700px]:py-2.5`}
        >
          <Link
            href="/"
            className="flex items-center gap-[11px] no-underline [&_img]:object-contain [&_span]:grid [&_span]:gap-1 [&_strong]:text-[15px] [&_strong]:font-extrabold [&_small]:text-[10px] [&_small]:text-[color-mix(in_srgb,var(--public-text)_58%,transparent)]"
          >
            {showMark && tema?.logoTampil !== false ? (
              <Image src="/images/logo.png" alt="" width={42} height={42} />
            ) : null}
            <span>
              <strong>{tema?.judulHero || villageName}</strong>
              <small>{brandLabel}</small>
            </span>
          </Link>
          <nav
            className="flex gap-6 text-[12px] font-bold text-(--public-text) [&_a]:hover:text-(--public-primary) max-[700px]:order-3 max-[700px]:flex max-[700px]:w-full max-[700px]:gap-4 max-[700px]:overflow-x-auto max-[700px]:whitespace-nowrap max-[700px]:pb-2.5 max-[700px]:[scrollbar-width:none] max-[700px]:[&::-webkit-scrollbar]:hidden"
            aria-label="Navigasi utama"
          >
            {navigation.map((item) =>
              item.eksternal ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={CK_NAV_TAUTAN}
                >
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={CK_NAV_TAUTAN}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          {tampilkanMasuk ? (
            <Link
              href="/masuk"
              className={`rounded-[9px] bg-(--public-primary) px-[17px] py-[11px] text-[11px] font-extrabold text-white no-underline ${CK_MASUK}`}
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
        <footer className="bg-(--public-secondary) text-white">
          <div
            className={`${WADAH} flex min-h-[90px] items-center justify-between gap-5 max-[700px]:flex-col max-[700px]:items-start max-[700px]:justify-center max-[700px]:gap-[7px] max-[700px]:py-5 [&_strong]:text-sm [&_span]:text-[10px] [&_span]:text-[#9eb2c9]`}
          >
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
