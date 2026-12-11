import type { ReactNode } from "react";

import type { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import type { ThemeDefinition } from "@/themes/types";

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
 * Footer paket tema untuk halaman publik.
 *
 * Mengembalikan `null` bila tema aktif tidak menyediakan footer sendiri,
 * agar pemanggil memakai footer bersama/generik.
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
  const FooterTema = definisi.footer;
  return (
    <FooterTema
      villageName={data.villageName}
      location={data.location}
      logoUrl={data.logoUrl}
      judul={tema.judulHero || "Sistem Informasi Desa"}
      tagline={tema.taglineFooter || TAGLINE_FOOTER_BAWAAN}
      alamat={data.alamat}
      telepon={data.telepon}
      email={data.email}
    />
  );
}
