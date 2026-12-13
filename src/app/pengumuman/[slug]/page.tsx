import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  agendaBulan,
  agendaMendatang,
} from "@/features/info-desa/agenda/application/agenda-use-cases";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import {
  catatKunjunganBerita,
  daftarBerita,
  detailBerita,
} from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { sanitasiHtml } from "@/lib/sanitize";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";
import { BagikanPengumuman } from "./bagikan-pengumuman";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

function tanggal(value: Date, withTime = false) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit", hour12: false } : {}),
    timeZone: "Asia/Jakarta",
  }).format(value);
}
function jumlah(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

export async function generateMetadata({ params }: Props) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const item = await detailBerita(desa.id, slug);
  if (!item || item.kategoriSlug !== "pengumuman") return { title: "Pengumuman tidak ditemukan" };
  return {
    title: item.judul,
    description: item.ringkasan ?? `Pengumuman resmi dari Pemerintah ${desa.namaDesa ?? "Desa"}.`,
  };
}

export default async function DetailPengumumanPage({ params }: Props) {
  const [{ slug }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const tema = await muatTemaPublik(desa.id);
  const item = await detailBerita(desa.id, slug);
  if (!item || item.kategoriSlug !== "pengumuman") notFound();

  await catatKunjunganBerita(item.id);
  const [all, agenda] = await Promise.all([
    daftarBerita(desa.id, { limit: 30, kategoriSlug: "pengumuman" }),
    agendaMendatang(desa.id, 4),
  ]);
  const others = all.filter((row) => row.id !== item.id).slice(0, 4);
  const date = item.terbitPada ?? item.createdAt;
  const image = mediaUrl(item.gambar, desa.id);
  const document = mediaUrl(item.dokumen, desa.id);
  const logo = mediaUrl(desa.logo, desa.id);
  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthStart = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayOffset = (monthStart.getDay() + 6) % 7;
  const monthAgenda = await agendaBulan(desa.id, year, month + 1);
  const agendaDays = new Set(monthAgenda.map((row) => Number(row.mulai.slice(8, 10))));
  const monthName = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(
    monthStart,
  );
  const calendarCells = [
    ...Array(mondayOffset).fill(0),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  while (calendarCells.length % 7) calendarCells.push(0);

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logo} activePath="/pengumuman" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/pengumuman"
        surface="konten"
      >
        <section className="relative overflow-hidden bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_85%,black),var(--public-primary)_58%,var(--public-secondary))] text-white before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_80%_12%,color-mix(in_srgb,var(--public-accent)_40%,transparent),transparent_34%),linear-gradient(160deg,transparent_57%,var(--public-accent)_57.5%,color-mix(in_srgb,var(--public-accent)_88%,black)_69%,transparent_69.5%)] before:content-[''] after:absolute after:-right-[3%] after:-bottom-[66px] after:-left-[3%] after:h-[90px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_85%,transparent),var(--public-accent))] after:content-['']">
          <div className="relative z-[1] mx-auto min-h-[165px] w-[min(1180px,calc(100%-84px))] pt-[15px] pb-[25px] max-[620px]:min-h-[150px] max-[620px]:w-[calc(100%-32px)] max-[620px]:pt-3 max-[620px]:pb-[22px]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-[9px] text-[11px] text-white/90"
            >
              <Link href="/">Beranda</Link>
              <span>›</span>
              <Link href="/berita">Informasi</Link>
              <span>›</span>
              <Link href="/pengumuman">Pengumuman</Link>
              <span>›</span>
              <span>Detail Pengumuman</span>
            </nav>
            <h1 className="mb-1 mt-3 font-(--public-heading-font) text-[33px] font-[950] leading-[1.1] tracking-[-0.04em] max-[620px]:text-[26px]">
              Pengumuman Desa
            </h1>
            <p className="m-0 max-w-[390px] text-[13px] leading-[1.5] text-white/95 max-[620px]:max-w-[260px] max-[620px]:text-[12px]">
              Informasi resmi, penting, dan terbaru untuk seluruh masyarakat{" "}
              {desa.namaDesa ?? "desa"}.
            </p>
            <div
              className="absolute right-[29%] top-[22px] rotate-[-10deg] text-[104px] drop-shadow-[0_8px_12px_rgb(0_29_75/0.33)] max-[900px]:right-[10%] max-[620px]:right-0 max-[620px]:top-[65px] max-[620px]:text-[62px] max-[620px]:opacity-55"
              aria-hidden="true"
            >
              📣
            </div>
          </div>
        </section>

        <div className="mx-auto w-[min(1180px,calc(100%-36px))] max-[620px]:w-[calc(100%-24px)]">
          <div
            data-tata={resepTata(tema?.slug).detail}
            className="dtl dtl-pengumuman mt-3 mb-[30px] grid grid-cols-[minmax(0,1.8fr)_minmax(285px,0.95fr)] items-start gap-[11px] max-[900px]:grid-cols-1 max-[620px]:gap-2 max-[620px]:mt-[9px]"
          >
            <div className="dtl-utama grid min-w-0 gap-[10px]">
              <article className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_15px_rgb(0_0_0/0.05)] max-[620px]:rounded-[12px] max-[620px]:p-[11px]">
                <Link
                  className="mb-[15px] mt-[1px] inline-flex text-[12px] font-[850] text-(--public-primary)"
                  href="/pengumuman"
                >
                  ←　Kembali ke Daftar Pengumuman
                </Link>
                <span className="inline-flex rounded-lg bg-[linear-gradient(110deg,var(--public-accent),color-mix(in_srgb,var(--public-accent)_75%,black))] px-3 py-[6px] text-[10px] font-[850] text-white">
                  ♧　Pengumuman
                </span>
                <h2 className="mb-3 mt-2 font-(--public-heading-font) text-[26px] font-[950] leading-[1.12] tracking-[-0.04em] text-(--public-text) max-[620px]:text-[21px]">
                  {item.judul}
                </h2>
                <div className="mb-[15px] flex flex-wrap items-center gap-3 text-[11px] text-(--public-text) max-[620px]:gap-[7px] max-[620px]:text-[12px]">
                  <span>▦　{tanggal(date)}</span>
                  <i className="h-[15px] w-px bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)]" />
                  <span>◉　{jumlah(item.hit + 1)} kali dibaca</span>
                  <i className="h-[15px] w-px bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)]" />
                  <span>♙　Pemerintah {desa.namaDesa ?? "Desa"}</span>
                </div>
                {image ? (
                  <div className="relative aspect-[16/7] min-h-[255px] overflow-hidden rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] max-[620px]:aspect-[4/3] max-[620px]:min-h-[190px]">
                    <Image
                      src={image}
                      alt={item.judul}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 65vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative grid aspect-[16/7] min-h-[255px] place-items-center overflow-hidden rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[25px] font-[950] text-(--public-primary)">
                    PENGUMUMAN DESA
                  </div>
                )}
                {item.ringkasan ? (
                  <p className="mt-[15px] mb-[7px] text-[13px] leading-[1.6] text-(--public-text)">
                    {item.ringkasan}
                  </p>
                ) : null}
                <div
                  className="mt-[14px] text-[13px] leading-[1.58] text-(--public-text) [overflow-wrap:anywhere] max-[620px]:text-[12px] [&_p]:mb-[11px] [&_h2]:mb-2 [&_h2]:mt-[18px] [&_h2]:leading-[1.25] [&_h2]:text-(--public-text) [&_h3]:mb-2 [&_h3]:mt-[18px] [&_h3]:leading-[1.25] [&_h3]:text-(--public-text) [&_ul]:pl-[22px] [&_ol]:pl-[22px] [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[9px] [&_a]:text-(--public-primary) [&_a]:underline [&_blockquote]:my-[15px] [&_blockquote]:rounded-[9px] [&_blockquote]:border-l-4 [&_blockquote]:border-(--public-accent) [&_blockquote]:bg-[color-mix(in_srgb,var(--public-accent)_10%,transparent)] [&_blockquote]:px-4 [&_blockquote]:py-[14px]"
                  dangerouslySetInnerHTML={{ __html: sanitasiHtml(item.isi) }}
                />
                <section className="mt-[15px] rounded-[12px] bg-[linear-gradient(120deg,color-mix(in_srgb,var(--public-accent)_10%,transparent),color-mix(in_srgb,var(--public-primary)_6%,transparent))] px-4 py-[13px]">
                  <h3 className="mb-[9px] text-[14px] font-[950] text-(--public-text)">
                    ▦　Informasi Publikasi
                  </h3>
                  <dl className="m-0 grid">
                    <div className="grid grid-cols-[130px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[11px] last:border-b-0 max-[620px]:grid-cols-[105px_1fr] max-[620px]:gap-[7px] max-[620px]:text-[12px]">
                      <dt className="font-[850] text-(--public-text)">Kategori</dt>
                      <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                        {item.kategori ?? "Pengumuman"}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[130px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[11px] last:border-b-0 max-[620px]:grid-cols-[105px_1fr] max-[620px]:gap-[7px] max-[620px]:text-[12px]">
                      <dt className="font-[850] text-(--public-text)">Tanggal Publikasi</dt>
                      <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                        {tanggal(date)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[130px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[11px] last:border-b-0 max-[620px]:grid-cols-[105px_1fr] max-[620px]:gap-[7px] max-[620px]:text-[12px]">
                      <dt className="font-[850] text-(--public-text)">Sumber</dt>
                      <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                        Pemerintah {desa.namaDesa ?? "Desa"}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[130px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[11px] last:border-b-0 max-[620px]:grid-cols-[105px_1fr] max-[620px]:gap-[7px] max-[620px]:text-[12px]">
                      <dt className="font-[850] text-(--public-text)">Status</dt>
                      <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                        <span className="inline-flex items-center rounded-[20px] bg-emerald-100 px-[9px] py-1 text-[10px] font-black text-emerald-700">
                          ✓　Aktif
                        </span>
                      </dd>
                    </div>
                  </dl>
                </section>
                {document ? (
                  <section className="mt-[15px] rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] p-3">
                    <h3 className="mb-[9px] text-[14px] font-[950] text-(--public-text)">
                      ♧　Lampiran Dokumen
                    </h3>
                    <a
                      href={document}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-[11px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] bg-(--public-surface) px-[11px] py-[9px] text-(--public-text) shadow-[0_3px_8px_rgb(0_0_0/0.05)]"
                    >
                      <span className="grid h-10 w-9 flex-none place-items-center rounded-md bg-red-500 text-[10px] font-[950] text-white">
                        PDF
                      </span>
                      <span className="grid min-w-0 flex-1 gap-1">
                        <strong className="overflow-hidden text-[11px] text-ellipsis whitespace-nowrap">
                          {item.judul}
                        </strong>
                        <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                          Dokumen lampiran · Buka / unduh
                        </small>
                      </span>
                      <b className="grid h-[31px] w-[31px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_10%,transparent)] text-[20px] text-(--public-accent)">
                        ↓
                      </b>
                    </a>
                  </section>
                ) : null}
                <BagikanPengumuman title={item.judul} />
              </article>
            </div>

            <aside className="dtl-samping grid min-w-0 gap-[9px] max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[900px]:items-start max-[620px]:grid-cols-1 max-[620px]:gap-2">
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_rgb(0_0_0/0.05)] max-[620px]:rounded-[12px] max-[620px]:p-[11px]">
                <h2 className="mb-[9px] flex items-center gap-[9px] font-(--public-heading-font) text-[15px] font-[950] tracking-[-0.03em] text-(--public-text)">
                  <span className="grid h-[26px] w-[26px] place-items-center text-[23px] text-(--public-accent)">
                    ⓘ
                  </span>{" "}
                  Informasi Pengumuman
                </h2>
                <dl className="m-0 grid">
                  <div className="grid grid-cols-[105px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[10px] last:border-b-0">
                    <dt className="font-[850] text-(--public-text)">Kategori</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                      {item.kategori ?? "Pengumuman"}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[10px] last:border-b-0">
                    <dt className="font-[850] text-(--public-text)">Tanggal Publikasi</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                      {tanggal(date)}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[10px] last:border-b-0">
                    <dt className="font-[850] text-(--public-text)">Sumber</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                      Pemerintah Desa
                    </dd>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[6px] text-[10px] last:border-b-0">
                    <dt className="font-[850] text-(--public-text)">Status</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                      <span className="inline-flex items-center rounded-[20px] bg-emerald-100 px-[9px] py-1 text-[10px] font-black text-emerald-700">
                        ✓　Aktif
                      </span>
                    </dd>
                  </div>
                </dl>
              </section>
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_rgb(0_0_0/0.05)] max-[620px]:rounded-[12px] max-[620px]:p-[11px]">
                <h2 className="mb-[9px] flex items-center gap-[9px] font-(--public-heading-font) text-[15px] font-[950] tracking-[-0.03em] text-(--public-text)">
                  <span className="grid h-[26px] w-[26px] place-items-center text-[23px] text-(--public-accent)">
                    📢
                  </span>{" "}
                  Pengumuman Lainnya
                </h2>
                <div className="grid">
                  {others.length ? (
                    others.map((row) => (
                      <Link
                        key={row.id}
                        href={`/pengumuman/${encodeURIComponent(row.slug)}`}
                        className="grid grid-cols-[82px_minmax(0,1fr)_18px] items-center gap-[9px] border-b border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] py-[7px] text-(--public-text) last:border-b-0 last:pb-0 max-[620px]:grid-cols-[90px_minmax(0,1fr)_18px]"
                      >
                        <span className="relative grid min-h-[60px] place-items-center overflow-hidden rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)]">
                          {mediaUrl(row.gambar, desa.id) ? (
                            <Image
                              src={mediaUrl(row.gambar, desa.id)!}
                              alt=""
                              fill
                              unoptimized
                              sizes="85px"
                              className="object-cover"
                            />
                          ) : (
                            "📄"
                          )}
                        </span>
                        <span className="grid min-w-0 gap-[5px]">
                          <strong className="line-clamp-2 text-[10px] font-black leading-[1.3]">
                            {row.judul}
                          </strong>
                          <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                            ▦　{tanggal(row.terbitPada ?? row.createdAt)}
                          </small>
                        </span>
                        <b className="grid h-[23px] w-[23px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_10%,transparent)] text-[20px] text-(--public-accent)">
                          ›
                        </b>
                      </Link>
                    ))
                  ) : (
                    <p className="p-[15px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      Belum ada pengumuman lainnya.
                    </p>
                  )}
                </div>
              </section>
              <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_15px_rgb(0_0_0/0.05)] max-[620px]:rounded-[12px] max-[620px]:p-[11px]">
                <h2 className="mb-[9px] flex items-center gap-[9px] font-(--public-heading-font) text-[15px] font-[950] tracking-[-0.03em] text-(--public-text)">
                  <span className="grid h-[26px] w-[26px] place-items-center text-[23px] text-(--public-accent)">
                    ▦
                  </span>{" "}
                  Kalender Kegiatan
                </h2>
                <div className="rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_3%,transparent)] p-[9px]">
                  <div className="flex justify-center px-0 pt-[2px] pb-[10px] text-[12px] text-(--public-text)">
                    <strong>{monthName}</strong>
                  </div>
                  <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-[3px] text-center">
                    {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day) => (
                      <span
                        key={day}
                        className="py-[5px] text-[9px] font-black text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-[3px] text-center">
                    {calendarCells.map((day, index) => (
                      <span
                        key={index}
                        className={
                          day && agendaDays.has(day)
                            ? "grid min-h-[27px] place-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[10px] font-[750] text-(--public-accent)"
                            : day === now.getDate()
                              ? "grid min-h-[27px] place-items-center rounded-[7px] bg-(--public-primary) text-[10px] font-[750] text-white"
                              : "grid min-h-[27px] place-items-center rounded-[7px] text-[10px] font-[750] text-(--public-text)"
                        }
                      >
                        {day || ""}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-[9px] grid gap-[7px]">
                  {agenda.length ? (
                    agenda.slice(0, 3).map((row) => (
                      <div
                        key={row.id}
                        className="grid gap-[3px] rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] px-2 py-[7px]"
                      >
                        <strong className="text-[10px] text-(--public-text)">{row.judul}</strong>
                        <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                          {row.mulai} · {row.lokasi ?? "Lokasi belum ditentukan"}
                        </small>
                      </div>
                    ))
                  ) : (
                    <p className="p-[15px] text-center text-[10px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      Belum ada agenda mendatang.
                    </p>
                  )}
                </div>
              </section>
              <section className="rounded-[15px] border border-[color-mix(in_srgb,var(--public-accent)_20%,transparent)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-accent)_12%,transparent),var(--public-surface))] p-4">
                <span className="float-left m-[0_11px_6px_0] grid h-[52px] w-[52px] place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[31px]">
                  🔔
                </span>
                <h2 className="mb-[6px] mt-[3px] font-(--public-heading-font) text-[14px] font-[950] text-(--public-text)">
                  Dapatkan Informasi Terbaru
                </h2>
                <p className="mb-3 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                  Ikuti perkembangan pengumuman, agenda, dan kegiatan desa secara langsung.
                </p>
                <Link
                  href="/pengumuman"
                  className="flex clear-both justify-center rounded-[22px] bg-[linear-gradient(110deg,var(--public-accent),var(--public-primary))] p-[10px] text-center text-[10px] font-black text-white"
                >
                  Lihat Pengumuman Terbaru →
                </Link>
              </section>
            </aside>
          </div>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logo} />
    </main>
  );
}
