import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeFooterProps } from "../../types";
import { FooterArunika } from "./footer";

const props: ThemeFooterProps = {
  villageName: "Mangkai Lama",
  location: "Lima Puluh, Kabupaten Batu Bara",
  logoUrl: "/media/logo.png",
  judul: "Sistem Informasi Desa",
  tagline: "Portal informasi resmi desa untuk pelayanan publik yang transparan.",
  alamat: "Jl. Raya Mangkai Lama",
  telepon: "(0623) 0000 0000",
  email: "desa@mangkailama.id",
  widget: <span>Widget uji</span>,
};

describe("FooterArunika", () => {
  it("menampilkan identitas desa, menu, informasi, dan kontak", () => {
    const markup = renderToStaticMarkup(<FooterArunika {...props} />);
    expect(markup).toContain('data-tema="arunika"');
    expect(markup).toContain("Mangkai Lama");
    expect(markup).toContain("Lima Puluh, Kabupaten Batu Bara");
    expect(markup).toContain("Portal informasi resmi desa");
    expect(markup).toContain("Menu Utama");
    expect(markup).toContain('href="/profil"');
    expect(markup).toContain('href="/pemerintahan"');
    expect(markup).toContain("Informasi");
    expect(markup).toContain('href="/transparansi/apbdes"');
    expect(markup).toContain("Kontak Desa");
    expect(markup).toContain("Jl. Raya Mangkai Lama");
    expect(markup).toContain('href="tel:(0623) 0000 0000"');
    expect(markup).toContain('href="mailto:desa@mangkailama.id"');
    expect(markup).toContain("Widget uji");
    expect(markup).toContain("Transparan · Informatif · Melayani");
  });

  it("tanpa logo memakai lambang cadangan dan tanpa kontak memakai teks cadangan", () => {
    const markup = renderToStaticMarkup(
      <FooterArunika
        {...props}
        logoUrl={null}
        location=""
        alamat={null}
        telepon={null}
        email={null}
      />,
    );
    expect(markup).toContain("❖");
    expect(markup).not.toContain("/media/logo.png");
    expect(markup).toContain("Alamat kantor desa belum tersedia");
    expect(markup).not.toContain("tel:");
    expect(markup).not.toContain("mailto:");
  });

  it("tidak merender ikon sosial tanpa tautan yang terkonfigurasi", () => {
    const markup = renderToStaticMarkup(<FooterArunika {...props} />);
    expect(markup).not.toContain("Ikuti Kami");
    expect(markup).not.toContain("facebook");
    expect(markup).not.toContain("instagram");
  });

  it("memakai aset dekoratif mockup (siluet pohon dan pola)", () => {
    const markup = renderToStaticMarkup(<FooterArunika {...props} />);
    expect(markup).toContain("/themes/arunika/siluet-pohon.svg");
    expect(markup).toContain("/themes/arunika/pola-dekoratif.svg");
  });
});
