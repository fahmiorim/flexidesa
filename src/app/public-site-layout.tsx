import Image from "next/image";
import Link from "next/link";

import {
  muatMenuPublik,
  muatTemaPublik,
} from "@/features/info-desa/publik/application/website-admin";
import { resolveTema } from "@/themes/registry";
import { opsiYa, validasiOpsiTenant, warnaDasarDari, type ThemeWidgets } from "@/themes/types";

import { FooterTemaPublik } from "./public-theme-footer";

export type PublicVillageIdentity = {
  id: number;
  namaDesa: string | null;
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
  logo: string | null;
  alamatKantor: string | null;
  telepon: string | null;
  emailDesa: string | null;
};

type Props = {
  desa: PublicVillageIdentity;
  location: string;
  logoUrl: string | null;
  activePath?: string;
};

type NavigationLink = { href: string; label: string };
type NavigationGroup = { label: string; children: NavigationLink[] };

const navigation: readonly (NavigationLink | NavigationGroup)[] = [
  { href: "/", label: "Beranda" },
  {
    label: "Profil Desa",
    children: [
      { href: "/profil", label: "Profil Desa" },
      { href: "/sejarah", label: "Sejarah Desa" },
      { href: "/visi-misi", label: "Visi & Misi" },
      { href: "/wilayah", label: "Wilayah Desa" },
      { href: "/potensi", label: "Potensi Desa" },
    ],
  },
  {
    label: "Pemerintahan",
    children: [{ href: "/pemerintahan", label: "Perangkat Desa" }],
  },
  {
    label: "Layanan",
    children: [
      { href: "/layanan", label: "Layanan Publik" },
      { href: "/layanan/surat", label: "Layanan Surat" },
      { href: "/kontak", label: "Kontak & Pengaduan" },
    ],
  },
  {
    label: "Informasi",
    children: [
      { href: "/informasi", label: "Informasi Desa" },
      { href: "/berita", label: "Berita" },
      { href: "/pengumuman", label: "Pengumuman" },
      { href: "/agenda", label: "Agenda Kegiatan" },
      { href: "/statistik", label: "Statistik Desa" },
      { href: "/pembangunan", label: "Pembangunan Desa" },
      { href: "/transparansi/apbdes", label: "APBDes & Transparansi Anggaran" },
      { href: "/transparansi/laporan-keuangan", label: "Laporan Keuangan Desa" },
      { href: "/desa/status-des", label: "Status Desa (IDM)" },
    ],
  },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

/*
 * Kelas utilitas bersama header/footer. Semua string di bawah adalah literal
 * penuh agar Tailwind mendeteksinya; jangan membangunnya dari interpolasi.
 *
 * Cincin fokus mengikuti warna aksen tenant (jatuh ke primary, lalu biru
 * bawaan) — padanan aturan `:focus-visible` di modul lama.
 */
const FOKUS =
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--public-accent,var(--public-primary,#075cf0))] focus-visible:outline-offset-[3px]";

/*
 * Override header Cakrawala (dulu stylesheet paket, bagian Topbar):
 * bilah kaca putih, bukan bilah gelap varian modern. Diekspresikan sebagai
 * varian ancestor `[main[data-tema=cakrawala]_&]` agar tetap terbatas pada
 * header situs tenant Cakrawala — bukan `body:has(...)`.
 */
const CK_HEADER =
  "[main[data-tema=cakrawala]_&]:border-b [main[data-tema=cakrawala]_&]:bg-[color-mix(in_srgb,var(--public-surface)_82%,transparent)] [main[data-tema=cakrawala]_&]:backdrop-blur-[14px] [main[data-tema=cakrawala]_&]:border-b-[color-mix(in_srgb,var(--public-text)_9%,transparent)] [main[data-tema=cakrawala]_&]:shadow-[0_12px_32px_-24px_rgb(16_24_40/0.12)]";
const CK_NAV_TAUTAN =
  "[main[data-tema=cakrawala]_&]:rounded-full [main[data-tema=cakrawala]_&]:hover:bg-[color-mix(in_srgb,var(--public-accent)_8%,transparent)] [main[data-tema=cakrawala]_&]:hover:text-(--public-accent)";
const CK_NAV_AKTIF =
  "[main[data-tema=cakrawala]_&]:bg-transparent [main[data-tema=cakrawala]_&]:font-extrabold [main[data-tema=cakrawala]_&]:text-(--public-accent) [main[data-tema=cakrawala]_&]:after:block [main[data-tema=cakrawala]_&]:after:bg-[color-mix(in_srgb,var(--public-accent,#0b7a5f)_25%,#063d31)]";
const CK_MASUK =
  "[main[data-tema=cakrawala]_&]:min-w-[104px] [main[data-tema=cakrawala]_&]:justify-center [main[data-tema=cakrawala]_&]:rounded-full [main[data-tema=cakrawala]_&]:bg-[color-mix(in_srgb,var(--public-accent,#0b7a5f)_25%,#063d31)] [main[data-tema=cakrawala]_&]:text-white [main[data-tema=cakrawala]_&]:shadow-[0_12px_32px_-24px_rgb(16_24_40/0.2)] [main[data-tema=cakrawala]_&]:hover:brightness-[1.08]";
const CK_MENU_PANEL =
  "[main[data-tema=cakrawala]_&]:rounded-[18px] [main[data-tema=cakrawala]_&]:border-[color-mix(in_srgb,var(--public-text)_9%,transparent)] [main[data-tema=cakrawala]_&]:bg-(--public-surface) [main[data-tema=cakrawala]_&]:shadow-[0_12px_32px_-24px_rgb(16_24_40/0.18)]";
const CK_LOGO =
  "[main[data-tema=cakrawala]_&]:rounded-[12px] [main[data-tema=cakrawala]_&]:bg-[color-mix(in_srgb,var(--public-accent,#0b7a5f)_25%,#063d31)] [main[data-tema=cakrawala]_&]:text-white";

/*
 * Tautan navigasi desktop + ringkasan dropdown. Cabang varian dibuat
 * eksklusif (satu string penuh per kombinasi) agar utilitas yang
 * berkonflik — mis. tinggi, radius, warna hover — tidak pernah muncul
 * bersamaan dalam satu className.
 *
 * Menu aktif tidak memakai latar putih pekat: pada bilah gelap ia memakai
 * tint aksen temaram + teks putih, pada bilah terang ia memakai teks
 * primer + garis bawah. Teks aktif tidak pernah mengandalkan warna
 * primer di atas permukaan gelap.
 */
function kelasTautanNav(varian: string, aktif: boolean, gelap: boolean): string {
  const bentuk = varian === "modern" ? "h-9 rounded-full px-[13px]" : "h-full rounded-lg px-2";
  const garis =
    "after:absolute after:left-2 after:right-2 after:h-[2px] after:rounded-[2px] after:content-[''] " +
    (varian === "ringkas" ? "after:bottom-[7px]" : "after:bottom-[14px]");
  const arah = aktif
    ? varian === "modern"
      ? "bg-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] font-extrabold text-white hover:bg-[color-mix(in_srgb,var(--public-accent)_26%,transparent)] hover:text-white after:hidden"
      : gelap
        ? `font-extrabold text-white ${garis} after:bg-(--public-accent)`
        : `text-(--public-primary) ${garis} after:bg-(--public-primary)`
    : varian === "modern"
      ? "hover:bg-[#ffffff1f] hover:text-white"
      : "hover:text-(--public-primary)";
  return `relative flex cursor-pointer items-center gap-[5px] ${bentuk} ${arah} ${FOKUS} ${CK_NAV_TAUTAN} ${aktif ? CK_NAV_AKTIF : ""}`;
}

function kelasMenuPanel(varian: string, atas: string): string {
  const dasar =
    varian === "modern"
      ? "border-[color-mix(in_srgb,var(--public-text)_18%,transparent)] bg-[color-mix(in_srgb,var(--public-surface)_96%,black)] shadow-[0_16px_36px_#030d1c66]"
      : "border-[color-mix(in_srgb,var(--public-text)_16%,transparent)] bg-(--public-surface) shadow-[0_14px_32px_#10234a20]";
  return `absolute grid min-w-[185px] gap-[2px] rounded-[12px] border p-2 ${dasar} ${atas} ${CK_MENU_PANEL}`;
}

export async function PublicSiteHeader({ desa, logoUrl, activePath = "/" }: Props) {
  const [configuredMenu, tema] = await Promise.all([
    muatMenuPublik(desa.id),
    muatTemaPublik(desa.id),
  ]);
  const opsiTema = tema
    ? validasiOpsiTenant(resolveTema(tema.slug, tema.versi)?.opsi ?? [], tema.templateOptions)
    : {};
  const pintasanMasuk = tema ? String(opsiTema.pintasan_masuk ?? "1") === "1" : true;
  const warnaDasar = warnaDasarDari(opsiTema);
  const menuItems =
    configuredMenu.length > 0
      ? configuredMenu
          .filter((item) => item.parentId === null)
          .map((item) => {
            const children = configuredMenu.filter((child) => child.parentId === item.id);
            return children.length > 0
              ? {
                  label: item.nama,
                  children: [
                    { href: item.link, label: item.nama },
                    ...children.map((child) => ({ href: child.link, label: child.nama })),
                  ],
                }
              : { href: item.link, label: item.nama };
          })
      : navigation;
  const menu: (NavigationLink | NavigationGroup)[] = [...menuItems];
  const pembangunanAda = menu.some((item) =>
    "href" in item
      ? item.href === "/pembangunan"
      : item.children.some((child) => child.href === "/pembangunan"),
  );
  if (!pembangunanAda) menu.push({ href: "/pembangunan", label: "Pembangunan Desa" });
  const varian = tema?.layout ?? "klasik";
  const gelap = tema?.style === "gelap";
  const headerKelas =
    varian === "modern"
      ? "relative z-20 border-b-[3px] border-b-(--public-primary) bg-[color-mix(in_srgb,var(--public-secondary)_88%,black)] shadow-[0_8px_24px_#0a1d4026]"
      : varian === "ringkas"
        ? gelap
          ? "relative z-20 border-b border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-(--public-surface) shadow-none"
          : "relative z-20 border-b border-[#edf1f8] bg-(--public-surface) shadow-none"
        : gelap
          ? "relative z-20 border-b border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-(--public-surface) shadow-[0_3px_12px_#142b4b08]"
          : "relative z-20 border-b border-[#e5ebf6] bg-(--public-surface) shadow-[0_3px_12px_#142b4b08]";
  const headerInnerKelas =
    "mx-auto flex w-[min(1180px,calc(100%-40px))] items-center justify-between gap-[18px] max-[980px]:min-h-[60px] max-[980px]:flex-nowrap max-[980px]:py-[9px] max-[620px]:w-[calc(100%-28px)] max-[620px]:gap-2 " +
    (varian === "ringkas" ? "min-h-12" : "min-h-16");
  const logoFallbackKelas =
    "grid h-[42px] w-[42px] place-items-center rounded-[11px] text-[22px] font-black max-[620px]:h-9 max-[620px]:w-9 " +
    (varian === "modern" ? "bg-[#ffffff1f] text-white" : "bg-[#eaf2ff] text-(--public-primary)") +
    " " +
    CK_LOGO;
  const brandJudulKelas =
    "text-[10.5px] font-bold uppercase tracking-[0.08em] opacity-[0.78] " +
    (varian === "modern" ? "text-[#eaf1ff]" : "") +
    " [main[data-tema=cakrawala]_&]:text-(--public-text)";
  const brandNamaKelas =
    "text-[15px] font-black leading-[1.15] tracking-[-0.015em] " +
    (varian === "modern" ? "text-[#eaf1ff]" : "") +
    " [main[data-tema=cakrawala]_&]:text-(--public-text)";
  const brandKecilKelas =
    // Lokasi tidak boleh melipat ke dua baris: baris kedua terpotong tepi
    // bawah header (min-h-16). Satu baris penuh di desktop; disembunyikan
    // di bawah 1120px agar navigasi tidak terjepit (lokasi tetap tampil di
    // hero dan pita identitas di bawah header).
    "mt-[3px] whitespace-nowrap text-[9.5px] uppercase tracking-[0.04em] max-[1120px]:hidden " +
    (varian === "ringkas" ? "hidden " : "") +
    (varian === "modern"
      ? "text-[#eaf1ff]"
      : gelap
        ? "text-[color-mix(in_srgb,var(--public-text)_72%,transparent)]"
        : "text-[#66748e]") +
    " [main[data-tema=cakrawala]_&]:text-[color-mix(in_srgb,var(--public-text)_62%,transparent)]";
  const navKelas =
    "flex items-center whitespace-nowrap text-[12px] font-bold tracking-[0.01em] max-[1120px]:gap-0 max-[1120px]:text-[11px] max-[980px]:hidden " +
    (varian === "modern"
      ? "h-16 justify-end gap-[clamp(2px,0.5vw,8px)] text-[#e6efff]"
      : varian === "ringkas"
        ? "h-12 justify-end gap-[clamp(8px,1.1vw,16px)] " +
          (gelap
            ? "text-[color-mix(in_srgb,var(--public-text)_72%,transparent)]"
            : "text-(--public-text)")
        : gelap
          ? "h-16 justify-center gap-[clamp(2px,0.5vw,8px)] text-[color-mix(in_srgb,var(--public-text)_72%,transparent)]"
          : "h-16 justify-center gap-[clamp(2px,0.5vw,8px)] text-(--public-text)") +
    " [main[data-tema=cakrawala]_&]:text-(--public-text)";
  const masukKelas =
    "flex min-h-[38px] cursor-pointer list-none items-center gap-[7px] whitespace-nowrap rounded-full px-4 text-[12px] font-extrabold tracking-[0.01em] max-[620px]:min-h-11 max-[620px]:px-[14px] [&::-webkit-details-marker]:hidden " +
    (varian === "modern"
      ? "bg-(--public-accent) text-[#10202b] hover:bg-[color-mix(in_srgb,var(--public-accent)_84%,white)]"
      : "bg-(--public-primary) text-white hover:bg-[color-mix(in_srgb,var(--public-primary)_84%,black)]") +
    " " +
    FOKUS +
    " " +
    CK_MASUK;
  const tautanPanelKelas = `rounded-[7px] px-[10px] py-[9px] text-[12px] font-semibold text-(--public-text) hover:bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] hover:text-(--public-primary) ${FOKUS}`;
  const tautanPanelMasukKelas = `rounded-[8px] px-[10px] py-[9px] text-[12px] font-bold text-(--public-text) hover:bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] hover:text-(--public-primary) ${FOKUS}`;
  const tautanSelulerKelas = `flex min-h-11 items-center rounded-[9px] px-3 text-[13px] font-bold text-(--public-text) no-underline hover:bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] hover:text-(--public-primary) ${FOKUS}`;
  // Menu aktif pada panel seluler: tint aksen + teks tebal. Teks primer di
  // sini kalah urutan aturan dari teks dasar panel, jadi pada permukaan
  // gelap dipakai teks putih yang menang urutan dan kontras.
  const tautanSelulerAktifKelas = `${tautanSelulerKelas} bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] font-extrabold${gelap ? " text-white" : ""}`;
  return (
    <>
      {tema ? (
        <style>{`main[class*="site"]{--public-primary:${warnaDasar ?? tema.primary};--public-secondary:${tema.secondary};--public-accent:${tema.accent};--public-background:${tema.background};--public-surface:${tema.surface};--public-text:${tema.text};--public-heading-font:${tema.fontHeading === "serif" ? "Georgia,serif" : "inherit"};--public-radius:${tema.radius}}main[class*="site"]{background-color:var(--public-background)!important;color:var(--public-text)!important}main[class*="site"] h1,main[class*="site"] h2,main[class*="site"] h3{font-family:var(--public-heading-font)}main[class*="site"] [class*="card"]{border-radius:var(--public-radius);background-color:var(--public-surface)}main[class*="site"] a:hover{color:var(--public-accent)}main[class*="site"] footer[class*="footer"]{background:var(--public-secondary)!important}${tema.style === "gelap" ? 'main[class*="site"]{background-color:var(--public-background)!important;color:var(--public-text)!important}main[class*="site"] h1,main[class*="site"] h2,main[class*="site"] h3{color:var(--public-text)!important}' : ""}${tema.slug === "arunika" && tema.style === "gelap" ? 'main[data-tema="arunika"] :is(p,li,dt,dd,th,td,label,small){color:var(--public-text)!important}main[data-tema="arunika"] [class*="__panel"],main[data-tema="arunika"] [class*="__card"],main[data-tema="arunika"] [class*="__Panel"],main[data-tema="arunika"] [class*="__Card"]{background:var(--public-surface)!important;border-color:color-mix(in srgb,var(--public-text) 20%,transparent)!important;color:var(--public-text)!important}main[data-tema="arunika"] [class*="__panel"] :is(p,li,small,strong),main[data-tema="arunika"] [class*="__card"] :is(p,li,small,strong){color:var(--public-text)!important}' : ""}`}</style>
      ) : null}
      <header
        className={`${headerKelas} ${CK_HEADER}`}
        data-gelap={tema?.style === "gelap" ? "ya" : undefined}
        data-varian={tema?.layout ?? "klasik"}
      >
        <div className={headerInnerKelas}>
          <Link
            href="/"
            className={`flex min-w-[210px] shrink-0 items-center gap-[11px] pr-1.5 text-(--public-text) max-[980px]:min-w-0 ${FOKUS}`}
            aria-label={`Beranda ${desa.namaDesa ?? "desa"}`}
          >
            {tema?.logoTampil === false ? null : logoUrl ? (
              <Image
                src={logoUrl}
                alt=""
                width={46}
                height={46}
                className="h-[42px] w-[42px] flex-none object-contain max-[620px]:h-9 max-[620px]:w-9"
                unoptimized
              />
            ) : (
              <span className={logoFallbackKelas} aria-hidden="true">
                D
              </span>
            )}
            <span className="grid leading-[1.15]">
              <strong className={brandJudulKelas}>
                {tema?.judulHero || "Sistem Informasi Desa"}
              </strong>
              <b className={brandNamaKelas}>{desa.namaDesa ?? "Pemerintah Desa"}</b>
              <small className={brandKecilKelas}>
                {[desa.namaKecamatan, desa.namaKabupaten].filter(Boolean).join(", ")}
              </small>
            </span>
          </Link>

          <nav className={navKelas} aria-label="Navigasi utama">
            {menu.map((item) =>
              "href" in item ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className={kelasTautanNav(varian, activePath === item.href, gelap)}
                  aria-current={activePath === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ) : (
                <details className="relative h-full" key={item.label}>
                  <summary
                    className={`${kelasTautanNav(varian, false, gelap)} list-none [&::-webkit-details-marker]:hidden`}
                  >
                    {item.label}
                    <span aria-hidden="true">⌄</span>
                  </summary>
                  <div className={kelasMenuPanel(varian, "left-[-14px] top-[calc(100%-4px)]")}>
                    {item.children.map((child) => {
                      const aktifAnak = activePath === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={
                            aktifAnak
                              ? `${tautanPanelKelas} bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] font-extrabold`
                              : tautanPanelKelas
                          }
                          aria-current={aktifAnak ? "page" : undefined}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                </details>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2.5 max-[620px]:gap-2">
            <details className="relative hidden max-[980px]:block">
              <summary
                className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-[7px] whitespace-nowrap rounded-full border border-(--public-primary) px-[14px] text-[12px] font-extrabold text-(--public-primary) [&::-webkit-details-marker]:hidden ${FOKUS}`}
                aria-label="Buka menu navigasi"
              >
                <span aria-hidden="true">☰</span> Menu
              </summary>
              <nav
                className="absolute right-0 top-[calc(100%+10px)] z-30 grid max-h-[calc(100dvh-90px)] w-[min(320px,calc(100vw-28px))] gap-[2px] overflow-y-auto rounded-[14px] border border-[#e3eaf6] bg-(--public-surface) p-2 shadow-[0_16px_36px_#10234a24]"
                aria-label="Navigasi seluler"
              >
                {menu.map((item) =>
                  "href" in item ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={
                        activePath === item.href ? tautanSelulerAktifKelas : tautanSelulerKelas
                      }
                      aria-current={activePath === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="grid gap-[2px]" key={item.label}>
                      <span className="px-3 pb-1 pt-2.5 text-[10px] font-black uppercase tracking-[0.08em] text-[#66748e]">
                        {item.label}
                      </span>
                      {item.children.map((child) => {
                        const aktifAnak = activePath === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={aktifAnak ? tautanSelulerAktifKelas : tautanSelulerKelas}
                            aria-current={aktifAnak ? "page" : undefined}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </span>
                  ),
                )}
              </nav>
            </details>
            {pintasanMasuk ? (
              <details className="relative">
                <summary className={masukKelas}>
                  ♙ <span>Masuk</span>
                </summary>
                <div
                  className={kelasMenuPanel(
                    varian,
                    "right-0 top-[calc(100%+10px)] z-[5] min-w-[216px]",
                  )}
                >
                  <Link href="/masuk" className={tautanPanelMasukKelas}>
                    Warga
                  </Link>
                  <Link href="/masuk-admin" className={tautanPanelMasukKelas}>
                    Admin Desa
                  </Link>
                </div>
              </details>
            ) : null}
          </div>
        </div>
      </header>
    </>
  );
}

export async function PublicSiteFooter({ desa, location, logoUrl }: Props) {
  const tema = await muatTemaPublik(desa.id);
  const definisi = tema ? resolveTema(tema.slug, tema.versi) : null;
  const opsiTema = definisi ? validasiOpsiTenant(definisi.opsi, tema?.templateOptions) : {};
  // Widget berasal dari paket tema aktif; opsi `jam`/`statistik_desa` mengatur
  // tampil/tidaknya. Tema tanpa opsi tersebut (Arunika) tidak menampilkan widget.
  const widgets: ThemeWidgets | null = definisi?.widgets ?? null;
  const propsWidget = {
    villageId: desa.id,
    villageName: desa.namaDesa,
    opsi: opsiTema,
  };
  const tampilJam = Boolean(widgets) && opsiYa(opsiTema, "jam", false);
  const tampilStatistik = Boolean(widgets) && opsiYa(opsiTema, "statistik_desa", false);
  // Paket tema boleh menyediakan footer sendiri (seperti hero/beranda);
  // Arunika memakai footer bersama; Cakrawala, Samudra, dan Songket menyediakan footer paket.
  if (tema && definisi?.footer) {
    return (
      <FooterTemaPublik
        tema={tema}
        definisi={definisi}
        data={{
          villageId: desa.id,
          villageName: desa.namaDesa,
          location,
          logoUrl,
          alamat: desa.alamatKantor,
          telepon: desa.telepon,
          email: desa.emailDesa,
        }}
      />
    );
  }
  return (
    <footer
      className="bg-(--public-secondary) text-white"
      data-gelap={tema?.style === "gelap" ? "ya" : undefined}
      data-varian={tema?.layout ?? "klasik"}
    >
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[1.5fr_0.7fr_0.8fr_1.25fr_0.8fr] gap-7 pt-[30px] pb-[26px] max-[980px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[620px]:w-[calc(100%-28px)] max-[620px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[620px]:gap-x-4 max-[620px]:gap-y-[22px] max-[620px]:py-[25px]">
        <div className="max-[620px]:col-span-full">
          <div className="flex items-center gap-2.5 [&_img]:object-contain [&_div]:grid [&_div]:leading-[1.2] [&_strong]:text-[10px] [&_strong]:font-medium [&_b]:text-sm [&_small]:mt-1 [&_small]:text-[9px] [&_small]:text-[#a9bad1]">
            {logoUrl && tema?.logoTampil !== false ? (
              <Image src={logoUrl} alt="" width={44} height={44} unoptimized />
            ) : null}
            <div>
              <strong>{tema?.judulHero || "Sistem Informasi Desa"}</strong>
              <b>{desa.namaDesa ?? "Pemerintah Desa"}</b>
              <small>{location}</small>
            </div>
          </div>
          <p className="mt-[13px] max-w-[270px] text-[10px] leading-[1.7] text-[#a9bad1]">
            {tema?.taglineFooter ||
              "Portal informasi resmi desa untuk pelayanan publik yang transparan, informatif, dan mudah diakses masyarakat."}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 text-[10px] text-[#c3d0e2] [&_strong]:mb-[3px] [&_strong]:text-[11px] [&_strong]:text-white [&_a]:hover:text-white [&_a]:hover:underline">
          <strong>Menu</strong>
          <Link href="/">Beranda</Link>
          <Link href="/profil">Profil Desa</Link>
          <Link href="/pemerintahan">Pemerintahan</Link>
          <Link href="/layanan">Layanan</Link>
        </div>
        <div className="flex flex-col items-start gap-2 text-[10px] text-[#c3d0e2] [&_strong]:mb-[3px] [&_strong]:text-[11px] [&_strong]:text-white [&_a]:hover:text-white [&_a]:hover:underline">
          <strong>Informasi</strong>
          <Link href="/informasi">Informasi Desa</Link>
          <Link href="/berita">Berita Desa</Link>
          <Link href="/pengumuman">Pengumuman</Link>
          <Link href="/agenda">Agenda Kegiatan</Link>
          <Link href="/galeri">Galeri</Link>
          <Link href="/transparansi/laporan-keuangan">Laporan Keuangan</Link>
        </div>
        <div className="flex flex-col items-start gap-2 text-[10px] text-[#c3d0e2] [&_strong]:mb-[3px] [&_strong]:text-[11px] [&_strong]:text-white [&_a]:hover:text-white [&_a]:hover:underline [&_span]:leading-[1.6]">
          <strong>Kontak Desa</strong>
          <span>{desa.alamatKantor || location || "Alamat kantor belum tersedia"}</span>
          {desa.telepon ? <a href={`tel:${desa.telepon}`}>{desa.telepon}</a> : null}
          {desa.emailDesa ? <a href={`mailto:${desa.emailDesa}`}>{desa.emailDesa}</a> : null}
        </div>
        <div className="flex flex-col items-start gap-2 text-[10px] text-[#c3d0e2] [&_strong]:mb-[3px] [&_strong]:text-[11px] [&_strong]:text-white [&_a]:hover:text-white [&_a]:hover:underline">
          <strong>Ikuti Kami</strong>
          <span>Media sosial resmi pemerintah desa</span>
        </div>
      </div>
      <div className="flex min-h-[38px] items-center justify-between gap-[18px] border-t border-[#ffffff20] px-[max(20px,calc((100%-1180px)/2))] py-2 text-[9px] text-[#b6c5d8] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-[5px] max-[620px]:px-[14px] max-[620px]:py-3 max-[620px]:text-[12px]">
        <span>
          © {new Date().getFullYear()} {desa.namaDesa ?? "Pemerintah Desa"}. All rights reserved.
        </span>
        {tampilStatistik && widgets ? widgets.statistik(propsWidget) : null}
        {tampilJam && widgets ? widgets.jam(propsWidget) : null}
        <span>Pemerintah Desa {desa.namaDesa ?? ""}　|　Transparan · Informatif · Melayani</span>
      </div>
    </footer>
  );
}
