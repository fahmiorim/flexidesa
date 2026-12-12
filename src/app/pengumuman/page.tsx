import Link from "next/link";

import { agendaMendatang } from "@/features/info-desa/agenda/application/agenda-use-cases";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  daftarBerita,
  daftarKategoriBerita,
  hitungBeritaPublik,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";

export const dynamic = "force-dynamic";
const ZONA_WAKTU = "Asia/Jakarta";
type Props = { searchParams: Promise<{ q?: string; kategori?: string }> };

function tanggal(value: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: ZONA_WAKTU,
  }).format(value);
}
function tanggalAgenda(value: string) {
  const [yearValue, monthValue, dayValue] = value.split("-").map(Number);
  const year = yearValue ?? 0;
  const month = monthValue ?? 1;
  const day = dayValue ?? 1;
  const date = new Date(Date.UTC(year, month - 1, day));
  return {
    day: new Intl.DateTimeFormat("id-ID", { day: "2-digit", timeZone: "UTC" }).format(date),
    month: new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" }).format(date),
    year,
  };
}
function angka(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

export async function generateMetadata() {
  const desa = await getIdentitasFromRequest();
  return {
    title: "Pengumuman & Agenda",
    description: `Pengumuman resmi dan agenda kegiatan ${desa.namaDesa ?? "desa"}.`,
  };
}

export default async function PengumumanPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const tema = await muatTemaPublik(desa.id);
  const q = (params.q ?? "").trim().slice(0, 100);
  const selectedCategory = (params.kategori ?? "").trim().slice(0, 80);
  const [categories, agenda] = await Promise.all([
    daftarKategoriBerita(desa.id),
    agendaMendatang(desa.id, 3),
  ]);
  const announcementCategory = categories.find((item) => item.slug === "pengumuman");
  const defaultCategory = selectedCategory || announcementCategory?.slug;
  const announcements = defaultCategory
    ? await daftarBerita(desa.id, {
        limit: 60,
        kategoriSlug: defaultCategory,
        cari: q || undefined,
      })
    : await daftarBerita(desa.id, { limit: 60, cari: q || undefined });
  const categoryCounts = await Promise.all(
    categories.map((item) => hitungBeritaPublik(desa.id, item.slug)),
  );
  const counts = new Map(categories.map((item, index) => [item.slug, categoryCounts[index] ?? 0]));
  const shown = announcements;
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const importantLinks = [
    {
      title: "APBDes & Transparansi",
      description: "Rencana dan realisasi anggaran desa",
      href: "/transparansi/apbdes",
      icon: "▤",
      tone: "purple",
    },
    {
      title: "Layanan Surat Online",
      description: "Ajukan surat melalui Area Warga",
      href: "/layanan/surat",
      icon: "▧",
      tone: "blue",
    },
    {
      title: "Data Statistik Desa",
      description: "Data kependudukan dan wilayah",
      href: "/statistik",
      icon: "▥",
      tone: "green",
    },
    {
      title: "Galeri Kegiatan",
      description: "Dokumentasi kegiatan desa",
      href: "/galeri",
      icon: "▧",
      tone: "pink",
    },
  ];
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={logoUrl}
        activePath="/pengumuman"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/pengumuman"
        surface="konten"
      >
        <section className="overflow-hidden bg-[radial-gradient(ellipse_at_78%_22%,color-mix(in_srgb,var(--public-accent)_45%,transparent)_0,transparent_36%),linear-gradient(112deg,color-mix(in_srgb,var(--public-primary)_88%,black),var(--public-primary)_56%,var(--public-accent))] text-white">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-24px)]">
            <nav className="flex gap-[9px] pt-[13px] text-[11px] text-white/85">
              <Link href="/" className="text-white">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/berita" className="text-white">
                Informasi
              </Link>
              <span>›</span>
              <span>Pengumuman & Agenda</span>
            </nav>
            <div className="flex min-h-[174px] items-center justify-between gap-5 max-[640px]:min-h-[160px]">
              <div className="max-w-[650px] pt-[17px] pb-[26px] max-[640px]:max-w-[78%]">
                <span className="inline-block rounded-[20px] border border-white/20 bg-white/20 px-[11px] py-[5px] text-[10px] font-[850] tracking-[0.08em]">
                  PUSAT INFORMASI RESMI
                </span>
                <h1 className="mt-[9px] mb-[7px] font-(--public-heading-font) text-[clamp(30px,4vw,40px)] font-[950] tracking-[-0.045em] max-[640px]:text-[27px]">
                  Pengumuman & Agenda Kegiatan
                </h1>
                <p className="m-0 text-[14px] leading-[1.55] text-white/90 max-[640px]:text-[12px]">
                  Informasi penting dan jadwal kegiatan resmi {desa.namaDesa ?? "desa"}.
                </p>
              </div>
              <div
                className="relative flex h-[150px] w-[260px] flex-none items-center justify-center max-[640px]:w-[110px] max-[640px]:scale-[0.62] max-[640px]:origin-right max-[640px]:-mr-[10px]"
                aria-hidden="true"
              >
                <div className="grid h-[112px] w-[145px] rotate-[-5deg] grid-cols-[repeat(3,1fr)] gap-[7px] rounded-[14px] border-[5px] border-violet-400 bg-white p-4 shadow-[0_12px_25px_rgb(7_28_86/0.25)]">
                  <b className="absolute -top-5 left-3 right-3 h-5 rounded-lg bg-violet-500 text-center text-white">
                    ▦
                  </b>
                  <span className="absolute top-[33px] left-[75px] text-[21px] text-emerald-500">
                    ✓
                  </span>
                  <i className="rounded-[5px] bg-blue-100" />
                  <i className="rounded-[5px] bg-blue-100" />
                  <i className="rounded-[5px] bg-blue-100" />
                  <i className="rounded-[5px] bg-blue-100" />
                  <i className="rounded-[5px] bg-blue-100" />
                  <i className="rounded-[5px] bg-blue-100" />
                </div>
                <div className="absolute right-[15px] bottom-5 grid h-[55px] w-[66px] rotate-[-18deg] place-items-center rounded-[13px] bg-linear-to-br from-amber-300 to-orange-500 text-[35px] text-white">
                  ◀
                </div>
              </div>
            </div>
          </div>
        </section>
        <div
          data-tata={resepTata(tema?.slug).pengumuman}
          className="png mx-auto w-[min(1180px,calc(100%-40px))] pt-[13px] pb-[30px] max-[640px]:w-[calc(100%-24px)]"
        >
          <nav className="png-tab mb-[14px] flex gap-2 rounded-[14px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_4px_14px_rgb(0_0_0/0.05)] max-[640px]:gap-[5px] max-[640px]:p-[6px]">
            <Link
              className="block min-w-[210px] rounded-[10px] bg-[linear-gradient(110deg,var(--public-accent),var(--public-primary))] px-[18px] py-[11px] text-center text-[12px] font-black text-white max-[640px]:min-w-0 max-[640px]:flex-1 max-[640px]:px-[5px] max-[640px]:py-[10px]"
              href="/pengumuman"
            >
              ⚑　Pengumuman
            </Link>
            <Link
              className="block min-w-[210px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[18px] py-[11px] text-center text-[12px] font-black text-(--public-text) max-[640px]:min-w-0 max-[640px]:flex-1 max-[640px]:px-[5px] max-[640px]:py-[10px]"
              href="/agenda"
            >
              ▦　Agenda Kegiatan
            </Link>
          </nav>
          <div className="png-tubuh grid grid-cols-[minmax(0,1.65fr)_minmax(270px,0.75fr)] items-start gap-[14px] max-[900px]:grid-cols-1">
            <div className="png-utama grid gap-[13px]">
              <section className="png-umum rounded-[14px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px] shadow-[0_4px_14px_rgb(0_0_0/0.05)] max-[640px]:p-[11px]">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="m-0 font-(--public-heading-font) text-[18px] font-[950] tracking-[-0.035em] text-(--public-text) max-[640px]:text-[15px]">
                      <span className="text-(--public-accent)">⚑</span> Pengumuman Terbaru
                    </h2>
                    <p className="mt-1 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      Informasi resmi dari Pemerintah {desa.namaDesa ?? "Desa"}.
                    </p>
                  </div>
                  <Link
                    href="/pengumuman"
                    className="flex-none text-[10px] font-black text-(--public-primary)"
                  >
                    Lihat Semua　→
                  </Link>
                </div>
                {shown.length ? (
                  <div className="png-daftar grid gap-2">
                    {shown.slice(0, 3).map((item, index) => (
                      <article
                        className="png-item flex items-center gap-3 rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[11px] max-[640px]:gap-2 max-[640px]:p-2"
                        key={item.id}
                      >
                        <div
                          className={
                            index % 3 === 1
                              ? "png-ikon grid h-[76px] w-[76px] flex-none place-items-center rounded-[14px] bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[31px] font-black text-(--public-secondary) max-[640px]:h-[54px] max-[640px]:w-12 max-[640px]:text-[22px]"
                              : index % 3 === 2
                                ? "png-ikon grid h-[76px] w-[76px] flex-none place-items-center rounded-[14px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[31px] font-black text-(--public-primary) max-[640px]:h-[54px] max-[640px]:w-12 max-[640px]:text-[22px]"
                                : "png-ikon grid h-[76px] w-[76px] flex-none place-items-center rounded-[14px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[31px] font-black text-(--public-accent) max-[640px]:h-[54px] max-[640px]:w-12 max-[640px]:text-[22px]"
                          }
                        >
                          {index === 0 ? "⚑" : index === 1 ? "▤" : "ⓘ"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="m-0 text-[13px] font-[950] leading-[1.4] text-(--public-text) max-[640px]:text-[12px]">
                              <Link href={`/pengumuman/${encodeURIComponent(item.slug)}`}>
                                {item.judul}
                              </Link>
                            </h3>
                            {item.headline ? (
                              <span className="rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] px-2 py-1 text-[8px] font-black text-(--public-accent) max-[640px]:px-[5px] max-[640px]:py-[3px] max-[640px]:text-[7px]">
                                Penting
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 mb-[7px] line-clamp-2 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)] max-[640px]:text-[12px]">
                            {item.ringkasan ||
                              "Buka pengumuman untuk membaca informasi selengkapnya dari pemerintah desa."}
                          </p>
                          <div className="flex flex-wrap gap-[15px] text-[9px] text-[color-mix(in_srgb,var(--public-text)_62%,transparent)] max-[640px]:gap-2 max-[640px]:text-[12px]">
                            <span>▣　{tanggal(item.terbitPada ?? item.createdAt)}</span>
                            <span>◉　{angka(item.hit)} kali dibaca</span>
                          </div>
                        </div>
                        <Link
                          className="grid h-[27px] w-[27px] flex-none place-items-center rounded-full text-[23px] text-(--public-text)"
                          href={`/pengumuman/${encodeURIComponent(item.slug)}`}
                          aria-label={`Baca ${item.judul}`}
                        >
                          ›
                        </Link>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] p-[26px_15px] text-center">
                    <b className="text-[12px]">
                      {q ? "Pengumuman tidak ditemukan" : "Belum ada pengumuman"}
                    </b>
                    <p className="mt-[6px] text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      {q
                        ? "Coba kata kunci lain."
                        : "Pengumuman resmi akan tampil di sini setelah diterbitkan dengan kategori pengumuman."}
                    </p>
                  </div>
                )}
              </section>
              <section className="png-agenda rounded-[14px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px] shadow-[0_4px_14px_rgb(0_0_0/0.05)] max-[640px]:p-[11px]">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="m-0 font-(--public-heading-font) text-[18px] font-[950] tracking-[-0.035em] text-(--public-text) max-[640px]:text-[15px]">
                      <span className="text-(--public-primary)">▦</span> Agenda Kegiatan
                    </h2>
                    <p className="mt-1 text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      Jadwal kegiatan dan program Pemerintah {desa.namaDesa ?? "Desa"}.
                    </p>
                  </div>
                  <Link
                    href="/agenda"
                    className="flex-none text-[10px] font-black text-(--public-primary)"
                  >
                    Lihat Semua　→
                  </Link>
                </div>
                {agenda.length ? (
                  <div className="png-daftar grid gap-2">
                    {agenda.map((item, index) => {
                      const date = tanggalAgenda(item.mulai);
                      return (
                        <article
                          className="png-item flex items-center gap-3 rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[10px] max-[640px]:gap-2 max-[640px]:p-2"
                          key={item.id}
                        >
                          <div className="png-tgl grid h-[78px] w-[76px] flex-none content-center justify-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-(--public-accent) max-[640px]:h-[58px] max-[640px]:w-12">
                            <b className="text-[25px] leading-none max-[640px]:text-[20px]">
                              {date.day}
                            </b>
                            <strong className="text-[12px]">{date.month}</strong>
                            <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] max-[640px]:text-[12px]">
                              {date.year}
                            </small>
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="m-0 mb-[5px] text-[13px] font-[950] text-(--public-text) max-[640px]:text-[12px]">
                              <Link href={`/agenda/${item.id}`}>{item.judul}</Link>
                            </h3>
                            <p className="mb-2 line-clamp-2 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)] max-[640px]:text-[12px]">
                              {item.deskripsi || "Informasi kegiatan resmi pemerintah desa."}
                            </p>
                            <div className="flex flex-wrap gap-[15px] text-[9px] text-[color-mix(in_srgb,var(--public-text)_62%,transparent)] max-[640px]:gap-2 max-[640px]:text-[12px]">
                              <span>
                                ◷　
                                {item.jamMulai
                                  ? item.jamMulai.slice(0, 5).replace(":", ".") +
                                    (item.jamSelesai
                                      ? " – " + item.jamSelesai.slice(0, 5).replace(":", ".")
                                      : "") +
                                    " WIB"
                                  : "Waktu belum ditentukan"}
                              </span>
                              <span>⌖　{item.lokasi || "Lokasi belum ditentukan"}</span>
                            </div>
                          </div>
                          <span className="png-hias grid h-[78px] w-[125px] flex-none place-items-center rounded-[9px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_12%,transparent),color-mix(in_srgb,var(--public-accent)_14%,transparent))] text-[34px] text-(--public-primary) max-[640px]:hidden">
                            {index === 0 ? "▦" : index === 1 ? "♧" : "▤"}
                          </span>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] p-[26px_15px] text-center">
                    <b className="text-[12px]">Belum ada agenda mendatang</b>
                    <p className="mt-[6px] text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      Agenda kegiatan yang telah dipublikasikan akan tampil di sini.
                    </p>
                  </div>
                )}
              </section>
            </div>
            <aside className="png-samping grid gap-3 max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:grid-cols-1">
              <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px] shadow-[0_4px_14px_rgb(0_0_0/0.05)] max-[640px]:p-[11px]">
                <h2 className="mb-3 font-(--public-heading-font) text-[16px] font-[950] text-(--public-text)">
                  ⌕　Cari Informasi
                </h2>
                <form
                  action="/pengumuman"
                  method="get"
                  className="flex overflow-hidden rounded-[9px] border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)]"
                >
                  <input
                    name="q"
                    type="search"
                    defaultValue={q}
                    placeholder="Ketik kata kunci..."
                    aria-label="Cari informasi"
                    className="w-full min-w-0 bg-(--public-surface) px-3 py-[10px] font-[inherit] text-[10px] text-(--public-text) outline-none"
                  />
                  <button
                    type="submit"
                    className="w-[46px] flex-none border-0 bg-[linear-gradient(110deg,var(--public-accent),var(--public-primary))] text-[20px] text-white"
                  >
                    ⌕
                  </button>
                </form>
              </section>
              <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px] shadow-[0_4px_14px_rgb(0_0_0/0.05)] max-[640px]:p-[11px]">
                <h2 className="mb-3 font-(--public-heading-font) text-[16px] font-[950] text-(--public-text)">
                  ▤　Kategori Informasi
                </h2>
                <div className="grid">
                  <Link
                    href="/pengumuman"
                    className={
                      !selectedCategory
                        ? "flex items-center gap-[9px] rounded-lg border-b border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] px-[5px] py-2 text-(--public-accent) last:border-b-0"
                        : "flex items-center gap-[9px] border-b border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[5px] py-2 text-(--public-text) last:border-b-0"
                    }
                  >
                    <span className="w-6 text-center text-[17px] text-(--public-accent)">▤</span>
                    <b className="flex-1 text-[11px]">Semua Informasi</b>
                    <small
                      className={
                        !selectedCategory
                          ? "min-w-[29px] rounded-[14px] bg-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] px-[7px] py-1 text-center text-[9px] text-(--public-accent)"
                          : "min-w-[29px] rounded-[14px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-1 text-center text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]"
                      }
                    >
                      {angka(
                        categories.reduce((sum, item) => sum + (counts.get(item.slug) ?? 0), 0),
                      )}
                    </small>
                  </Link>
                  {categories.map((item, index) => (
                    <Link
                      key={item.id}
                      href={`/pengumuman?kategori=${encodeURIComponent(item.slug)}`}
                      className={
                        selectedCategory === item.slug
                          ? "flex items-center gap-[9px] rounded-lg border-b border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] px-[5px] py-2 text-(--public-accent) last:border-b-0"
                          : "flex items-center gap-[9px] border-b border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[5px] py-2 text-(--public-text) last:border-b-0"
                      }
                    >
                      <span className="w-6 text-center text-[17px] text-(--public-accent)">
                        {["⚑", "▦", "♧", "ⓘ", "•••"][index % 5]}
                      </span>
                      <b className="flex-1 text-[11px]">{item.nama}</b>
                      <small
                        className={
                          selectedCategory === item.slug
                            ? "min-w-[29px] rounded-[14px] bg-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] px-[7px] py-1 text-center text-[9px] text-(--public-accent)"
                            : "min-w-[29px] rounded-[14px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] px-[7px] py-1 text-center text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]"
                        }
                      >
                        {angka(counts.get(item.slug) ?? 0)}
                      </small>
                    </Link>
                  ))}
                </div>
              </section>
              <section className="rounded-[14px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[15px] shadow-[0_4px_14px_rgb(0_0_0/0.05)] max-[640px]:p-[11px] max-[900px]:col-span-full max-[640px]:col-auto">
                <h2 className="mb-3 font-(--public-heading-font) text-[16px] font-[950] text-(--public-text)">
                  ⓘ　Informasi Penting
                </h2>
                <div className="grid gap-[7px]">
                  {importantLinks.map((item) => (
                    <Link
                      href={item.href}
                      key={item.href}
                      className="flex items-center gap-[9px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[9px] text-(--public-text)"
                    >
                      <span
                        className={
                          item.tone === "blue"
                            ? "grid h-[43px] w-[43px] flex-none place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[21px] font-black text-(--public-primary)"
                            : item.tone === "green"
                              ? "grid h-[43px] w-[43px] flex-none place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[21px] font-black text-(--public-secondary)"
                              : item.tone === "pink"
                                ? "grid h-[43px] w-[43px] flex-none place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[21px] font-black text-(--public-accent)"
                                : "grid h-[43px] w-[43px] flex-none place-items-center rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[21px] font-black text-(--public-primary)"
                        }
                      >
                        {item.icon}
                      </span>
                      <div className="grid flex-1 gap-1">
                        <b className="text-[10px]">{item.title}</b>
                        <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                          {item.description}
                        </small>
                      </div>
                      <strong className="text-[20px]">›</strong>
                    </Link>
                  ))}
                </div>
              </section>
            </aside>
          </div>
          <section className="png-ajak mt-[14px] flex items-center gap-4 rounded-[14px] border border-[color-mix(in_srgb,var(--public-accent)_25%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-accent)_14%,transparent),color-mix(in_srgb,var(--public-accent)_6%,transparent)_65%,color-mix(in_srgb,var(--public-accent)_20%,transparent))] p-[18px_22px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:p-[14px]">
            <div className="grid h-[60px] w-[72px] flex-none place-items-center rounded-[12px] bg-white/50 text-[26px] text-(--public-accent) max-[640px]:hidden">
              ▦　♬
            </div>
            <div className="flex-1">
              <h2 className="mb-[5px] font-(--public-heading-font) text-[18px] font-[950] text-(--public-text) max-[640px]:text-[15px]">
                Jangan Lewatkan Informasi Penting Desa!
              </h2>
              <p className="m-0 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                Dapatkan informasi pengumuman dan agenda kegiatan terbaru dari pemerintah desa.
              </p>
            </div>
            <Link
              href="/kontak"
              className="rounded-[24px] bg-[linear-gradient(100deg,var(--public-accent),var(--public-primary))] px-4 py-[11px] text-center text-[10px] font-black text-white max-[640px]:w-full"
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
