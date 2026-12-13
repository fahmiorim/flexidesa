import type { Metadata } from "next";
import Link from "next/link";

import { verifyWargaSession } from "@/lib/dal";

import { UbahPinForm } from "./ubah-pin-form";

export const metadata: Metadata = {
  title: "Ubah PIN",
  robots: { index: false, follow: false },
};

/**
 * Halaman ubah PIN.
 *
 * Memakai `verifyWargaSession` (bukan `verifyWargaPage`) karena halaman ini
 * justru menjadi tujuan redirect ketika PIN masih sementara; memakai
 * `verifyWargaPage` akan membuat loop redirect.
 */
export default async function UbahPinPage() {
  const user = await verifyWargaSession();

  return (
    <main className="page-container warga-page">
      <div className="page-heading">
        <div>
          <Link className="warga-kembali" href="/layanan-mandiri/beranda">
            ← Kembali ke beranda layanan mandiri
          </Link>
          <span className="eyebrow">Keamanan akun</span>
          <h1>Ubah PIN</h1>
          <p>Gunakan 6 angka yang tidak mudah ditebak.</p>
        </div>
      </div>

      <section className="dashboard-section" style={{ maxWidth: 540 }}>
        <UbahPinForm mustChangePin={user.mustChangePin} />
      </section>
    </main>
  );
}
