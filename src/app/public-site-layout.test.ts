import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { PublicSiteFooter, PublicSiteHeader } from "./public-site-layout";

const mocks = vi.hoisted(() => ({
  menu: vi.fn(async () => [] as unknown[]),
  tema: vi.fn(async (): Promise<unknown> => null),
}));

// Header membaca menu tenant; unit test tidak membuka koneksi database.
vi.mock("@/features/info-desa/publik/application/website-admin", () => ({
  muatMenuPublik: mocks.menu,
  muatTemaPublik: mocks.tema,
}));

const temaPublik = (
  layout: "klasik" | "modern" | "ringkas",
  style: "terang" | "gelap" = "terang",
) => ({
  primary: "#075cf0",
  secondary: "#0d2136",
  accent: "#7a20f0",
  background: "#f1f6ff",
  surface: "#ffffff",
  text: "#101b4b",
  fontHeading: "sans" as const,
  logoTampil: true,
  radius: "15px",
  style,
  layout,
});

const desa = {
  id: 7,
  namaDesa: "Desa Contoh",
  namaKecamatan: "Sei Balai",
  namaKabupaten: "Batu Bara",
  namaPropinsi: "Sumatera Utara",
  logo: null,
  alamatKantor: "Jl. Desa No. 1",
  telepon: "08123456789",
  emailDesa: "desa@example.id",
};

describe("public shared site layout", () => {
  it("renders the shared public navigation and active page", async () => {
    // Header adalah komponen server asinkron; render hasilnya secara langsung
    // agar test tetap memeriksa markup, bukan penjadwalan Suspense React.
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({
        desa,
        location: "Sei Balai, Batu Bara, Sumatera Utara",
        logoUrl: null,
        activePath: "/",
      }),
    );

    expect(markup).toContain("Sistem Informasi Desa");
    expect(markup).toContain("Desa Contoh");
    expect(markup).toContain('aria-label="Navigasi utama"');
    expect(markup).toContain('href="/profil"');
    expect(markup).toContain('href="/layanan/surat"');
    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain('href="/masuk"');
  });

  it("menu aktif modern memakai tint aksen temaram dan teks putih, bukan pil putih", async () => {
    mocks.tema.mockResolvedValueOnce(temaPublik("modern"));
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({
        desa,
        location: "Sei Balai, Batu Bara",
        logoUrl: null,
        activePath: "/",
      }),
    );
    expect(markup).toContain(
      "bg-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] font-extrabold text-white",
    );
    expect(markup).not.toContain("bg-white font-black");
    expect(markup).not.toContain("hover:bg-white");
  });

  it("menu aktif pada permukaan gelap memakai teks putih", async () => {
    mocks.tema.mockResolvedValueOnce(temaPublik("modern", "gelap"));
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({
        desa,
        location: "Sei Balai, Batu Bara",
        logoUrl: null,
        activePath: "/",
      }),
    );
    expect(markup).toContain(
      "bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] font-extrabold text-white",
    );
  });

  it("anak menu dropdown yang aktif ikut ditandai", async () => {
    mocks.tema.mockResolvedValueOnce(temaPublik("klasik"));
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({
        desa,
        location: "Sei Balai, Batu Bara",
        logoUrl: null,
        activePath: "/profil",
      }),
    );
    expect(markup).toContain(
      "bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] font-extrabold",
    );
    expect(markup.match(/aria-current="page"/g)).toHaveLength(2);
  });

  it("blok identitas header tidak terpotong: lokasi satu baris dan tautan tidak menyusut", async () => {
    mocks.tema.mockResolvedValueOnce(temaPublik("modern"));
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({
        desa,
        location: "Sei Balai, Batu Bara, Sumatera Utara",
        logoUrl: null,
        activePath: "/",
      }),
    );
    expect(markup).toContain("flex min-w-[210px] shrink-0 items-center");
    expect(markup).toContain("mt-[3px] whitespace-nowrap text-[9.5px]");
    expect(markup).toContain("max-[1120px]:hidden");
    expect(markup).toContain("Sei Balai, Batu Bara");
  });

  it("menerapkan varian susunan template pada header", async () => {
    mocks.tema.mockResolvedValueOnce(temaPublik("modern"));
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({ desa, location: "Sei Balai, Batu Bara", logoUrl: null }),
    );
    expect(markup).toContain('data-varian="modern"');

    mocks.tema.mockResolvedValueOnce(temaPublik("ringkas"));
    const ringkas = renderToStaticMarkup(
      await PublicSiteHeader({ desa, location: "Sei Balai, Batu Bara", logoUrl: null }),
    );
    expect(ringkas).toContain('data-varian="ringkas"');
  });

  it("memakai varian klasik bila tenant belum punya tema", async () => {
    mocks.tema.mockResolvedValueOnce(null);
    const markup = renderToStaticMarkup(
      await PublicSiteHeader({ desa, location: "Sei Balai, Batu Bara", logoUrl: null }),
    );
    expect(markup).toContain('data-varian="klasik"');
  });

  it("renders the village identity, contact channels, and shared footer navigation", async () => {
    // Footer juga komponen server asinkron (membaca tema publik tenant).
    const markup = renderToStaticMarkup(
      await PublicSiteFooter({
        desa,
        location: "Sei Balai, Batu Bara, Sumatera Utara",
        logoUrl: null,
      }),
    );

    expect(markup).toContain("Kontak Desa");
    expect(markup).toContain("Jl. Desa No. 1");
    expect(markup).toContain('href="tel:08123456789"');
    expect(markup).toContain('href="mailto:desa@example.id"');
    expect(markup).toContain("Transparan");
  });
});
