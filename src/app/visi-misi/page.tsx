import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarAlbumGaleri,
  daftarFotoAlbum,
  daftarSliderBeranda,
  profilDesaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { plainText } from "@/lib/plain-text";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Visi & Misi",
  description: "Visi dan misi pembangunan desa.",
};
export const dynamic = "force-dynamic";

function splitMisi(value: string | null | undefined): string[] {
  return (value ?? "")
    .split(/\r?\n|<br\s*\/?\s*>|<\/p>/i)
    .map(plainText)
    .filter(Boolean);
}

export default async function VisiMisiPage() {
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const [profil, albums, slides] = await Promise.all([
    profilDesaPublik(desa.id),
    daftarAlbumGaleri(desa.id),
    daftarSliderBeranda(desa.id),
  ]);
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const visi = plainText(profil?.visi);
  const misi = splitMisi(profil?.misi);
  const tujuan = splitMisi(profil?.tujuanPembangunan);
  const nilai = splitMisi(profil?.nilaiDasar);
  const arah = splitMisi(profil?.arahKebijakan);
  const panorama = mediaUrl(slides[0]?.gambar, desa.id);
  const photoAlbums = await Promise.all(
    albums
      .filter((album) => album.jumlahFoto > 0)
      .slice(0, 2)
      .map((album) => daftarFotoAlbum(desa.id, album.id)),
  );
  const villagePhoto =
    photoAlbums
      .flat()
      .map((photo) => mediaUrl(photo.gambar, desa.id))
      .find(Boolean) ?? null;

  return (
    <main
      className="min-h-screen overflow-hidden bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/visi-misi" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/visi-misi"
        surface="profil"
      >
        <section
          className="relative min-h-[166px] overflow-hidden bg-(--public-primary) bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-primary)_95%,transparent)_0%,color-mix(in_srgb,var(--public-primary)_79%,transparent)_48%,color-mix(in_srgb,var(--public-primary)_26%,transparent)_100%),linear-gradient(130deg,var(--public-primary),var(--public-secondary))] bg-cover bg-[center_48%] text-white after:absolute after:-right-[3%] after:-bottom-[73px] after:-left-[3%] after:h-[112px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_72%,transparent),color-mix(in_srgb,var(--public-accent)_81%,transparent))] after:content-[''] max-[640px]:min-h-[165px]"
          style={
            panorama
              ? {
                  backgroundImage: `linear-gradient(90deg,color-mix(in srgb, var(--public-primary) 95%, transparent) 0%,color-mix(in srgb, var(--public-primary) 79%, transparent) 48%,color-mix(in srgb, var(--public-primary) 26%, transparent) 100%),url("${panorama}")`,
                }
              : undefined
          }
        >
          <div className="relative z-[1] m-auto flex min-h-[166px] w-[min(1200px,calc(100%_-_80px))] flex-col items-start py-[15px] pb-5 max-[640px]:min-h-[165px] max-[640px]:w-[calc(100%_-_32px)] max-[640px]:py-3 max-[640px]:pb-[22px]">
            <nav aria-label="Breadcrumb" className="flex gap-[9px] text-[11px] text-white/90">
              <Link href="/" className="text-inherit no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/profil" className="text-inherit no-underline">
                Profil Desa
              </Link>
              <span>›</span>
              <span>Visi &amp; Misi</span>
            </nav>
            <p className="mt-2 text-[9px] font-extrabold tracking-[0.14em] text-white/75">
              ARAH PEMBANGUNAN DESA
            </p>
            <h1 className="mt-1 mb-[5px] text-[32px] leading-[1.1] font-black tracking-[-0.04em] max-[640px]:text-[26px]">
              Visi &amp; Misi Desa
            </h1>
            <p className="m-0 max-w-[360px] text-[13px] leading-[1.45] text-white/95 max-[640px]:max-w-[250px] max-[640px]:text-[12px]">
              Arah dan komitmen pembangunan {desa.namaDesa ?? "desa"}.
            </p>
            <div
              className="absolute top-6 right-[28%] flex h-[118px] w-[230px] -rotate-3 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_10%,transparent))] shadow-[0_9px_24px_#041f5366] max-[900px]:right-[12%] max-[900px]:opacity-90 max-[640px]:top-[68px] max-[640px]:right-0 max-[640px]:h-[75px] max-[640px]:w-[110px] max-[640px]:opacity-45"
              aria-hidden="true"
            >
              <span className="grid h-[112px] w-[112px] place-items-center rounded-full border-[13px] border-(--public-accent) text-[82px] leading-none font-black text-(--public-accent) [text-shadow:2px_3px_var(--public-secondary)] max-[640px]:h-[68px] max-[640px]:w-[68px] max-[640px]:border-8 max-[640px]:text-[50px]">
                ◎
              </span>
              <i className="absolute top-[15px] right-3 grid h-6 w-[76px] place-items-center rounded-md bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[18px] font-black not-italic text-[#08b96c] max-[640px]:top-2 max-[640px]:right-1 max-[640px]:h-[15px] max-[640px]:w-9 max-[640px]:text-[12px]">
                ✓
              </i>
              <i className="absolute top-[47px] right-3 grid h-6 w-[76px] place-items-center rounded-md bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[18px] font-black not-italic text-[#08b96c] max-[640px]:top-[29px] max-[640px]:right-1 max-[640px]:h-[15px] max-[640px]:w-9 max-[640px]:text-[12px]">
                ✓
              </i>
              <i className="absolute top-[79px] right-3 grid h-6 w-[76px] place-items-center rounded-md bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[18px] font-black not-italic text-[#08b96c] max-[640px]:top-[50px] max-[640px]:right-1 max-[640px]:h-[15px] max-[640px]:w-9 max-[640px]:text-[12px]">
                ✓
              </i>
            </div>
          </div>
        </section>

        <div className="mx-auto w-[min(1180px,calc(100%_-_40px))] max-[640px]:w-[calc(100%_-_22px)]">
          <nav
            className="relative z-[2] -mt-[1px] mb-3 grid grid-cols-4 gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface)/95 px-[14px] py-[10px] shadow-[0_5px_16px_#183e7914] max-[640px]:mb-[9px] max-[640px]:grid-cols-2 max-[640px]:gap-[5px] max-[640px]:p-[7px]"
            aria-label="Navigasi profil desa"
          >
            <Link
              href="/sejarah"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[11px] p-[7px] text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[28px] leading-none max-[640px]:text-[21px]">▱</span>Sejarah
              Desa
            </Link>
            <Link
              href="/visi-misi"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[11px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] p-[7px] text-[13px] font-extrabold text-white no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[28px] leading-none max-[640px]:text-[21px]">◎</span>Visi &amp;
              Misi
            </Link>
            <Link
              href="/wilayah"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[11px] p-[7px] text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[28px] leading-none max-[640px]:text-[21px]">⌖</span>Wilayah
              Desa
            </Link>
            <Link
              href="/profil#potensi"
              className="flex min-h-[44px] items-center justify-center gap-[11px] rounded-[11px] p-[7px] text-[13px] font-extrabold text-(--public-text) no-underline max-[640px]:gap-[6px] max-[640px]:text-[12px]"
            >
              <span className="text-[28px] leading-none max-[640px]:text-[21px]">♧</span>Potensi
              Desa
            </Link>
          </nav>

          <div className="grid grid-cols-[minmax(0,1.62fr)_minmax(300px,1fr)] items-stretch gap-[10px] max-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(250px,1fr)] max-[640px]:grid-cols-1 max-[640px]:gap-[9px]">
            <section className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] px-[15px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[10px]">
              <h2 className="mb-[10px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                <span className="text-[29px] leading-none text-(--public-accent)">◎</span> Visi Desa{" "}
                {desa.namaDesa ?? ""}
              </h2>
              <div
                className="relative flex min-h-[187px] items-center justify-end overflow-hidden rounded-[12px] bg-[#8fc8f0] bg-[linear-gradient(90deg,#ffffff08,#ffffff20),linear-gradient(135deg,#7bc4f5,#e6f4ff_55%,#65a84e)] bg-cover bg-[center_54%] bg-no-repeat max-[640px]:min-h-[140px]"
                style={
                  villagePhoto
                    ? {
                        backgroundImage: `linear-gradient(90deg,#ffffff12,#ffffff20),url("${villagePhoto}")`,
                      }
                    : undefined
                }
              >
                <div className="relative z-[1] w-[72%] p-4 px-5 text-center text-[22px] leading-[1.27] font-black italic text-(--public-text) [text-shadow:0_1px_0_#fff] max-[640px]:w-[75%] max-[640px]:p-[10px] max-[640px]:text-[16px]">
                  <b className="font-[Georgia,serif] text-[50px] leading-[0.4] text-(--public-accent) align-[-12px] max-[640px]:text-[36px]">
                    “
                  </b>
                  {visi || (
                    <span className="text-[12px] font-medium not-italic text-(--public-text)/70">
                      Visi desa belum dipublikasikan.
                    </span>
                  )}
                  <i className="mx-auto mt-3 block h-1 w-[65px] -rotate-8 rounded-full bg-(--public-primary)" />
                </div>
              </div>
              <div className="mx-1 mt-[15px] mb-[10px] max-[640px]:mt-3">
                <h2 className="mb-[2px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="text-[29px] leading-none text-(--public-accent)">⚑</span> Misi
                  Desa {desa.namaDesa ?? ""}
                </h2>
                <p className="ml-[42px] text-[11px] font-semibold max-[640px]:ml-9 max-[640px]:text-[12px]">
                  Langkah strategis yang ditempuh untuk mewujudkan visi desa.
                </p>
              </div>
              {misi.length ? (
                <ol className="m-0 grid list-none gap-[7px] p-0 max-[640px]:gap-[6px]">
                  {misi.map((item, index) => (
                    <li
                      key={index}
                      className="grid min-h-[57px] grid-cols-[45px_66px_minmax(0,1fr)] items-center gap-[9px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_10%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent)_58%,color-mix(in_srgb,var(--public-accent)_8%,transparent))] p-[6px] px-[9px] shadow-[0_2px_5px_#253c7710] max-[900px]:grid-cols-[35px_50px_1fr] max-[900px]:gap-[7px] max-[640px]:min-h-[54px] max-[640px]:grid-cols-[32px_43px_1fr] max-[640px]:gap-[7px] max-[640px]:p-[5px]"
                    >
                      <b className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-[linear-gradient(135deg,var(--public-primary),var(--public-secondary))] text-[14px] font-black text-white shadow-[0_3px_7px_#7523e933] max-[640px]:h-[27px] max-[640px]:w-[27px] max-[640px]:text-[12px]">
                        {String(index + 1).padStart(2, "0")}
                      </b>
                      <span
                        className={
                          (index + 1) % 4 === 0
                            ? "grid h-[44px] w-[62px] place-items-center rounded-[12px] bg-[#ffe3f1] text-[35px] leading-none font-black text-[#ed2581] max-[900px]:w-12 max-[640px]:h-[39px] max-[640px]:w-[41px] max-[640px]:text-[27px]"
                            : (index + 1) % 3 === 0
                              ? "grid h-[44px] w-[62px] place-items-center rounded-[12px] bg-[#fff3d9] text-[35px] leading-none font-black text-[#e99a08] max-[900px]:w-12 max-[640px]:h-[39px] max-[640px]:w-[41px] max-[640px]:text-[27px]"
                              : (index + 1) % 2 === 0
                                ? "grid h-[44px] w-[62px] place-items-center rounded-[12px] bg-[#ddf9e7] text-[35px] leading-none font-black text-[#0aa83d] max-[900px]:w-12 max-[640px]:h-[39px] max-[640px]:w-[41px] max-[640px]:text-[27px]"
                                : "grid h-[44px] w-[62px] place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[35px] leading-none font-black text-(--public-accent) max-[900px]:w-12 max-[640px]:h-[39px] max-[640px]:w-[41px] max-[640px]:text-[27px]"
                        }
                        aria-hidden="true"
                      >
                        {["♧", "♢", "⌁", "♙", "❀"][index % 5]}
                      </span>
                      <p className="m-0 text-[12px] leading-[1.4] text-(--public-text)">{item}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[15px] text-[11px] leading-[1.5] text-(--public-text)/70">
                  Misi desa belum dipublikasikan oleh pemerintah desa.
                </div>
              )}
            </section>

            <aside className="grid min-w-0 grid-rows-[1.08fr_1fr_0.92fr] gap-[10px] max-[640px]:grid-rows-[auto] max-[640px]:gap-2">
              <section className="relative min-h-[190px] overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) bg-[linear-gradient(150deg,var(--public-surface)_65%,color-mix(in_srgb,var(--public-primary)_10%,transparent))] p-[14px] shadow-[0_5px_16px_#1c40760e] after:absolute after:-right-5 after:-bottom-[55px] after:left-[30%] after:h-20 after:rotate-[-10deg] after:rounded-[50%] after:bg-[color-mix(in_srgb,var(--public-primary)_33%,transparent)] after:content-[''] max-[640px]:min-h-0 max-[640px]:p-[11px]">
                <h2 className="mb-2 flex items-center gap-[11px] text-[18px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="text-[29px] leading-none text-(--public-accent)">ⓘ</span> Makna
                  Visi
                </h2>
                <p className="m-0 max-w-full text-[14px] leading-[1.48] text-(--public-text) max-[640px]:text-[12px]">
                  Visi menjadi gambaran kondisi desa yang ingin diwujudkan bersama. Pernyataan visi
                  di atas merupakan arah dan cita-cita pembangunan yang menjadi pedoman dalam
                  pelaksanaan misi desa.
                </p>
              </section>
              <section className="overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[11px]">
                <h2 className="mb-2 flex items-center gap-[11px] text-[18px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="text-[29px] leading-none text-(--public-accent)">◎</span> Tujuan
                  Pembangunan
                </h2>
                <p className="m-0 mb-2 text-[10px] leading-[1.35] text-(--public-text) max-[640px]:text-[12px]">
                  Tujuan pembangunan yang ditetapkan pemerintah desa.
                </p>
                {tujuan.length ? (
                  <ul className="m-0 grid list-none gap-[7px] p-0 max-[640px]:gap-[6px]">
                    {tujuan.map((item, index) => (
                      <li
                        key={index}
                        className="grid min-h-[57px] grid-cols-[45px_66px_minmax(0,1fr)] items-center gap-[9px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_10%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent)_58%,color-mix(in_srgb,var(--public-accent)_8%,transparent))] p-[6px] px-[9px] shadow-[0_2px_5px_#253c7710] max-[900px]:grid-cols-[35px_50px_1fr] max-[900px]:gap-[7px] max-[640px]:min-h-[54px] max-[640px]:grid-cols-[32px_43px_1fr] max-[640px]:gap-[7px] max-[640px]:p-[5px]"
                      >
                        <span>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-[10px] rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[15px] text-[11px] leading-[1.5] text-(--public-text)/70">
                    Tujuan pembangunan khusus belum ditampilkan. Lihat butir misi di sebelah kiri
                    sebagai langkah strategis yang telah dipublikasikan desa.
                  </div>
                )}
              </section>
              <section className="overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_5px_16px_#1c40760e] max-[640px]:p-[11px]">
                <h2 className="mb-2 flex items-center gap-[11px] text-[18px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                  <span className="text-[29px] leading-none text-(--public-accent)">◇</span>{" "}
                  Nilai-Nilai Dasar
                </h2>
                <p className="m-0 mb-2 text-[10px] leading-[1.35] text-(--public-text) max-[640px]:text-[12px]">
                  Prinsip dasar penyelenggaraan pemerintahan dan pembangunan desa.
                </p>
                {nilai.length ? (
                  <ul className="m-0 grid list-none gap-[7px] p-0 max-[640px]:gap-[6px]">
                    {nilai.map((item, index) => (
                      <li
                        key={index}
                        className="grid min-h-[57px] grid-cols-[45px_66px_minmax(0,1fr)] items-center gap-[9px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_10%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent)_58%,color-mix(in_srgb,var(--public-accent)_8%,transparent))] p-[6px] px-[9px] shadow-[0_2px_5px_#253c7710] max-[900px]:grid-cols-[35px_50px_1fr] max-[900px]:gap-[7px] max-[640px]:min-h-[54px] max-[640px]:grid-cols-[32px_43px_1fr] max-[640px]:gap-[7px] max-[640px]:p-[5px]"
                      >
                        <span>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex min-h-[76px] items-center justify-center gap-3 rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_8%,transparent),color-mix(in_srgb,var(--public-accent)_8%,transparent))] text-left max-[640px]:min-h-[60px]">
                    <span
                      aria-hidden="true"
                      className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[29px] text-(--public-accent)"
                    >
                      ◇
                    </span>
                    <p className="m-0 text-[11px] leading-[1.45] text-(--public-text)/70">
                      Nilai-nilai dasar resmi belum dipublikasikan oleh pemerintah desa.
                    </p>
                  </div>
                )}
              </section>
            </aside>
          </div>

          <section className="mt-[11px] grid min-h-[218px] grid-cols-[44%_minmax(0,1fr)] overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] max-[640px]:mt-[9px] max-[640px]:min-h-0 max-[640px]:grid-cols-1">
            <div
              className="min-h-[218px] bg-[#8bc7e7] bg-[linear-gradient(0deg,#073b5422,#073b5400),linear-gradient(135deg,#8fc8ef,#3f9d55)] bg-cover bg-center bg-no-repeat [clip-path:polygon(0_0,100%_0,89%_100%,0_100%)] max-[640px]:min-h-[135px] max-[640px]:[clip-path:none]"
              style={panorama ? { backgroundImage: `url("${panorama}")` } : undefined}
            />
            <div className="self-center py-[18px] pr-[22px] pl-[5px] max-[640px]:p-3">
              <h2 className="mb-[5px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                <span className="text-[29px] leading-none text-(--public-accent)">▱</span> Arah
                Kebijakan Pembangunan
              </h2>
              <p className="mb-[10px] text-[12px] leading-[1.45]">
                Fokus kebijakan pembangunan jangka menengah yang ditetapkan pemerintah desa.
              </p>
              {arah.length ? (
                <ul className="m-0 grid list-none gap-[7px] p-0 max-[640px]:gap-[6px]">
                  {arah.map((item, index) => (
                    <li
                      key={index}
                      className="grid min-h-[57px] grid-cols-[45px_66px_minmax(0,1fr)] items-center gap-[9px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_10%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent)_58%,color-mix(in_srgb,var(--public-accent)_8%,transparent))] p-[6px] px-[9px] shadow-[0_2px_5px_#253c7710] max-[900px]:grid-cols-[35px_50px_1fr] max-[900px]:gap-[7px] max-[640px]:min-h-[54px] max-[640px]:grid-cols-[32px_43px_1fr] max-[640px]:gap-[7px] max-[640px]:p-[5px]"
                    >
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex min-h-[48px] items-center gap-3 rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] px-3 py-[9px]">
                  <span
                    aria-hidden="true"
                    className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[22px] text-(--public-accent)"
                  >
                    ▱
                  </span>
                  <p className="m-0 text-[11px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-[12px]">
                    Arah kebijakan pembangunan jangka menengah belum dipublikasikan oleh pemerintah
                    desa.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="my-3 mb-[26px] grid min-h-[96px] grid-cols-[125px_minmax(0,1fr)_auto] items-center gap-[15px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(105deg,color-mix(in_srgb,var(--public-primary)_16%,transparent),color-mix(in_srgb,var(--public-primary)_5%,transparent)_54%,color-mix(in_srgb,var(--public-accent)_14%,transparent))] px-[18px] py-[13px] shadow-[0_5px_14px_#3e2a8510] max-[900px]:grid-cols-[80px_1fr] max-[640px]:my-[9px] max-[640px]:mb-[18px] max-[640px]:min-h-0 max-[640px]:grid-cols-[52px_1fr] max-[640px]:gap-[9px] max-[640px]:p-[10px]">
            <div
              className="relative grid h-[78px] w-[95px] place-items-center rounded-full border-[10px] border-(--public-accent) bg-(--public-primary) text-[66px] leading-none font-black text-white shadow-[inset_0_0_0_8px_var(--public-surface)] [text-shadow:2px_2px_var(--public-secondary)] max-[640px]:h-[47px] max-[640px]:w-[47px] max-[640px]:border-[6px] max-[640px]:text-[37px]"
              aria-hidden="true"
            >
              ◎
              <b className="absolute -top-[13px] -right-[10px] -rotate-[30deg] text-[32px] text-[#f52c53] max-[640px]:text-[20px]">
                ➤
              </b>
            </div>
            <div>
              <h2 className="mb-1 text-[20px] font-black tracking-[-0.035em] max-[640px]:text-[14px]">
                Bersama Wujudkan Desa {desa.namaDesa ?? ""}
              </h2>
              <p className="m-0 text-[12px] leading-[1.5] text-(--public-text)/90">
                Dukungan dan partisipasi seluruh warga menjadi kunci tercapainya visi dan misi
                pembangunan desa.
              </p>
            </div>
            <Link
              href="/informasi"
              className="rounded-[30px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-[18px] py-3 text-[11px] font-black whitespace-nowrap text-white no-underline max-[900px]:col-start-2 max-[900px]:justify-self-start max-[640px]:px-3 max-[640px]:py-[9px] max-[640px]:text-[12px]"
            >
              Lihat Informasi Desa　→
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
