import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getStatistikDesa } from "@/features/info-desa/desa/application/statistik-desa";
import {
  daftarDokumenPublik,
  profilDesaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { daftarWilayahPublik } from "@/features/info-desa/wilayah/application/wilayah-publik";
import { getPetaPublik } from "@/features/pertanahan-gis/gis/application/use-cases";
import { proyeksikanKelompokRings } from "@/features/pertanahan-gis/gis/domain/peta-cetak";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { UnduhDokumenWilayah } from "./bagian-dokumen";
import { KondisiGeografis, TabelDusun } from "./bagian-dusun";
import { BatasWilayah, InformasiWilayah } from "./bagian-info";
import { PetaWilayah } from "./bagian-peta";
import { buildAreaShapes } from "./bagian-wilayah";

export const metadata: Metadata = {
  title: "Wilayah Desa",
  description: "Kondisi geografis, batas, dan pembagian wilayah desa.",
};
export const dynamic = "force-dynamic";

export default async function WilayahPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [rows, mapData, statistik, profil, dokumenWilayah] = await Promise.all([
    daftarWilayahPublik(desa.id),
    getPetaPublik(),
    getStatistikDesa(desa.id),
    profilDesaPublik(desa.id),
    daftarDokumenPublik(desa.id, "wilayah"),
  ]);
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const dusun = [...new Set(rows.map((row) => row.dusun).filter(Boolean))];
  const rw = [...new Set(rows.filter((row) => row.rw).map((row) => `${row.dusun}::${row.rw}`))];
  const rt = [
    ...new Set(rows.filter((row) => row.rt).map((row) => `${row.dusun}::${row.rw}::${row.rt}`)),
  ];
  const grouped = dusun.map((name) => {
    const items = rows.filter((row) => row.dusun === name);
    const luas = items.reduce((sum, row) => sum + (row.luasHa ?? 0), 0);
    return { name, items, luas: luas > 0 ? luas : null };
  });
  const totalLuas = grouped.reduce((sum, group) => sum + (group.luas ?? 0), 0);
  const shapes = buildAreaShapes(mapData.areas, mapData.polygons, profil?.batasDesa ?? null);
  const projected = proyeksikanKelompokRings(
    shapes.map((shape) => shape.rings),
    { lebar: 1000, tinggi: 650, padding: 36 },
  );
  const mapPhoto =
    mapData.areas.map((area) => mediaUrl(area.foto, desa.id)).find(Boolean) ??
    mediaUrl(desa.fotoKantor, desa.id);
  const profileStats = statistik.perDusun.filter((item) => item.label !== "Belum diisi");
  const residentsByDusun = new Map(profileStats.map((item) => [item.label, item.total]));
  const familiesByDusun = new Map(profileStats.map((item) => [item.label, item.keluarga]));
  const totalResidents = statistik.total;
  const totalFamilies = statistik.keluarga;
  const boundaryRows = [
    ["Kecamatan", desa.namaKecamatan],
    ["Kabupaten", desa.namaKabupaten],
    ["Provinsi", desa.namaPropinsi],
    ["Utara", profil?.batasUtara],
    ["Selatan", profil?.batasSelatan],
    ["Timur", profil?.batasTimur],
    ["Barat", profil?.batasBarat],
  ].filter((row) => row[1]);
  const geographyDetails = [
    ["Ketinggian", profil?.ketinggian],
    ["Suhu rata-rata", profil?.suhuRataRata],
    ["Curah hujan", profil?.curahHujan],
    ["Topografi", profil?.topografi],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <main
      className="min-h-screen overflow-hidden bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/wilayah" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/wilayah"
        surface="profil"
      >
        <section className="relative min-h-[165px] overflow-hidden bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary)_58%,var(--public-accent))] text-white after:absolute after:-right-[5%] after:-bottom-[78px] after:-left-[5%] after:h-[112px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_72%,transparent),color-mix(in_srgb,var(--public-accent)_86%,transparent))] after:content-[''] max-[640px]:min-h-[160px]">
          <div className="relative z-[1] m-auto min-h-[165px] w-[min(1180px,calc(100%_-_80px))] py-[15px] pb-6 max-[640px]:min-h-[160px] max-[640px]:w-[calc(100%_-_32px)] max-[640px]:py-3 max-[640px]:pb-5">
            <nav aria-label="Breadcrumb" className="flex gap-[9px] text-[11px] text-white/90">
              <Link href="/" className="text-inherit no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/profil" className="text-inherit no-underline">
                Profil Desa
              </Link>
              <span>›</span>
              <span>Wilayah Desa</span>
            </nav>
            <h1 className="mt-[10px] mb-[5px] text-[32px] leading-[1.1] font-black tracking-[-0.04em] max-[640px]:text-[26px]">
              Wilayah Desa
            </h1>
            <p className="m-0 max-w-[390px] text-[13px] leading-[1.5] text-white/95 max-[640px]:max-w-[255px] max-[640px]:text-[12px]">
              Batas wilayah, dusun, luas, dan kondisi geografis.
            </p>
            <div
              className="absolute top-[22px] right-[31%] grid h-[125px] w-[205px] -rotate-9 place-items-center rounded-[14px] border-8 border-white bg-[linear-gradient(135deg,#51d45d_0_33%,#f6d34c_33%_50%,#20a6e8_50%_72%,#71d66c_72%)] shadow-[0_8px_20px_#031e4d55] before:absolute before:-top-[23px] before:left-[48%] before:h-12 before:w-12 before:rotate-[-45deg] before:rounded-[50%_50%_50%_0] before:border-[7px] before:border-[#e92d48] before:bg-[#ff5264] before:content-[''] max-[900px]:right-[12%] max-[640px]:top-[69px] max-[640px]:right-0 max-[640px]:h-[68px] max-[640px]:w-[100px] max-[640px]:border-[5px] max-[640px]:opacity-50 max-[640px]:before:-top-[15px] max-[640px]:before:h-[30px] max-[640px]:before:w-[30px] max-[640px]:before:border-4"
              aria-hidden="true"
            >
              <span className="relative z-[1] mt-[35px] text-[42px] text-white [text-shadow:0_2px_4px_#123b67] max-[640px]:mt-5 max-[640px]:text-[25px]">
                ⌖
              </span>
            </div>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).wilayah}
          className="wly mx-auto w-[min(1180px,calc(100%_-_36px))] max-[640px]:w-[calc(100%_-_22px)]"
        >
          <nav
            className="wly-nav relative z-[2] -mt-[1px] mb-[11px] grid grid-cols-4 gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface)/95 px-3 py-[9px] shadow-[0_5px_16px_#183e7914] max-[640px]:mb-[9px] max-[640px]:grid-cols-2 max-[640px]:gap-[5px] max-[640px]:p-[7px]"
            aria-label="Navigasi profil desa"
          >
            <Link
              href="/sejarah"
              className="flex min-h-[43px] items-center justify-center gap-[10px] rounded-[10px] p-[7px] text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:min-h-[44px] max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[27px] leading-none max-[640px]:text-[21px]">▱</span>Sejarah
              Desa
            </Link>
            <Link
              href="/visi-misi"
              className="flex min-h-[43px] items-center justify-center gap-[10px] rounded-[10px] p-[7px] text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:min-h-[44px] max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[27px] leading-none max-[640px]:text-[21px]">◎</span>Visi &amp;
              Misi
            </Link>
            <Link
              href="/wilayah"
              className="flex min-h-[43px] items-center justify-center gap-[10px] rounded-[10px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] p-[7px] text-[13px] font-extrabold text-white no-underline max-[640px]:min-h-[44px] max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[27px] leading-none max-[640px]:text-[21px]">⌖</span>Wilayah
              Desa
            </Link>
            <Link
              href="/potensi"
              className="flex min-h-[43px] items-center justify-center gap-[10px] rounded-[10px] p-[7px] text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:min-h-[44px] max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[27px] leading-none max-[640px]:text-[21px]">♧</span>Potensi
              Desa
            </Link>
          </nav>

          <div className="wly-atas grid grid-cols-[minmax(0,1.55fr)_minmax(300px,0.95fr)] items-stretch gap-[10px] max-[900px]:grid-cols-1 max-[640px]:gap-2">
            <div className="wly-peta contents">
              <PetaWilayah
                namaDesa={desa.namaDesa}
                shapes={shapes}
                projected={projected}
                mapPhoto={mapPhoto}
              />
            </div>

            <aside className="wly-samping grid min-w-0 grid-rows-[1.15fr_0.85fr] gap-[10px] max-[900px]:grid-cols-2 max-[900px]:grid-rows-[auto] max-[640px]:grid-cols-1 max-[640px]:gap-2">
              <div className="wly-info contents">
                <InformasiWilayah
                  profil={profil}
                  jumlahDusun={dusun.length}
                  jumlahRw={rw.length}
                  jumlahRt={rt.length}
                  totalPenduduk={totalResidents}
                  totalKk={totalFamilies}
                />
              </div>
              <div className="wly-batas contents">
                <BatasWilayah rows={boundaryRows} />
              </div>
            </aside>
          </div>

          <div className="wly-bawah mt-[10px] grid grid-cols-[minmax(0,1.55fr)_minmax(300px,0.95fr)] items-stretch gap-[10px] max-[900px]:grid-cols-1 max-[640px]:gap-2">
            <div className="wly-dusun contents">
              <TabelDusun
                namaDesa={desa.namaDesa}
                groups={grouped}
                totalLuas={totalLuas}
                jumlahRt={rt.length}
                totalKk={totalFamilies}
                totalPenduduk={totalResidents}
                pendudukPerDusun={residentsByDusun}
                kkPerDusun={familiesByDusun}
              />
            </div>
            <div className="wly-geo contents">
              <KondisiGeografis
                namaDesa={desa.namaDesa}
                details={geographyDetails}
                mapPhoto={mapPhoto}
              />
            </div>
          </div>

          <div className="wly-dok">
            <UnduhDokumenWilayah dokumen={dokumenWilayah} desaId={desa.id} />
          </div>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
