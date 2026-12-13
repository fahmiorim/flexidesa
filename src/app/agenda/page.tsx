import type { Metadata } from "next";
import Link from "next/link";

import {
  agendaBulan,
  agendaMendatang,
} from "@/features/info-desa/agenda/application/agenda-use-cases";
import {
  bulanAgendaDalamRentang,
  geserBulanAgenda,
} from "@/features/info-desa/agenda/domain/agenda";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { plainText } from "@/lib/plain-text";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../public-site-layout";
import { PublicThemeSurface } from "../public-theme-surface";
import { BULAN, KATEGORI } from "./bagian-agenda";
import { DaftarAgenda } from "./bagian-daftar";
import { KalenderAgenda } from "./bagian-kalender";
import { SampingAgenda } from "./bagian-samping";

export const metadata: Metadata = {
  title: "Agenda Kegiatan",
  description: "Jadwal kegiatan dan agenda pemerintah desa.",
};
export const dynamic = "force-dynamic";
type Props = {
  searchParams: Promise<{
    q?: string;
    bulan?: string;
    tahun?: string;
    hari?: string;
    kategori?: string;
    page?: string;
  }>;
};

function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function AgendaPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const tema = await muatTemaPublik(desa.id);
  const lokasi = locationLabel(desa);
  const now = new Date();
  const currentYear = now.getFullYear();
  const minYear = currentYear - 1,
    maxYear = currentYear + 2;
  const rawMonth = Number(params.bulan),
    rawYear = Number(params.tahun);
  const month =
    Number.isInteger(rawMonth) && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : now.getMonth() + 1;
  const year =
    Number.isInteger(rawYear) && rawYear >= minYear && rawYear <= maxYear ? rawYear : currentYear;
  const query = (params.q ?? "").trim().slice(0, 100);
  const category = (params.kategori ?? "").trim().toLowerCase();
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const rawDay = Number(params.hari);
  const selectedDay =
    Number.isInteger(rawDay) && rawDay >= 1 && rawDay <= daysInMonth ? rawDay : null;
  const rawPage = Number(params.page);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const [monthItems, upcoming] = await Promise.all([
    agendaBulan(desa.id, year, month),
    agendaMendatang(desa.id, 6),
  ]);
  const normalizedQuery = query.toLocaleLowerCase("id-ID");
  const filtered = monthItems.filter(
    (item) =>
      (!category || item.kategori.toLowerCase() === category) &&
      (!normalizedQuery ||
        [item.judul, item.lokasi, item.deskripsi].some((value) =>
          plainText(value).toLocaleLowerCase("id-ID").includes(normalizedQuery),
        )),
  );
  const eventDays = new Set(filtered.map((item) => Number(item.mulai.slice(8, 10))));
  const selectedItems = selectedDay
    ? filtered.filter((item) => Number(item.mulai.slice(8, 10)) === selectedDay)
    : [];
  const previous = geserBulanAgenda({ tahun: year, bulan: month }, -1),
    next = geserBulanAgenda({ tahun: year, bulan: month }, 1);
  const canPrevious = bulanAgendaDalamRentang(previous, minYear, maxYear),
    canNext = bulanAgendaDalamRentang(next, minYear, maxYear);
  const totalPages = Math.max(1, Math.ceil(filtered.length / 4));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * 4, currentPage * 4);
  const categories = [
    ...new Set(monthItems.map((item) => item.kategori.trim().toLowerCase()).filter(Boolean)),
  ].sort();
  const selectedMonth = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
  const firstOffset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const cells: (number | null)[] = [
    ...Array.from({ length: firstOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const href = (overrides: Record<string, string | null>) => {
    const output = new URLSearchParams();
    const values: Record<string, string | null> = {
      bulan: String(month),
      tahun: String(year),
      q: query || null,
      kategori: category || null,
      ...overrides,
    };
    for (const [key, value] of Object.entries(values)) if (value) output.set(key, value);
    return "/agenda?" + output.toString();
  };
  const stats = {
    total: monthItems.length,
    done: monthItems.filter((x) => x.status === "selesai").length,
    ongoing: monthItems.filter((x) => x.status === "berlangsung").length,
    planned: monthItems.filter((x) => x.status === "rencana").length,
  };
  const logoUrl = desa.logo
    ? "/api/publik/media/" +
      [String(desa.id), ...desa.logo.split(/[\\/]/).filter(Boolean)]
        .map(encodeURIComponent)
        .join("/")
    : null;

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={lokasi} logoUrl={logoUrl} activePath="/agenda" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={lokasi}
        activePath="/agenda"
        surface="konten"
      >
        <section className="relative overflow-hidden bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary)_58%,var(--public-accent))] text-white after:absolute after:right-[-3%] after:bottom-[-55px] after:left-[-3%] after:h-[83px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,var(--public-primary),var(--public-accent))] after:content-['']">
          <div className="relative z-[1] mx-auto min-h-[165px] w-[min(1180px,calc(100%-84px))] pt-[15px] pb-[27px] max-[680px]:min-h-[150px] max-[680px]:w-[calc(100%-32px)] max-[680px]:pt-3 max-[680px]:pb-[23px]">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-[9px] text-[11px] text-white/90"
            >
              <Link href="/" className="text-inherit no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/berita" className="text-inherit no-underline">
                Informasi
              </Link>
              <span>›</span>
              <span>Agenda Kegiatan</span>
            </nav>
            <h1 className="mt-3 mb-1 font-(--public-heading-font) text-[32px] leading-[1.1] font-black tracking-[-0.04em] max-[680px]:text-[25px]">
              Agenda Kegiatan Desa
            </h1>
            <p className="m-0 max-w-[390px] text-[13px] leading-[1.5] text-white/95 max-[680px]:max-w-[250px] max-[680px]:text-xs">
              Jadwal, rencana, dan laporan kegiatan Pemerintah {desa.namaDesa ?? "Desa"} untuk
              masyarakat.
            </p>
            <span
              className="absolute top-3 right-[30%] grid h-[118px] w-[140px] rotate-[8deg] place-items-center rounded-[20px] border-[7px] border-solid border-[color-mix(in_srgb,var(--public-primary)_40%,#fff)] bg-[linear-gradient(145deg,var(--public-surface),color-mix(in_srgb,var(--public-primary)_15%,transparent))] text-[75px] text-(--public-primary) shadow-[0_12px_22px_#001d4c66] max-[680px]:top-[65px] max-[680px]:right-[2%] max-[680px]:h-16 max-[680px]:w-[68px] max-[680px]:text-[37px] max-[680px]:opacity-60"
              aria-hidden="true"
            >
              ▦
            </span>
          </div>
        </section>
        <div className="mx-auto w-[min(1180px,calc(100%-36px))] max-[680px]:w-[calc(100%-22px)]">
          <nav
            className="relative z-[2] my-[10px] grid grid-cols-4 gap-1 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[9px] shadow-[0_4px_13px_#24457910] max-[680px]:grid-cols-2"
            aria-label="Navigasi informasi"
          >
            <Link
              href="/berita"
              className="flex min-h-11 items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 text-center text-xs font-black text-(--public-text) no-underline aria-current-page:bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] aria-current-page:text-white"
            >
              ▤　Berita Desa
            </Link>
            <Link
              href="/pengumuman"
              className="flex min-h-11 items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 text-center text-xs font-black text-(--public-text) no-underline aria-current-page:bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] aria-current-page:text-white"
            >
              ⚑　Pengumuman
            </Link>
            <Link
              href="/agenda"
              aria-current="page"
              className="flex min-h-11 items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 text-center text-xs font-black text-(--public-text) no-underline aria-current-page:bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] aria-current-page:text-white"
            >
              ▦　Agenda Kegiatan
            </Link>
            <Link
              href="/laporan-kegiatan"
              className="flex min-h-11 items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-2 text-center text-xs font-black text-(--public-text) no-underline aria-current-page:bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] aria-current-page:text-white"
            >
              ▥　Laporan Kegiatan
            </Link>
          </nav>
          <div
            data-tata={resepTata(tema?.slug).agenda}
            className="agd mt-2.5 mb-[30px] grid grid-cols-[minmax(0,1.85fr)_minmax(275px,0.9fr)] items-start gap-2.5 max-[950px]:grid-cols-1 max-[680px]:gap-2"
          >
            <div className="agd-utama grid min-w-0 gap-2.5">
              <KalenderAgenda
                cells={cells}
                eventDays={eventDays}
                selectedDay={selectedDay}
                selectedItems={selectedItems}
                selectedMonth={selectedMonth}
                month={month}
                tahun={year}
                hariIni={now.getDate()}
                bulanIni={now.getMonth() + 1}
                tahunIni={currentYear}
                canPrevious={canPrevious}
                previous={previous}
                canNext={canNext}
                next={next}
                href={href}
              />
              <form
                className="agd-filter grid grid-cols-[auto_minmax(100px,0.9fr)_minmax(95px,0.7fr)_minmax(85px,0.6fr)_minmax(140px,1.2fr)_auto] items-center gap-[7px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-2.5 shadow-[0_4px_14px_#2445790d] max-[680px]:grid-cols-2"
                action="/agenda"
                method="get"
              >
                <strong className="text-[10px] text-(--public-text) max-[680px]:col-span-full">
                  ⚑　Filter Kegiatan
                </strong>
                <select
                  name="kategori"
                  defaultValue={category}
                  className="h-[35px] w-full min-w-0 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-2 text-[10px] text-(--public-text)"
                >
                  <option value="">Semua Kategori</option>
                  {[...new Set([...KATEGORI, ...categories])].map((x) => (
                    <option key={x} value={x}>
                      {x.charAt(0).toUpperCase() + x.slice(1)}
                    </option>
                  ))}
                </select>
                <select
                  name="bulan"
                  defaultValue={String(month)}
                  className="h-[35px] w-full min-w-0 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-2 text-[10px] text-(--public-text)"
                >
                  {BULAN.map((x, i) => (
                    <option key={x} value={i + 1}>
                      {x}
                    </option>
                  ))}
                </select>
                <select
                  name="tahun"
                  defaultValue={String(year)}
                  className="h-[35px] w-full min-w-0 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-2 text-[10px] text-(--public-text)"
                >
                  {[minYear, currentYear, currentYear + 1, maxYear]
                    .filter((x, i, a) => a.indexOf(x) === i)
                    .map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                </select>
                <input
                  type="search"
                  name="q"
                  placeholder="Cari agenda kegiatan..."
                  defaultValue={query}
                  className="h-[35px] w-full min-w-0 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-2 text-[10px] text-(--public-text) max-[680px]:col-span-full"
                />
                <button
                  type="submit"
                  className="h-[35px] rounded-lg border-0 bg-(--public-primary) px-3 text-[10px] font-extrabold text-white max-[680px]:col-span-full"
                >
                  Cari
                </button>
              </form>
              <DaftarAgenda
                pageItems={pageItems}
                total={filtered.length}
                totalPages={totalPages}
                currentPage={currentPage}
                href={href}
              />
            </div>
            <SampingAgenda stats={stats} selectedMonth={selectedMonth} upcoming={upcoming} />
          </div>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={lokasi} logoUrl={logoUrl} />
    </main>
  );
}
