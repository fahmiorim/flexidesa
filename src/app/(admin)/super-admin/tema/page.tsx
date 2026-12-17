import { Building2, CircleDashed, Palette, Star } from "lucide-react";
import type { Metadata } from "next";

import {
  daftarDesaUntukTema,
  daftarTemaPlatform,
} from "@/features/multi-desa/application/tema-use-cases";
import { SaStatStrip } from "@/features/multi-desa/presentation/platform-blocks";
import { PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { formatNumber } from "@/lib/format-tanggal";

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

  const bertema = desa.filter((item) => item.temaSlug).length;
  const terpopuler = [...tema].sort((a, b) => b.jumlahDesa - a.jumlahDesa)[0];
  const kategori = new Set(tema.map((item) => item.kategori)).size;

  return (
    <div className="space-y-6">
      <PlatformPageHeader path="/super-admin/tema" />
      <SaStatStrip
        items={[
          {
            label: "Tema tersedia",
            nilai: formatNumber(tema.length),
            catatan: `${formatNumber(kategori)} kategori`,
            ikon: Palette,
            nada: "ungu",
          },
          {
            label: "Desa bertema",
            nilai: `${formatNumber(bertema)}/${formatNumber(desa.length)}`,
            ikon: Building2,
            nada: "hijau",
            progres: desa.length > 0 ? (bertema / desa.length) * 100 : 0,
          },
          {
            label: "Belum bertema",
            nilai: formatNumber(desa.length - bertema),
            catatan:
              desa.length - bertema > 0
                ? "Situs memakai tampilan bawaan"
                : "Semua desa sudah bertema",
            ikon: CircleDashed,
            nada: desa.length - bertema > 0 ? "kuning" : "abu",
          },
          {
            label: "Paling banyak dipakai",
            nilai: terpopuler && terpopuler.jumlahDesa > 0 ? terpopuler.nama : "—",
            catatan:
              terpopuler && terpopuler.jumlahDesa > 0
                ? `${formatNumber(terpopuler.jumlahDesa)} desa`
                : "Belum ada pemakai",
            ikon: Star,
            nada: "biru",
          },
        ]}
        label="Ringkasan tema"
      />
      <PemilihTema aksi={terapkanTemaAction} desa={desa} desaAwal={desaAwal} tema={tema} />
    </div>
  );
}
