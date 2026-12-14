import type { Metadata } from "next";

import {
  daftarDesaUntukTema,
  daftarTemaPlatform,
} from "@/features/multi-desa/application/tema-use-cases";
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";

import { pastikanSuperAdmin } from "../guard";
import { terapkanTemaAction } from "./actions";
import { PemilihTema } from "./pemilih-tema";

export const metadata: Metadata = {
  title: "Tema",
  robots: { index: false, follow: false },
};

export default async function SuperAdminTemaPage({
  searchParams,
}: {
  searchParams?: Promise<{ desa?: string | string[] }>;
} = {}) {
  await pastikanSuperAdmin();
  const parameter = (await searchParams) ?? {};
  const desaAwal = Array.isArray(parameter.desa) ? parameter.desa[0] : parameter.desa;

  const [tema, desa] = await Promise.all([daftarTemaPlatform(), daftarDesaUntukTema()]);

  return (
    <>
      <PlatformPageHeader path="/super-admin/tema" />
      <PemilihTema aksi={terapkanTemaAction} desa={desa} desaAwal={desaAwal} tema={tema} />
    </>
  );
}
