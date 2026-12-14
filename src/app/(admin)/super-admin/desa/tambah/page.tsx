import type { Metadata } from "next";

import { daftarPilihanPaketTenantBaru } from "@/features/multi-desa/application/paket-langganan-use-cases";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";

import { pastikanSuperAdmin } from "../../guard";
import { buatDesaAction } from "../actions";
import { FormTambahDesa } from "./form-tambah-desa";

export const metadata: Metadata = {
  title: "Tambah desa",
  robots: { index: false, follow: false },
};

export default async function SuperAdminTambahDesaPage() {
  await pastikanSuperAdmin();

  const pilihan = await daftarPilihanPaketTenantBaru();

  return (
    <>
      <PlatformPageHeader
        backHref="/super-admin/desa"
        backLabel="Desa"
        deskripsi="Buat tenant desa beserta akun administrator pertamanya dalam satu langkah."
        judul="Tambah desa"
        path="/super-admin/desa/tambah"
      />
      <PlatformCard
        description="Kolom bertanda wajib harus diisi. Domain dan kuota boleh dikosongkan."
        title="Data desa baru"
      >
        {pilihan.length === 0 ? (
          <p
            className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
            role="alert"
          >
            Belum ada paket yang terbit, sehingga desa baru belum dapat dibuat. Terbitkan paket
            lebih dulu sebelum menambah desa.
          </p>
        ) : null}
        <FormTambahDesa aksi={buatDesaAction} pilihan={pilihan} />
      </PlatformCard>
    </>
  );
}
