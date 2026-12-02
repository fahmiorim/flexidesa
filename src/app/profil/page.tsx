import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getStatistikDesa } from "@/features/info-desa/desa/application/statistik-desa";
import {
  daftarAlbumGaleri,
  daftarFotoAlbum,
  daftarPerangkatPublik,
  daftarSliderBeranda,
  profilDesaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import {
  daftarPotensiDesa,
  daftarSaranaPrasarana,
} from "@/features/program-data-desa/potensi-sarana/application/kontrak";
import { formatNumber } from "@/lib/format-tanggal";
import { mediaUrl } from "@/lib/media-url";
import { plainText } from "@/lib/plain-text";
import { resolveTema } from "@/themes/registry";
import type { ThemeProfilData } from "@/themes/types";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Profil Desa",
  description: "Profil, sejarah singkat, dan gambaran umum desa.",
};
export const dynamic = "force-dynamic";

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function ProfilDesaPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [profil, perangkat, statistik, slider, albums, potensi, sarana] = await Promise.all([
    profilDesaPublik(desa.id),
    daftarPerangkatPublik(desa.id),
    getStatistikDesa(desa.id),
    daftarSliderBeranda(desa.id),
    daftarAlbumGaleri(desa.id),
    daftarPotensiDesa(desa.id),
    daftarSaranaPrasarana(desa.id),
  ]);
  const potensiUnggulan = potensi.filter((item) => item.unggulan).slice(0, 3);
  const potensiRingkasan = (potensiUnggulan.length ? potensiUnggulan : potensi).slice(0, 3);
  const populatedAlbums = albums.filter((album) => album.jumlahFoto > 0);
  const photoResults = await Promise.all(
    populatedAlbums.slice(0, 3).map((album) => daftarFotoAlbum(desa.id, album.id)),
  );
  const galleryPhotos = photoResults.flat();
  const location = locationLabel(desa);
  const heroImage =
    mediaUrl(slider[0]?.gambar, desa.id) ??
    (galleryPhotos[0] ? mediaUrl(galleryPhotos[0].gambar, desa.id) : null);
  const officePhoto = mediaUrl(desa.fotoKantor, desa.id);
  const officeImage =
    officePhoto ??
    mediaUrl(slider[1]?.gambar, desa.id) ??
    (galleryPhotos[1] ? mediaUrl(galleryPhotos[1].gambar, desa.id) : null);
  const officeImageAlt = officePhoto
    ? `Foto kantor ${desa.namaDesa ?? "desa"}`
    : `Dokumentasi ${desa.namaDesa ?? "desa"}`;
  const historyImage =
    mediaUrl(slider[2]?.gambar, desa.id) ??
    (galleryPhotos[2] ? mediaUrl(galleryPhotos[2].gambar, desa.id) : null);
  const visi = plainText(profil?.visi, 1800);
  const sejarah = plainText(profil?.sejarah, 1800);
  const misi = (profil?.misi ?? "")
    .split(/\r?\n/)
    .map((item) => plainText(item, 300))
    .filter(Boolean);
  const luasWilayah = profil?.luasWilayah ? Number(profil.luasWilayah) : null;
  const luasWilayahLabel =
    luasWilayah !== null && Number.isFinite(luasWilayah)
      ? `${formatNumber(luasWilayah)} Ha`
      : "Belum tersedia";
  const mapUrl = profil?.koordinat
    ? `https://www.google.com/maps?q=${encodeURIComponent(profil.koordinat)}`
    : null;
  const kepalaDesa = perangkat.find((item) =>
    (item.jabatan ?? "").toLocaleLowerCase("id-ID").includes("kepala desa"),
  );
  const dusun = statistik.perDusun.filter((item) => item.label !== "Belum diisi");
  // Paket tema boleh merender Profil Desa sendiri; data tetap dari use case
  // yang sama sehingga tidak ada field yang hilang.
  const definisiTema = tema ? resolveTema(tema.slug, tema.versi) : null;
  const ProfilTema = definisiTema?.profil ?? null;
  const profilTema: ThemeProfilData | null = ProfilTema
    ? {
        villageName: desa.namaDesa ?? null,
        location,
        heroImageUrl: heroImage,
        tentang: {
          teks:
            plainText(profil?.sambutan, 1800) ||
            `${desa.namaDesa ?? "Desa ini"} berada di wilayah ${location || "yang data wilayahnya belum dilengkapi"}. Informasi gambaran umum desa akan diperbarui oleh pemerintah desa.`,
          kepalaDesaNama: kepalaDesa
            ? [kepalaDesa.gelarDepan, kepalaDesa.nama, kepalaDesa.gelarBelakang]
                .filter(Boolean)
                .join(" ")
            : null,
          kepalaDesaJabatan: kepalaDesa?.jabatan ?? null,
          fotoUrl: officeImage,
          fotoAlt: officeImageAlt,
        },
        fakta: {
          tahunBerdiri: profil?.tahunBerdiri ? String(profil.tahunBerdiri) : "Belum tersedia",
          penduduk: formatNumber(statistik.total),
          keluarga: formatNumber(statistik.keluarga),
          luasWilayah: luasWilayahLabel,
        },
        sejarah: { teks: sejarah, fotoUrl: historyImage },
        visi,
        misi,
        wilayah: {
          kecamatan: desa.namaKecamatan,
          kabupaten: desa.namaKabupaten,
          provinsi: desa.namaPropinsi,
          dusun: dusun.map((item) => item.label),
          mapUrl,
        },
        potensi: potensiRingkasan.map((item) => ({
          judul: item.judul,
          ringkasan: item.ringkasan,
          lokasi: item.lokasi,
        })),
        sarana: sarana.map((item) => ({
          nama: item.nama,
          keterangan: item.keterangan,
          lokasi: item.lokasi,
        })),
        dataUmum: {
          penduduk: formatNumber(statistik.total),
          keluarga: formatNumber(statistik.keluarga),
          dusun: formatNumber(dusun.length),
        },
      }
    : null;

  const sidebar = [
    { href: "#tentang", icon: "▣", label: "Tentang Desa" },
    { href: "#sejarah", icon: "◈", label: "Sejarah Desa" },
    { href: "#visi-misi", icon: "♡", label: "Visi & Misi" },
    { href: "#wilayah", icon: "⌖", label: "Wilayah Desa" },
    { href: "#potensi", icon: "♧", label: "Potensi Desa" },
    { href: "#data-umum", icon: "▧", label: "Data Umum" },
    { href: "#sarana-prasarana", icon: "♧", label: "Sarana & Prasarana" },
  ];

  return (
    <main
      className="site min-h-screen overflow-hidden bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={mediaUrl(desa.logo, desa.id)}
        activePath="/profil"
      />

      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/profil"
        surface="profil"
      >
        {ProfilTema && profilTema ? (
          <ProfilTema {...profilTema} />
        ) : (
          <>
            <section
              className="relative min-h-[168px] rounded-b-3xl bg-[linear-gradient(120deg,var(--public-primary),var(--public-secondary))] bg-cover bg-center text-white max-sm:min-h-[160px] max-sm:rounded-b-[18px]"
              style={
                heroImage
                  ? {
                      backgroundImage: `linear-gradient(90deg,color-mix(in srgb, var(--public-secondary) 95%, transparent) 0%,color-mix(in srgb, var(--public-secondary) 79%, transparent) 44%,color-mix(in srgb, var(--public-secondary) 21%, transparent) 100%),url("${heroImage}")`,
                    }
                  : undefined
              }
            >
              <div className="mx-auto w-[min(1180px,calc(100%-84px))] pt-5 pb-7 max-sm:w-[calc(100%-32px)] max-sm:pt-[17px] max-sm:pb-[30px]">
                <nav
                  className="mb-[9px] flex items-center gap-2.5 text-[11px] text-white/80"
                  aria-label="Breadcrumb"
                >
                  <Link href="/" className="no-underline">
                    Beranda
                  </Link>
                  <span>›</span>
                  <span className="text-white">Profil Desa</span>
                </nav>
                <h1 className="m-0 text-[34px] leading-[1.1] font-black tracking-[-0.04em] max-sm:text-[29px]">
                  Profil Desa
                </h1>
                <p className="mt-2 mb-0 text-sm leading-[1.45] text-white/90 max-sm:text-xs">
                  Sejarah, visi misi, wilayah, potensi, dan kondisi desa.
                </p>
              </div>
            </section>

            <div className="mx-auto w-[min(1180px,calc(100%-60px))] max-sm:w-[calc(100%-24px)]">
              <div className="relative z-[2] -mt-5 grid grid-cols-[206px_minmax(0,1fr)] gap-4 pb-[30px] max-[950px]:grid-cols-[180px_minmax(0,1fr)] max-sm:-mt-[18px] max-sm:grid-cols-1 max-sm:gap-2.5">
                <aside className="sticky top-3 self-start rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px_12px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:relative max-sm:top-auto max-sm:p-[9px]">
                  <h2 className="m-0 mb-3 flex items-center gap-[9px] px-[5px] py-1 text-base font-black max-sm:mb-[7px] max-sm:text-sm">
                    <span className="text-[22px] text-(--public-primary)">▤</span> Profil Desa
                  </h2>
                  <nav
                    aria-label="Navigasi profil desa"
                    className="grid gap-1 max-sm:flex max-sm:gap-[5px] max-sm:overflow-x-auto max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden"
                  >
                    {sidebar.map((item, index) => (
                      <a
                        href={item.href}
                        key={item.href}
                        className={
                          index === 0
                            ? "flex min-h-8 items-center gap-2.5 rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[9px] py-1.5 text-[11px] font-[650] text-(--public-primary) no-underline hover:bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] hover:text-(--public-primary) max-[950px]:text-[10px] max-sm:min-h-11 max-sm:flex-none max-sm:px-3 max-sm:py-1.5 max-sm:text-xs"
                            : "flex min-h-8 items-center gap-2.5 rounded-lg px-[9px] py-1.5 text-[11px] font-[650] text-(--public-text) no-underline hover:bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] hover:text-(--public-primary) max-[950px]:text-[10px] max-sm:min-h-11 max-sm:flex-none max-sm:px-3 max-sm:py-1.5 max-sm:text-xs"
                        }
                      >
                        <span
                          className={
                            index === 0
                              ? "w-4 text-center text-[15px] text-(--public-primary) max-sm:text-[13px]"
                              : "w-4 text-center text-[15px] text-(--public-text) max-sm:text-[13px]"
                          }
                        >
                          {item.icon}
                        </span>
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </aside>

                <div className="grid min-w-0 gap-[14px] max-sm:gap-2.5">
                  <section
                    className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px_15px_12px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                    id="tentang"
                  >
                    <h2 className="m-0 mb-3 text-xl font-black tracking-[-0.035em] max-sm:text-[17px]">
                      Tentang {desa.namaDesa ?? "Desa"}
                    </h2>
                    <div className="grid grid-cols-[1.05fr_1fr] items-center gap-[22px] max-sm:grid-cols-1 max-sm:gap-2">
                      <div className="relative min-h-[164px] overflow-hidden rounded-[13px] bg-[linear-gradient(130deg,color-mix(in_srgb,var(--public-primary)_18%,transparent),color-mix(in_srgb,var(--public-primary)_32%,transparent))] max-sm:min-h-[155px]">
                        {officeImage ? (
                          <Image
                            src={officeImage}
                            alt={officeImageAlt}
                            fill
                            priority
                            unoptimized
                            sizes="(max-width: 700px) 100vw, 40vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="grid min-h-[164px] place-items-center text-xs text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                            Dokumentasi desa belum tersedia
                          </div>
                        )}
                      </div>
                      <div className="relative flex flex-col justify-center self-stretch pt-[7px] pr-[5px] pb-6 after:absolute after:-right-[15px] after:-bottom-3 after:-left-[18px] after:z-0 after:h-16 after:bg-[linear-gradient(145deg,color-mix(in_srgb,var(--public-primary)_12%,transparent),color-mix(in_srgb,var(--public-accent)_12%,transparent))] after:[clip-path:polygon(0_48%,18%_12%,35%_42%,52%_8%,70%_42%,86%_12%,100%_30%,100%_100%,0_100%)] after:content-[''] after:opacity-70 max-sm:px-[2px] max-sm:pt-[5px] max-sm:pb-[18px]">
                        <p className="relative z-[1] m-0 text-[11px] leading-[1.6] text-(--public-text) max-sm:text-xs">
                          {plainText(profil?.sambutan, 1800) ||
                            `${desa.namaDesa ?? "Desa ini"} berada di wilayah ${location || "yang data wilayahnya belum dilengkapi"}. Informasi gambaran umum desa akan diperbarui oleh pemerintah desa.`}
                        </p>
                        {kepalaDesa ? (
                          <small className="relative z-[1] mt-2 text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                            —{" "}
                            {[kepalaDesa.gelarDepan, kepalaDesa.nama, kepalaDesa.gelarBelakang]
                              .filter(Boolean)
                              .join(" ")}
                            , {kepalaDesa.jabatan}
                          </small>
                        ) : null}
                      </div>
                    </div>
                    <div className="mt-[10px] grid grid-cols-4 gap-[9px] max-[950px]:grid-cols-2 max-sm:gap-1.5">
                      <div className="flex min-w-0 items-center gap-[9px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-2 shadow-[0_3px_7px_color-mix(in_srgb,var(--public-text)_4%,transparent)] max-sm:gap-[7px] max-sm:p-[7px]">
                        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[21px] text-(--public-primary) max-sm:h-[34px] max-sm:w-[34px] max-sm:text-[17px]">
                          ▦
                        </span>
                        <span className="grid min-w-0 gap-[3px]">
                          <small className="text-[9px] whitespace-nowrap text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:text-xs">
                            Tahun Berdiri
                          </small>
                          <strong className="text-[15px] leading-[1.1] font-black whitespace-nowrap max-sm:text-xs">
                            {profil?.tahunBerdiri ? String(profil.tahunBerdiri) : "Belum tersedia"}
                          </strong>
                        </span>
                      </div>
                      <div className="flex min-w-0 items-center gap-[9px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-2 shadow-[0_3px_7px_color-mix(in_srgb,var(--public-text)_4%,transparent)] max-sm:gap-[7px] max-sm:p-[7px]">
                        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] text-[21px] text-(--public-accent) max-sm:h-[34px] max-sm:w-[34px] max-sm:text-[17px]">
                          ♙
                        </span>
                        <span className="grid min-w-0 gap-[3px]">
                          <small className="text-[9px] whitespace-nowrap text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:text-xs">
                            Jumlah Penduduk
                          </small>
                          <strong className="text-[15px] leading-[1.1] font-black whitespace-nowrap max-sm:text-xs">
                            {formatNumber(statistik.total)} Jiwa
                          </strong>
                        </span>
                      </div>
                      <div className="flex min-w-0 items-center gap-[9px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-2 shadow-[0_3px_7px_color-mix(in_srgb,var(--public-text)_4%,transparent)] max-sm:gap-[7px] max-sm:p-[7px]">
                        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[21px] text-(--public-secondary) max-sm:h-[34px] max-sm:w-[34px] max-sm:text-[17px]">
                          ⌂
                        </span>
                        <span className="grid min-w-0 gap-[3px]">
                          <small className="text-[9px] whitespace-nowrap text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:text-xs">
                            Jumlah KK
                          </small>
                          <strong className="text-[15px] leading-[1.1] font-black whitespace-nowrap max-sm:text-xs">
                            {formatNumber(statistik.keluarga)} KK
                          </strong>
                        </span>
                      </div>
                      <div className="flex min-w-0 items-center gap-[9px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-2 shadow-[0_3px_7px_color-mix(in_srgb,var(--public-text)_4%,transparent)] max-sm:gap-[7px] max-sm:p-[7px]">
                        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_26%,transparent)] text-[21px] text-(--public-primary) max-sm:h-[34px] max-sm:w-[34px] max-sm:text-[17px]">
                          ◫
                        </span>
                        <span className="grid min-w-0 gap-[3px]">
                          <small className="text-[9px] whitespace-nowrap text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:text-xs">
                            Luas Wilayah
                          </small>
                          <strong className="text-[15px] leading-[1.1] font-black whitespace-nowrap max-sm:text-xs">
                            {luasWilayahLabel}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </section>

                  <div className="grid grid-cols-[1.2fr_0.9fr] items-start gap-[14px] max-[950px]:grid-cols-1 max-sm:gap-2.5">
                    <div className="grid min-w-0 gap-3">
                      <section
                        className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px_15px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                        id="sejarah"
                      >
                        <div className="mb-[10px] flex items-center gap-2.5">
                          <span className="flex-none text-[25px] leading-none text-(--public-primary)">
                            ▣
                          </span>
                          <h2 className="m-0 text-[17px] font-black tracking-[-0.03em] max-sm:text-[15px]">
                            Sejarah Singkat Desa
                          </h2>
                        </div>
                        <div className="grid grid-cols-[1.3fr_0.8fr] items-stretch gap-2 max-sm:grid-cols-1">
                          <div className="flex flex-col items-start">
                            <p className="m-0 mb-[9px] line-clamp-5 overflow-hidden text-[11px] leading-[1.5] text-(--public-text) max-sm:text-xs max-sm:line-clamp-6">
                              {sejarah || "Sejarah desa belum dipublikasikan oleh pemerintah desa."}
                            </p>
                            <Link
                              href="/profil/sejarah"
                              className="inline-flex items-center gap-2.5 rounded-lg border border-(--public-primary) px-3 py-[5px] text-[10px] font-extrabold text-(--public-primary) no-underline"
                            >
                              Selengkapnya <b>→</b>
                            </Link>
                          </div>
                          {historyImage ? (
                            <div className="relative min-h-[118px] overflow-hidden rounded-[10px] [mask-image:linear-gradient(90deg,transparent,#000_28%)] max-sm:min-h-[130px] max-[380px]:[mask-image:none]">
                              <Image
                                src={historyImage}
                                alt="Dokumentasi sejarah desa"
                                fill
                                unoptimized
                                sizes="(max-width: 700px) 100vw, 22vw"
                                className="object-cover grayscale"
                              />
                            </div>
                          ) : null}
                        </div>
                      </section>

                      <section
                        className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px_15px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                        id="wilayah"
                      >
                        <div className="mb-[10px] flex items-center gap-2.5">
                          <span className="flex-none text-[25px] leading-none text-(--public-primary)">
                            ⌖
                          </span>
                          <h2 className="m-0 text-[17px] font-black tracking-[-0.03em] max-sm:text-[15px]">
                            Letak &amp; Wilayah Desa
                          </h2>
                        </div>
                        <p className="m-0 mb-2 text-[10px] leading-[1.5]">
                          Secara administratif, {desa.namaDesa ?? "desa"} berada di{" "}
                          {location || "wilayah administratif yang belum dilengkapi"}.
                        </p>
                        <div className="grid grid-cols-[1.1fr_0.9fr] gap-2 max-sm:grid-cols-1">
                          <div className="overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface)">
                            <strong className="block bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[9px] py-1.5 text-[10px] text-(--public-text)">
                              ⌖　Wilayah Administratif
                            </strong>
                            <div className="grid grid-cols-[38%_62%] gap-1 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-1 text-[9px] max-sm:px-2 max-sm:py-1.5 max-sm:text-xs">
                              <b className="font-extrabold">Kecamatan</b>
                              <span className="[overflow-wrap:anywhere]">
                                {desa.namaKecamatan || "Belum diisi"}
                              </span>
                            </div>
                            <div className="grid grid-cols-[38%_62%] gap-1 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-1 text-[9px] max-sm:px-2 max-sm:py-1.5 max-sm:text-xs">
                              <b className="font-extrabold">Kabupaten</b>
                              <span className="[overflow-wrap:anywhere]">
                                {desa.namaKabupaten || "Belum diisi"}
                              </span>
                            </div>
                            <div className="grid grid-cols-[38%_62%] gap-1 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-1 text-[9px] max-sm:px-2 max-sm:py-1.5 max-sm:text-xs">
                              <b className="font-extrabold">Provinsi</b>
                              <span className="[overflow-wrap:anywhere]">
                                {desa.namaPropinsi || "Belum diisi"}
                              </span>
                            </div>
                            {dusun.slice(0, 4).map((item) => (
                              <div
                                key={item.label}
                                className="grid grid-cols-[38%_62%] gap-1 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-1 text-[9px] max-sm:px-2 max-sm:py-1.5 max-sm:text-xs"
                              >
                                <b className="font-extrabold">Dusun</b>
                                <span className="[overflow-wrap:anywhere]">{item.label}</span>
                              </div>
                            ))}
                          </div>
                          <a
                            className="relative flex min-h-[145px] flex-col items-center justify-center gap-[7px] overflow-hidden rounded-[10px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_8%,transparent),color-mix(in_srgb,var(--public-secondary)_10%,transparent))] text-center text-(--public-accent) no-underline before:absolute before:-inset-[40%] before:rounded-[45%] before:border before:border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] before:rotate-[25deg] before:content-[''] after:absolute after:-inset-[25%] after:rounded-[45%] after:border after:border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] after:rotate-[-28deg] after:content-[''] max-sm:min-h-[150px] max-[380px]:min-h-[125px]"
                            href={mapUrl ?? "/profil#wilayah"}
                            target={mapUrl ? "_blank" : undefined}
                            rel={mapUrl ? "noreferrer" : undefined}
                          >
                            {mapUrl ? (
                              <>
                                <span className="relative z-[1] grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[25px]">
                                  ⌖
                                </span>
                                <strong className="relative z-[1] rounded-[20px] bg-(--public-surface) px-2.5 py-[5px] text-[10px] shadow-[0_3px_8px_color-mix(in_srgb,var(--public-text)_12%,transparent)]">
                                  Lihat lokasi {desa.namaDesa ?? "desa"}
                                </strong>
                                <small className="relative z-[1] text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                                  Buka peta lokasi ↗
                                </small>
                              </>
                            ) : (
                              <>
                                <span className="relative z-[1] grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[25px]">
                                  ⌖
                                </span>
                                <strong className="relative z-[1] rounded-[20px] bg-(--public-surface) px-2.5 py-[5px] text-[10px] shadow-[0_3px_8px_color-mix(in_srgb,var(--public-text)_12%,transparent)]">
                                  Peta belum tersedia
                                </strong>
                                <small className="relative z-[1] text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                                  Koordinat desa belum diatur
                                </small>
                              </>
                            )}
                          </a>
                        </div>
                      </section>
                    </div>

                    <section
                      className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[14px_15px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                      id="visi-misi"
                    >
                      <div className="mb-[10px] flex items-center gap-2.5">
                        <span className="flex-none text-[25px] leading-none text-(--public-primary)">
                          ◎
                        </span>
                        <h2 className="m-0 text-[17px] font-black tracking-[-0.03em] max-sm:text-[15px]">
                          Visi &amp; Misi Desa
                        </h2>
                      </div>
                      <div className="flex gap-2.5 rounded-[13px] border border-[color-mix(in_srgb,var(--public-primary)_30%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-accent)_12%,transparent))] p-[10px_13px]">
                        <span className="font-[Georgia,serif] text-[38px] leading-[0.8] font-black text-(--public-accent)">
                          “
                        </span>
                        <div className="min-w-0">
                          <strong className="text-sm text-(--public-primary)">Visi</strong>
                          <p className="mt-1 mb-0 text-[11px] leading-[1.45] font-[750] text-(--public-text) max-sm:text-xs">
                            {visi || "Visi desa belum dipublikasikan."}
                          </p>
                        </div>
                      </div>
                      <div className="mt-[13px] mb-2 flex items-center gap-[9px]">
                        <span className="text-[22px] text-(--public-primary)">▣</span>
                        <h3 className="m-0 text-base">Misi</h3>
                      </div>
                      {misi.length ? (
                        <ul className="m-0 grid list-none gap-[7px] p-0 pl-[3px]">
                          {misi.map((item, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-[10px] leading-[1.4] max-sm:text-xs"
                            >
                              <span className="-mt-[3px] grid h-[21px] w-[21px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[13px] font-black text-(--public-primary)">
                                ✓
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="my-2 text-[10px] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                          Misi desa belum dipublikasikan.
                        </p>
                      )}
                    </section>
                  </div>

                  <section
                    className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px_15px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                    id="potensi"
                  >
                    <div className="mb-[10px] flex items-center gap-2.5">
                      <span className="flex-none text-[25px] leading-none text-(--public-accent)">
                        ♧
                      </span>
                      <div>
                        <h2 className="m-0 text-[17px] font-black tracking-[-0.03em] max-sm:text-[15px]">
                          Potensi Desa
                        </h2>
                        <p className="mt-[3px] mb-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:text-xs">
                          Potensi unggulan yang menjadi kekuatan pembangunan{" "}
                          {desa.namaDesa ?? "desa"}.
                        </p>
                      </div>
                    </div>
                    {potensiRingkasan.length ? (
                      <>
                        <div className="my-[10px] grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2.5">
                          {potensiRingkasan.map((item) => (
                            <article
                              key={item.id}
                              className="rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-3"
                            >
                              <h3 className="m-0 mb-[5px] text-xs">{item.judul}</h3>
                              {item.ringkasan ? (
                                <p className="m-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                                  {item.ringkasan}
                                </p>
                              ) : null}
                              {item.lokasi ? (
                                <small className="mt-1.5 block text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                                  ⌖ {item.lokasi}
                                </small>
                              ) : null}
                            </article>
                          ))}
                        </div>
                        <Link href="/potensi">Lihat semua potensi →</Link>
                      </>
                    ) : (
                      <div className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_18%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-[15px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:p-3 max-sm:text-xs">
                        Informasi potensi desa belum dipublikasikan.
                      </div>
                    )}
                  </section>

                  <section
                    className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px_15px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                    id="sarana-prasarana"
                  >
                    <div className="mb-[10px] flex items-center gap-2.5">
                      <span className="flex-none text-[25px] leading-none text-(--public-primary)">
                        ▱
                      </span>
                      <div>
                        <h2 className="m-0 text-[17px] font-black tracking-[-0.03em] max-sm:text-[15px]">
                          Sarana &amp; Prasarana Desa
                        </h2>
                        <p className="mt-[3px] mb-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:text-xs">
                          Fasilitas umum dan infrastruktur pendukung pelayanan serta kegiatan
                          masyarakat.
                        </p>
                      </div>
                    </div>
                    {sarana.length ? (
                      <div className="my-[10px] grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2.5">
                        {sarana.map((item) => (
                          <article
                            key={item.id}
                            className="rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-3"
                          >
                            <h3 className="m-0 mb-[5px] text-xs">{item.nama}</h3>
                            {item.keterangan ? (
                              <p className="m-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                                {item.keterangan}
                              </p>
                            ) : null}
                            {item.lokasi ? (
                              <small className="mt-1.5 block text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                                ⌖ {item.lokasi}
                              </small>
                            ) : null}
                          </article>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_18%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-[15px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-sm:p-3 max-sm:text-xs">
                        Data sarana dan prasarana desa belum tersedia untuk ditampilkan.
                      </div>
                    )}
                  </section>
                  <section
                    className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-[13px_15px] shadow-[0_5px_14px_color-mix(in_srgb,var(--public-text)_6%,transparent)] max-sm:p-[11px]"
                    id="data-umum"
                  >
                    <h2 className="m-0 mb-[10px] text-base">Data Umum Desa</h2>
                    <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-[7px] text-[10px]">
                      <span>Jumlah Penduduk</span>
                      <strong className="font-[850]">{formatNumber(statistik.total)} jiwa</strong>
                      <span>Jumlah Kepala Keluarga</span>
                      <strong className="font-[850]">{formatNumber(statistik.keluarga)} KK</strong>
                      <span>Jumlah Dusun Terdata</span>
                      <strong className="font-[850]">{formatNumber(dusun.length)} dusun</strong>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </>
        )}
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={mediaUrl(desa.logo, desa.id)} />
    </main>
  );
}
