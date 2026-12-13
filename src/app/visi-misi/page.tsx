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
import { resepTata } from "@/themes/tata-halaman";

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
    .map((item) => plainText(item))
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

        <div
          data-tata={resepTata(tema?.slug).visiMisi}
          className="vm mx-auto w-[min(1180px,calc(100%_-_40px))] pb-[26px] max-[640px]:w-[calc(100%_-_22px)]"
        >
          <nav
            className="vm-nav relative z-[2] -mt-[1px] mb-3 grid grid-cols-4 gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface)/95 px-[14px] py-[10px] shadow-[0_5px_16px_#183e7914] max-[640px]:mb-[9px] max-[640px]:grid-cols-2 max-[640px]:gap-[5px] max-[640px]:p-[7px]"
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

          <section className="vm-visi rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] p-[14px] px-[15px] max-[640px]:p-[10px]">
            <h2 className="mb-[10px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
              <span className="text-[29px] leading-none text-(--public-accent)">◎</span> Visi Desa{" "}
              {desa.namaDesa ?? ""}
            </h2>
            <div
              className="vm-visi-panel relative flex min-h-[187px] items-center justify-center overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_22%,var(--public-surface)),color-mix(in_srgb,var(--public-secondary)_30%,var(--public-surface)))] bg-cover bg-center p-4 max-[640px]:min-h-[150px]"
              style={
                villagePhoto
                  ? {
                      backgroundImage: `linear-gradient(90deg,color-mix(in srgb, var(--public-surface) 82%, transparent),color-mix(in srgb, var(--public-surface) 62%, transparent)),url("${villagePhoto}")`,
                    }
                  : undefined
              }
            >
              <blockquote className="vm-visi-teks relative z-[1] m-0 max-w-[620px] text-center text-[22px] leading-[1.3] font-black text-(--public-text) max-[640px]:text-[17px]">
                <b
                  aria-hidden="true"
                  className="font-[Georgia,serif] text-[50px] leading-[0.4] text-(--public-accent) align-[-12px] max-[640px]:text-[36px]"
                >
                  “
                </b>
                {visi || (
                  <span className="text-[12px] font-medium text-(--public-text)/70">
                    Visi desa belum dipublikasikan.
                  </span>
                )}
                <i
                  aria-hidden="true"
                  className="mx-auto mt-3 block h-1 w-[65px] rounded-full bg-(--public-primary)"
                />
              </blockquote>
            </div>
          </section>

          <section className="vm-misi rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] p-[14px] px-[15px] max-[640px]:p-[10px]">
            <h2 className="mb-[2px] flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
              <span className="text-[29px] leading-none text-(--public-accent)">⚑</span> Misi Desa{" "}
              {desa.namaDesa ?? ""}
            </h2>
            <p className="mb-[10px] ml-[40px] text-[11.5px] font-semibold text-(--public-text)/75">
              Langkah strategis yang ditempuh untuk mewujudkan visi desa.
            </p>
            {misi.length ? (
              <ol className="vm-misi-ol m-0 grid list-none gap-[7px] p-0">
                {misi.map((item, index) => (
                  <li
                    key={index}
                    className="vm-misi-li grid min-h-[54px] grid-cols-[38px_minmax(0,1fr)] items-center gap-[11px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface)),var(--public-surface))] px-[11px] py-[8px]"
                  >
                    <b className="vm-no grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-[linear-gradient(135deg,var(--public-primary),var(--public-secondary))] text-[14px] font-black text-white">
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    <p className="m-0 text-[13px] leading-[1.45] text-(--public-text)">{item}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[14px] text-[11.5px] leading-[1.5] text-(--public-text)/70">
                Misi desa belum dipublikasikan oleh pemerintah desa.
              </p>
            )}
          </section>

          <section className="vm-makna relative overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] p-[14px] max-[640px]:p-[11px]">
            <h2 className="mb-2 flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
              <span className="text-[29px] leading-none text-(--public-accent)">ⓘ</span> Makna Visi
            </h2>
            <p className="m-0 text-[13.5px] leading-[1.55] text-(--public-text) max-[640px]:text-[12.5px]">
              Visi menjadi gambaran kondisi desa yang ingin diwujudkan bersama. Pernyataan visi di
              atas merupakan arah dan cita-cita pembangunan yang menjadi pedoman dalam pelaksanaan
              misi desa.
            </p>
          </section>

          <section className="vm-tujuan rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] p-[14px] max-[640px]:p-[11px]">
            <h2 className="mb-1 flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
              <span className="text-[29px] leading-none text-(--public-accent)">◎</span> Tujuan
              Pembangunan
            </h2>
            <p className="mb-[9px] text-[11px] leading-[1.35] text-(--public-text)/75">
              Tujuan pembangunan yang ditetapkan pemerintah desa.
            </p>
            {tujuan.length ? (
              <ul className="vm-butir m-0 grid list-none gap-[7px] p-0">
                {tujuan.map((item, index) => (
                  <li
                    key={index}
                    className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-[10px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[11px] py-[9px] text-[12.5px] leading-[1.45]"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[13px] font-black text-(--public-primary)"
                    >
                      ✓
                    </span>
                    <span className="self-center">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[14px] text-[11.5px] leading-[1.5] text-(--public-text)/70">
                Tujuan pembangunan khusus belum dipublikasikan oleh pemerintah desa.
              </p>
            )}
          </section>

          <section className="vm-nilai rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] p-[14px] max-[640px]:p-[11px]">
            <h2 className="mb-1 flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
              <span className="text-[29px] leading-none text-(--public-accent)">◇</span> Nilai-Nilai
              Dasar
            </h2>
            <p className="mb-[9px] text-[11px] leading-[1.35] text-(--public-text)/75">
              Prinsip dasar penyelenggaraan pemerintahan dan pembangunan desa.
            </p>
            {nilai.length ? (
              <ul className="vm-butir m-0 grid list-none gap-[7px] p-0">
                {nilai.map((item, index) => (
                  <li
                    key={index}
                    className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-[10px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[11px] py-[9px] text-[12.5px] leading-[1.45]"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[13px] font-black text-(--public-primary)"
                    >
                      ◇
                    </span>
                    <span className="self-center">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[14px] text-[11.5px] leading-[1.5] text-(--public-text)/70">
                Nilai-nilai dasar resmi belum dipublikasikan oleh pemerintah desa.
              </p>
            )}
          </section>

          <section className="vm-arah grid grid-cols-[40%_minmax(0,1fr)] overflow-hidden rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) shadow-[0_5px_16px_#1c40760e] max-[640px]:grid-cols-1">
            <div
              className="vm-arah-foto min-h-[200px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_40%,var(--public-surface)),color-mix(in_srgb,var(--public-secondary)_50%,var(--public-surface)))] bg-cover bg-center max-[640px]:min-h-[130px]"
              style={panorama ? { backgroundImage: `url("${panorama}")` } : undefined}
              aria-hidden="true"
            />
            <div className="self-center p-[16px] px-[20px] max-[640px]:p-3">
              <h2 className="mb-1 flex items-center gap-[11px] text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[16px]">
                <span className="text-[29px] leading-none text-(--public-accent)">▱</span> Arah
                Kebijakan Pembangunan
              </h2>
              <p className="mb-[10px] text-[12px] leading-[1.45] text-(--public-text)/80">
                Fokus kebijakan pembangunan jangka menengah yang ditetapkan pemerintah desa.
              </p>
              {arah.length ? (
                <ul className="vm-butir m-0 grid list-none gap-[7px] p-0">
                  {arah.map((item, index) => (
                    <li
                      key={index}
                      className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-[10px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[11px] py-[9px] text-[12.5px] leading-[1.45]"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[13px] font-black text-(--public-primary)"
                      >
                        →
                      </span>
                      <span className="self-center">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[14px] text-[11.5px] leading-[1.5] text-(--public-text)/70">
                  Arah kebijakan pembangunan jangka menengah belum dipublikasikan oleh pemerintah
                  desa.
                </p>
              )}
            </div>
          </section>

          <section className="vm-ajak grid min-h-[90px] grid-cols-[minmax(0,1fr)_auto] items-center gap-[15px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(105deg,color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface)),var(--public-surface))] px-[22px] py-4 max-[640px]:grid-cols-1 max-[640px]:px-4">
            <div>
              <h2 className="mb-1 text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[15px]">
                Bersama Wujudkan Desa {desa.namaDesa ?? ""}
              </h2>
              <p className="m-0 text-[12.5px] leading-[1.5] text-(--public-text)/90">
                Dukungan dan partisipasi seluruh warga menjadi kunci tercapainya visi dan misi
                pembangunan desa.
              </p>
            </div>
            <Link
              href="/informasi"
              className="justify-self-start rounded-[30px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-[18px] py-3 text-[12px] font-black whitespace-nowrap text-white no-underline"
            >
              Lihat Informasi Desa →
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
