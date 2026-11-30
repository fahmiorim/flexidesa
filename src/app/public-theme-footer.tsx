import type { ReactNode } from "react";

import type { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { opsiYa, validasiOpsiTenant, type ThemeDefinition } from "@/themes/types";

type TemaPublik = NonNullable<Awaited<ReturnType<typeof muatTemaPublik>>>;

export const TAGLINE_FOOTER_BAWAAN =
  "Portal informasi resmi desa untuk pelayanan publik yang transparan, informatif, dan mudah diakses masyarakat.";

export type DataFooterTema = {
  villageId: number;
  villageName: string | null;
  location: string;
  logoUrl: string | null;
  alamat: string | null;
  telepon: string | null;
  email: string | null;
};

/**
 * Footer paket tema (Cakrawala, Samudra, Songket) untuk halaman publik.
 *
 * Mengembalikan `null` bila tema aktif tidak menyediakan footer sendiri
 * (mis. Arunika), agar pemanggil memakai footer bersama/generik. Widget
 * jam/statistik mengikuti opsi paket, sama seperti footer situs utama.
 */
export function FooterTemaPublik({
  tema,
  definisi,
  data,
}: {
  tema: TemaPublik;
  definisi: ThemeDefinition | null;
  data: DataFooterTema;
}): ReactNode {
  if (!definisi?.footer) return null;
  const opsiTema = validasiOpsiTenant(definisi.opsi, tema.templateOptions);
  const widgets = definisi.widgets;
  const propsWidget = {
    villageId: data.villageId,
    villageName: data.villageName,
    opsi: opsiTema,
  };
  const tampilJam = opsiYa(opsiTema, "jam", false);
  const tampilStatistik = opsiYa(opsiTema, "statistik_desa", false);
  const FooterTema = definisi.footer;
  return (
    <FooterTema
      villageName={data.villageName}
      location={data.location}
      logoUrl={tema.logoTampil === false ? null : data.logoUrl}
      judul={tema.judulHero || "Sistem Informasi Desa"}
      tagline={tema.taglineFooter || TAGLINE_FOOTER_BAWAAN}
      alamat={data.alamat}
      telepon={data.telepon}
      email={data.email}
      widget={
        <>
          {tampilStatistik ? widgets.statistik(propsWidget) : null}
          {tampilJam ? widgets.jam(propsWidget) : null}
        </>
      }
    />
  );
}
