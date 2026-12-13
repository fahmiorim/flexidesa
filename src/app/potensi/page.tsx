import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarAlbumGaleri,
  daftarFotoAlbum,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { daftarPotensiDesa } from "@/features/program-data-desa/potensi-sarana/application/kontrak";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const metadata: Metadata = {
  title: "Potensi Desa",
  description: "Potensi sumber daya alam, ekonomi, dan budaya desa.",
};
export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<{ kategori?: string }> };

const categories = [
  { id: "pertanian", label: "Pertanian", icon: "♧", color: "green" },
  { id: "perkebunan", label: "Perkebunan", icon: "♣", color: "green" },
  { id: "peternakan", label: "Peternakan", icon: "♧", color: "orange" },
  { id: "perikanan", label: "Perikanan", icon: "♧", color: "blue" },
  { id: "umkm", label: "UMKM", icon: "▤", color: "pink" },
  { id: "wisata", label: "Wisata Desa", icon: "▧", color: "purple" },
] as const;

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}
function categoryName(id: string) {
  return categories.find((item) => item.id === id)?.label ?? id;
}

export default async function PotensiPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const tema = await muatTemaPublik(desa.id);
  const [potensi, albums] = await Promise.all([
    daftarPotensiDesa(desa.id),
    daftarAlbumGaleri(desa.id),
  ]);
  const selected = categories.some((item) => item.id === params.kategori)
    ? params.kategori!
    : (categories.find((item) => potensi.some((p) => p.kategori === item.id && p.unggulan))?.id ??
      categories[0].id);
  const featured = potensi.filter((item) => item.kategori === selected && item.unggulan);
  const selectedItems = featured.length
    ? featured
    : potensi.filter((item) => item.kategori === selected);
  const gallery = (
    await Promise.all(
      albums
        .slice(0, 8)
        .map(async (album) => ({ album, photos: await daftarFotoAlbum(desa.id, album.id) })),
    )
  )
    .flatMap(({ album, photos }) => photos.slice(0, 2).map((photo) => ({ ...photo, album })))
    .slice(0, 6);
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const location = locationLabel(desa);
  const heroImages = potensi.filter((item) => item.gambar).slice(0, 3);

  return (
    <main
      className="min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/profil" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/potensi"
        surface="profil"
      >
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_78%_20%,var(--public-primary)_0,var(--public-secondary)_38%,var(--public-accent)_76%)] text-white after:absolute after:right-[-5%] after:bottom-[-48px] after:left-[-5%] after:h-[100px] after:bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary)_52%,var(--public-accent))] after:[clip-path:ellipse(60%_45%_at_50%_100%)] after:content-['']">
          <div className="relative z-[1] mx-auto min-h-[170px] w-[min(1120px,calc(100%_-_48px))] py-[17px] pb-[26px] max-[620px]:min-h-[155px] max-[620px]:w-[calc(100%_-_30px)]">
            <nav aria-label="Breadcrumb" className="flex items-center gap-[9px] text-[12px]">
              <Link href="/" className="text-white/90 no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/profil" className="text-white/90 no-underline">
                Profil Desa
              </Link>
              <span>›</span>
              <span>Potensi Desa</span>
            </nav>
            <h1 className="mt-[14px] mb-1 text-[34px] leading-[1.1] font-black max-[620px]:text-[27px]">
              Potensi Desa
            </h1>
            <p className="my-[7px] max-w-[370px] text-[14px] leading-[1.5] max-[620px]:max-w-[235px] max-[620px]:text-[12px]">
              Potensi unggulan {desa.namaDesa ?? "desa"}.
            </p>
            <div className="absolute top-[18px] right-[10%] flex -rotate-5 gap-2 max-[850px]:right-[2%] max-[850px]:opacity-80 max-[620px]:top-[50px] max-[620px]:right-[-18%] max-[620px]:scale-[0.75] max-[620px]:opacity-40">
              {heroImages.map((item, index) => {
                const src = mediaUrl(item.gambar, desa.id);
                return src ? (
                  <div
                    key={item.id}
                    className={
                      index === 0
                        ? "relative h-[115px] w-[125px] overflow-hidden rounded-[14px] border-[7px] border-white shadow-[0_7px_18px_#08113e66]"
                        : index === 1
                          ? "relative h-[115px] w-[125px] translate-y-[-5px] rotate-[8deg] overflow-hidden rounded-[14px] border-[7px] border-white shadow-[0_7px_18px_#08113e66]"
                          : "relative h-[115px] w-[125px] translate-y-[15px] rotate-[13deg] overflow-hidden rounded-[14px] border-[7px] border-white shadow-[0_7px_18px_#08113e66]"
                    }
                  >
                    <Image
                      src={src}
                      alt={item.judul}
                      fill
                      sizes="(max-width: 700px) 22vw, 180px"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).potensi}
          className="ptn mx-auto w-[min(1200px,calc(100%_-_40px))] pb-7 max-[620px]:w-[calc(100%_-_20px)]"
        >
          <nav
            className="ptn-nav my-2 mb-[6px] grid grid-cols-4 gap-[3px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-2 shadow-[0_5px_12px_#182d6610] max-[620px]:grid-cols-2"
            aria-label="Navigasi profil desa"
          >
            <Link
              href="/sejarah"
              className="flex min-h-[45px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[14px] font-black text-(--public-text) no-underline max-[620px]:text-[12px]"
            >
              ♧　Sejarah Desa
            </Link>
            <Link
              href="/visi-misi"
              className="flex min-h-[45px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[14px] font-black text-(--public-text) no-underline max-[620px]:text-[12px]"
            >
              ◎　Visi &amp; Misi
            </Link>
            <Link
              href="/wilayah"
              className="flex min-h-[45px] items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[14px] font-black text-(--public-text) no-underline max-[620px]:text-[12px]"
            >
              ⌖　Wilayah Desa
            </Link>
            <span className="flex min-h-[45px] items-center justify-center rounded-[10px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] text-[14px] font-black text-white max-[620px]:text-[12px]">
              ♧　Potensi Desa
            </span>
          </nav>
          <section className="ptn-gambaran my-2 min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_10px_#253b7410] max-[620px]:p-[11px]">
            <div className="mb-[13px] flex items-center gap-3">
              <span className="text-[34px] font-black text-(--public-accent)">♧</span>
              <div>
                <h2 className="m-0 text-[20px] font-black tracking-[-0.04em] text-(--public-text) max-[620px]:text-[16px]">
                  Gambaran Potensi Desa
                </h2>
                <p className="mt-[3px] text-[12px] leading-[1.45] text-(--public-text)/80">
                  Sektor-sektor unggulan yang memiliki nilai ekonomi dan berpotensi dikembangkan di{" "}
                  {desa.namaDesa ?? "desa"}.
                </p>
              </div>
            </div>
            <div className="ptn-kategori grid grid-cols-3 gap-3 max-[620px]:grid-cols-2 max-[620px]:gap-[7px]">
              {categories.map((category) => {
                const items = potensi.filter((item) => item.kategori === category.id);
                const cover = items.find((item) => item.gambar);
                const src = cover ? mediaUrl(cover.gambar, desa.id) : null;
                return (
                  <Link
                    className="ptn-kartu overflow-hidden rounded-[13px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-(--public-surface) text-(--public-text) no-underline shadow-[0_3px_8px_#24375d12]"
                    href={"/potensi?kategori=" + category.id}
                    key={category.id}
                  >
                    <div className="ptn-sampul relative grid h-[95px] place-items-center bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-accent)_14%,transparent))] text-[35px] text-(--public-accent) max-[620px]:h-20">
                      {src ? (
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(max-width: 700px) 45vw, 300px"
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <span>{category.icon}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-[10px] p-2 max-[620px]:gap-[6px] max-[620px]:p-[6px]">
                      <b
                        className={
                          category.color === "green"
                            ? "grid h-[42px] w-[42px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_9%,transparent)] text-[22px] text-[var(--public-secondary)] max-[620px]:h-8 max-[620px]:w-8 max-[620px]:text-[18px]"
                            : category.color === "orange"
                              ? "grid h-[42px] w-[42px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_9%,transparent)] text-[22px] text-[var(--public-accent)] max-[620px]:h-8 max-[620px]:w-8 max-[620px]:text-[18px]"
                              : category.color === "blue"
                                ? "grid h-[42px] w-[42px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_9%,transparent)] text-[22px] text-[var(--public-primary)] max-[620px]:h-8 max-[620px]:w-8 max-[620px]:text-[18px]"
                                : category.color === "pink"
                                  ? "grid h-[42px] w-[42px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_9%,transparent)] text-[22px] text-[color-mix(in_srgb,var(--public-accent)_70%,var(--public-text))] max-[620px]:h-8 max-[620px]:w-8 max-[620px]:text-[18px]"
                                  : "grid h-[42px] w-[42px] flex-none place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_9%,transparent)] text-[22px] text-[color-mix(in_srgb,var(--public-primary)_65%,var(--public-text))] max-[620px]:h-8 max-[620px]:w-8 max-[620px]:text-[18px]"
                        }
                      >
                        {category.icon}
                      </b>
                      <div className="grid min-w-0 gap-[3px]">
                        <strong className="text-[13px] font-black">{category.label}</strong>
                        <small className="text-[10px] text-(--public-text)/70 max-[620px]:text-[12px]">
                          {items.length
                            ? items.length + " potensi dipublikasikan"
                            : "Belum ada data potensi"}
                        </small>
                      </div>
                      <i className="ml-auto grid h-[27px] w-[27px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[17px] not-italic text-(--public-accent) max-[620px]:h-[22px] max-[620px]:w-[22px]">
                        →
                      </i>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
          <div className="ptn-tubuh grid grid-cols-[minmax(0,2fr)_minmax(260px,0.86fr)] gap-3 max-[850px]:grid-cols-1">
            <section className="ptn-unggulan my-2 min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_10px_#253b7410] max-[620px]:p-[11px]">
              <div className="mb-[13px] flex items-center gap-3">
                <span className="text-[34px] font-black text-(--public-accent)">▥</span>
                <div>
                  <h2 className="m-0 text-[20px] font-black tracking-[-0.04em] text-(--public-text) max-[620px]:text-[16px]">
                    Potensi Unggulan Desa
                  </h2>
                  <p className="mt-[3px] text-[12px] leading-[1.45] text-(--public-text)/80">
                    Detail potensi utama {desa.namaDesa ?? "desa"} yang memiliki nilai ekonomi
                    tinggi.
                  </p>
                </div>
              </div>
              <nav
                className="ptn-tab mb-3 grid grid-cols-6 gap-1 max-[620px]:grid-cols-2"
                aria-label="Pilih kategori potensi"
              >
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={"/potensi?kategori=" + category.id}
                    aria-current={selected === category.id ? "page" : undefined}
                    className={
                      selected === category.id
                        ? "flex min-h-[39px] items-center justify-center rounded-[9px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] px-[3px] py-[5px] text-[10px] font-black whitespace-nowrap text-white no-underline max-[620px]:min-h-[44px] max-[620px]:text-[12px]"
                        : "flex min-h-[39px] items-center justify-center rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[3px] py-[5px] text-[10px] font-black whitespace-nowrap text-(--public-text) no-underline max-[620px]:min-h-[44px] max-[620px]:text-[12px]"
                    }
                  >
                    {category.icon}　{category.label}
                  </Link>
                ))}
              </nav>
              {selectedItems.length ? (
                <div className="grid gap-3">
                  {selectedItems.map((item) => {
                    const src = mediaUrl(item.gambar, desa.id);
                    return (
                      <article
                        className="ptn-item grid grid-cols-[minmax(180px,0.85fr)_minmax(0,1.15fr)] items-start gap-[14px] max-[620px]:grid-cols-1"
                        key={item.id}
                      >
                        <div className="relative grid min-h-[190px] place-items-center overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-accent)_14%,transparent))] font-black text-(--public-accent) max-[620px]:min-h-[180px]">
                          {src ? (
                            <Image
                              src={src}
                              alt={item.judul}
                              fill
                              sizes="(max-width: 700px) 90vw, 280px"
                              unoptimized
                              className="object-cover"
                            />
                          ) : (
                            <span>{categoryName(item.kategori)}</span>
                          )}
                        </div>
                        <div>
                          <h3 className="mb-[5px] text-[19px] font-black text-(--public-text) max-[620px]:text-[17px]">
                            {item.judul}
                          </h3>
                          {item.ringkasan ? (
                            <p className="my-1 text-[13px] leading-[1.45] max-[620px]:text-[12px]">
                              {item.ringkasan}
                            </p>
                          ) : null}
                          {item.deskripsi ? (
                            <p className="my-1 text-[13px] leading-[1.45] max-[620px]:text-[12px]">
                              {item.deskripsi}
                            </p>
                          ) : null}
                          {item.lokasi ? (
                            <small className="mt-[7px] block text-[11px] text-(--public-text)/70">
                              ⌖ {item.lokasi}
                            </small>
                          ) : null}
                          {item.indikator.length ? (
                            <div className="mt-[10px] flex flex-wrap gap-[7px]">
                              {item.indikator.map((metric) => (
                                <div
                                  key={metric.id}
                                  className="grid min-w-[85px] gap-[3px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] px-[10px] py-2"
                                >
                                  <strong className="text-[13px] text-(--public-accent)">
                                    {metric.nilai}
                                  </strong>
                                  <span className="text-[10px] text-(--public-text)/70">
                                    {metric.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-[12px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-6 text-center">
                  <strong className="text-[14px]">
                    Data {categoryName(selected)} belum tersedia
                  </strong>
                  <p className="mt-[5px] text-[11px] text-(--public-text)/70">
                    Potensi akan ditampilkan setelah ditambahkan dan dipublikasikan melalui Admin
                    Desa.
                  </p>
                </div>
              )}
            </section>
            <aside className="ptn-data my-2 min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_10px_#253b7410] max-[620px]:p-[11px]">
              <div className="mb-[13px] flex items-center gap-3">
                <span className="text-[34px] font-black text-(--public-accent)">◷</span>
                <div>
                  <h2 className="m-0 text-[20px] font-black tracking-[-0.04em] text-(--public-text) max-[620px]:text-[16px]">
                    Data Potensi Desa
                  </h2>
                  <p className="mt-[3px] text-[12px] leading-[1.45] text-(--public-text)/80">
                    Ringkasan data yang telah dipublikasikan.
                  </p>
                </div>
              </div>
              <div className="grid gap-1">
                {categories.map((category) => {
                  const items = potensi.filter((item) => item.kategori === category.id);
                  const metric = items.flatMap((item) => item.indikator).slice(0, 1)[0];
                  return (
                    <Link
                      href={"/potensi?kategori=" + category.id}
                      key={category.id}
                      className="grid grid-cols-[34px_minmax(0,1fr)_auto] items-center gap-2 rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] p-2 text-(--public-text) no-underline"
                    >
                      <b
                        className={
                          category.color === "green"
                            ? "text-[21px] text-[var(--public-secondary)]"
                            : category.color === "orange"
                              ? "text-[21px] text-[var(--public-accent)]"
                              : category.color === "blue"
                                ? "text-[21px] text-[var(--public-primary)]"
                                : category.color === "pink"
                                  ? "text-[21px] text-[color-mix(in_srgb,var(--public-accent)_70%,var(--public-text))]"
                                  : "text-[21px] text-[color-mix(in_srgb,var(--public-primary)_65%,var(--public-text))]"
                        }
                      >
                        {category.icon}
                      </b>
                      <strong className="text-[12px] font-black">{category.label}</strong>
                      <span className="text-[12px] font-extrabold">
                        {metric ? metric.nilai : items.length ? items.length + " Potensi" : "—"}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </aside>
          </div>
          <section className="ptn-galeri my-2 min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_10px_#253b7410] max-[620px]:p-[11px]">
            <div className="mb-[13px] flex items-center gap-3">
              <span className="text-[34px] font-black text-(--public-accent)">▧</span>
              <div>
                <h2 className="m-0 text-[20px] font-black tracking-[-0.04em] text-(--public-text) max-[620px]:text-[16px]">
                  Galeri Potensi Desa
                </h2>
                <p className="mt-[3px] text-[12px] leading-[1.45] text-(--public-text)/80">
                  Dokumentasi kegiatan dan hasil potensi desa.
                </p>
              </div>
              <Link
                href="/galeri"
                className="ml-auto text-[12px] font-black whitespace-nowrap text-(--public-accent) no-underline"
              >
                Lihat Semua Galeri　→
              </Link>
            </div>
            {gallery.length ? (
              <div className="ptn-galeri-isi grid grid-cols-6 gap-2 max-[850px]:grid-cols-3 max-[620px]:grid-cols-2 max-[620px]:gap-[6px]">
                {gallery.map((item) => {
                  const src = mediaUrl(item.gambar, desa.id);
                  return src ? (
                    <Link
                      href={"/galeri/" + encodeURIComponent(item.album.slug)}
                      key={item.id}
                      className="relative block min-h-[92px] overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] max-[620px]:min-h-[76px]"
                    >
                      <Image
                        src={src}
                        alt={item.judul ?? item.album.nama}
                        fill
                        sizes="(max-width: 700px) 30vw, 180px"
                        unoptimized
                        className="object-cover"
                      />
                    </Link>
                  ) : null;
                })}
              </div>
            ) : (
              <div className="rounded-[12px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-6 text-center">
                <strong className="text-[14px]">Dokumentasi potensi belum tersedia</strong>
                <p className="mt-[5px] text-[11px] text-(--public-text)/70">
                  Foto akan tampil setelah album dan foto dipublikasikan di Galeri Desa.
                </p>
              </div>
            )}
          </section>
          <section className="ptn-ajak mt-[14px] mb-6 grid grid-cols-[120px_minmax(0,1fr)_auto] items-center gap-[14px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_16%,transparent),color-mix(in_srgb,var(--public-primary)_5%,transparent)_55%,color-mix(in_srgb,var(--public-accent)_14%,transparent))] px-[22px] py-[17px] max-[620px]:grid-cols-[50px_minmax(0,1fr)] max-[620px]:gap-2 max-[620px]:p-3">
            <span className="text-center text-[58px] text-(--public-accent) max-[620px]:text-[34px]">
              ↗
            </span>
            <div>
              <h2 className="mb-1 text-[19px] font-black max-[620px]:text-[14px]">
                Mari Kembangkan Potensi Desa Bersama
              </h2>
              <p className="m-0 text-[12px] leading-[1.45]">
                Dukung pemanfaatan potensi lokal untuk meningkatkan ekonomi dan kesejahteraan
                masyarakat {desa.namaDesa ?? "desa"}.
              </p>
            </div>
            <Link
              href="/kontak"
              className="rounded-[24px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary))] px-[18px] py-3 text-[12px] font-black whitespace-nowrap text-white no-underline max-[620px]:col-span-full max-[620px]:flex max-[620px]:min-h-[44px] max-[620px]:items-center max-[620px]:justify-center max-[620px]:text-center max-[620px]:text-[13px]"
            >
              Hubungi Pemerintah Desa　→
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
