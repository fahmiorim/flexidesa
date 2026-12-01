import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/app-config";

/** Ikon default aplikasi (fallback saat identitas desa tidak tersedia). */
const IKON_DEFAULT_APLIKASI = "/images/flexidesa-icon.svg";

/** Judul aplikasi dan fallback saat identitas desa tidak tersedia. */
const metadataAplikasi: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  icons: { icon: IKON_DEFAULT_APLIKASI },
};

/**
 * Judul tab mengikuti tenant: halaman desa memakai nama desa, bukan nama
 * aplikasi. Host tak dikenal atau gagal resolusi memakai fallback aplikasi agar
 * metadata tidak pernah menggagalkan render halaman.
 */
export async function generateMetadata(): Promise<Metadata> {
  try {
    const desa = await getIdentitasFromRequest();
    const namaDesa = desa.namaDesa?.trim();
    if (!namaDesa) return metadataAplikasi;

    return {
      title: {
        default: namaDesa,
        template: `%s | ${namaDesa}`,
      },
      description: `Portal informasi dan layanan Pemerintah ${namaDesa}.`,
      icons: { icon: "/api/publik/favicon" },
    };
  } catch {
    return metadataAplikasi;
  }
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
