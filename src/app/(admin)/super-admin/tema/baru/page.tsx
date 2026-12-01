import type { Metadata } from "next";

import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { daftarPaketTersedia } from "@/themes/registry";

import { pastikanSuperAdmin } from "../../guard";
import { buatTemplateAction } from "../actions";
import { FormTema } from "../form-tema";

export const metadata: Metadata = {
  title: "Tambah Tema",
  robots: { index: false, follow: false },
};

export default async function SuperAdminTambahTemaPage() {
  await pastikanSuperAdmin();

  const paketTersedia = daftarPaketTersedia();

  return (
    <>
      <PlatformPageHeader path="/super-admin/tema/baru" />
      <FormTema aksi={buatTemplateAction} mode="baru" paketTersedia={paketTersedia} />
    </>
  );
}
