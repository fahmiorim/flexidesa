import type { Metadata } from "next";

import { daftarPenggunaPlatform } from "@/features/multi-desa/application/pengguna-platform-use-cases";
import { DialogTambahPengguna } from "@/features/multi-desa/presentation/dialog-tambah-pengguna";
import { PenggunaPlatformConsole } from "@/features/multi-desa/presentation/pengguna-platform-console";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";

import { pastikanSuperAdmin } from "../guard";
import {
  buatPenggunaAction,
  cabutSesiPenggunaAction,
  resetSandiPenggunaAction,
  ubahStatusPenggunaAction,
} from "./actions";

export const metadata: Metadata = {
  title: "Akun Platform",
  robots: { index: false, follow: false },
};

export default async function SuperAdminPenggunaPage() {
  const user = await pastikanSuperAdmin();

  const pengguna = await daftarPenggunaPlatform();

  return (
    <>
      <PlatformPageHeader path="/super-admin/pengguna" />

      <PlatformCard
        actions={<DialogTambahPengguna aksi={buatPenggunaAction} />}
        description="Nonaktifkan akun atau cabut sesinya."
        title="Akun pengelola platform"
      >
        <PenggunaPlatformConsole
          aksi={{
            status: ubahStatusPenggunaAction,
            reset: resetSandiPenggunaAction,
            cabut: cabutSesiPenggunaAction,
          }}
          idSaya={user.id}
          pengguna={pengguna}
        />
      </PlatformCard>
    </>
  );
}
