import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { urlMediaDesa } from "@/features/info-desa/publik/application/media-url";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { ringkasanIdmPublik } from "@/features/program-data-desa/idm/application/idm-use-cases";
import {
  formatSkor,
  formatSkorRujukan,
  hitungRekapIdm,
  hitungRekapSdgs,
  IDM_DIMENSI,
  SDGS_GOALS,
} from "@/features/program-data-desa/idm/domain/idm";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";

export const metadata: Metadata = {
  title: "Status Desa",
  description: "Status IDM dan capaian SDGs Desa.",
};
export const dynamic = "force-dynamic";

function lebar(skor: number | null): number {
  if (skor === null) return 0;
  return Math.min(100, Math.max(0, skor * 100));
}

function lokasi(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export default async function StatusDesaPublikPage({
  searchParams,
}: {
  searchParams: Promise<{ tahun?: string }>;
}) {
  const params = await searchParams;
  const tahunDiminta = Number.parseInt(params.tahun ?? "", 10);
  const desa = await getIdentitasFromRequest();
  const tema = await muatTemaPublik(desa.id);
  const { tahun, tahunTersedia, indikator, sdgs, ringkasan } = await ringkasanIdmPublik(
    desa.id,
    Number.isInteger(tahunDiminta) ? tahunDiminta : undefined,
  );

  const rekap = hitungRekapIdm(indikator);
  const rekapSdgs = hitungRekapSdgs(sdgs);
  const sdgsPerGoal = new Map(sdgs.map((row) => [row.goal, row]));
  const skorMinimal = ringkasan?.skorMinimal ? Number(ringkasan.skorMinimal) : null;
  const logoUrl = urlMediaDesa(desa.logo, desa.id);
  const alamat = lokasi(desa);
  const adaData = indikator.length > 0 || sdgs.length > 0;
  const diperbarui = ringkasan?.disinkronkanPada
    ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(ringkasan.disinkronkanPada)
    : null;

  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        activePath="/desa/status-des"
        desa={desa}
        location={alamat}
        logoUrl={logoUrl}
      />

      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={alamat}
        activePath="/desa/status-des"
        surface="data"
      >
        <section className="bg-[radial-gradient(circle_at_88%_12%,color-mix(in_srgb,white_28%,transparent),transparent_34%),linear-gradient(135deg,var(--public-primary)_0%,var(--public-secondary)_48%,var(--public-accent)_100%)] py-[34px] pb-[42px] text-white max-[700px]:py-6 max-[700px]:pb-8">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[min(100%-28px,1180px)]">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-[7px] text-[12px] text-white/70"
            >
              <Link href="/" className="text-inherit no-underline hover:text-white hover:underline">
                Beranda
              </Link>
              <span>›</span>
              <span>Transparansi</span>
              <span>›</span>
              <span>Status Desa</span>
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-6 max-[700px]:items-start">
              <div>
                <span className="mb-2 inline-block text-[11px] font-extrabold tracking-[0.14em] text-white/85">
                  STATUS PEMBANGUNAN DESA
                </span>
                <h1 className="m-0 text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.02em]">
                  Status Desa {tahun}
                </h1>
                <p className="mt-3 max-w-[620px] text-[14px] leading-[1.65] text-white/80">
                  Kemajuan desa menurut IDM dan 18 tujuan SDGs.
                </p>
              </div>
              <div
                aria-hidden
                className="grid min-w-[190px] rounded-[18px] border border-white/25 bg-white/10 px-[22px] py-[18px] backdrop-blur-[8px] max-[700px]:w-full"
              >
                <small className="text-[10px] font-extrabold tracking-[0.12em] text-white/75">
                  SKOR IDM
                </small>
                <strong className="my-[2px] text-[42px] leading-[1.05]">
                  {formatSkor(rekap.skor)}
                </strong>
                <span className="text-[12px] font-bold text-white/90">
                  {rekap.status ?? "Belum dinilai"}
                </span>
              </div>
            </div>
            {tahunTersedia.length > 1 ? (
              <nav
                aria-label="Pilih tahun status desa"
                className="mt-[22px] flex flex-wrap gap-[6px]"
              >
                {tahunTersedia.map((item) => (
                  <Link
                    aria-current={item === tahun ? "page" : undefined}
                    className={
                      item === tahun
                        ? "rounded-full border border-white bg-white px-[14px] py-[7px] text-[12px] font-bold text-(--public-primary) no-underline"
                        : "rounded-full border border-white/30 px-[14px] py-[7px] text-[12px] font-bold text-white no-underline hover:bg-white/10"
                    }
                    href={`/desa/status-des?tahun=${item}`}
                    key={item}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>
        </section>

        <div
          data-tata={resepTata(tema?.slug).statusIdm}
          className="sid mx-auto grid w-[min(1180px,calc(100%-40px))] gap-4 py-6 pb-[54px] max-[700px]:w-[min(100%-28px,1180px)]"
        >
          <section
            aria-label="Ringkasan status"
            className="sid-angka grid grid-cols-[1.2fr_repeat(4,minmax(0,1fr))] gap-[10px] max-[1000px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[700px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[480px]:grid-cols-[minmax(0,1fr)]"
          >
            <article className="flex flex-col gap-[2px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_35%,transparent)] bg-[linear-gradient(140deg,color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))_0%,var(--public-surface)_72%)] bg-(--public-surface) px-[18px] py-4 shadow-[0_14px_34px_-32px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Skor IDM
              </span>
              <strong className="text-[27px] leading-[1.15] text-(--public-primary)">
                {formatSkor(rekap.skor)}
              </strong>
              <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                {rekap.status ?? "Belum dinilai"}
              </small>
              <div
                aria-hidden
                className="mt-2 h-[6px] overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)]"
              >
                <i
                  style={{ width: `${lebar(rekap.skor)}%` }}
                  className="block h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--public-primary),var(--public-accent))]"
                />
              </div>
            </article>
            <article className="flex flex-col gap-[2px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_14px_34px_-32px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Status IDM
              </span>
              <strong className="text-[18px] leading-[1.25] text-(--public-text)">
                {rekap.status ?? "—"}
              </strong>
              <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Klasifikasi skor tiga dimensi
              </small>
            </article>
            <article className="flex flex-col gap-[2px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_14px_34px_-32px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Skor minimal
              </span>
              <strong className="text-[27px] leading-[1.15] text-(--public-text)">
                {formatSkorRujukan(skorMinimal)}
              </strong>
              <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Menuju target status
              </small>
            </article>
            <article className="flex flex-col gap-[2px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_14px_34px_-32px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Target status
              </span>
              <strong className="text-[18px] leading-[1.25] text-(--public-text)">
                {ringkasan?.targetStatus ?? "—"}
              </strong>
              <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                {diperbarui ? `Data ${diperbarui}` : "Dari API Kemendesa"}
              </small>
            </article>
            <article className="flex flex-col gap-[2px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_14px_34px_-32px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Skor SDGs
              </span>
              <strong className="text-[27px] leading-[1.15] text-(--public-text)">
                {formatSkor(rekapSdgs.skor)}
              </strong>
              <small className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                {rekapSdgs.predikat ?? "Belum dinilai"} · {rekapSdgs.jumlahTerisi}/18 tujuan
              </small>
            </article>
          </section>

          <section className="sid-lokasi grid grid-cols-[repeat(5,minmax(0,1fr))] gap-2 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-3 max-[1000px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[700px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[480px]:grid-cols-[minmax(0,1fr)]">
            <div className="grid min-w-0 gap-[2px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[10px] py-2">
              <small className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Provinsi
              </small>
              <strong className="overflow-hidden text-[12px] text-ellipsis whitespace-nowrap text-(--public-text)">
                {desa.namaPropinsi ?? "—"}
              </strong>
            </div>
            <div className="grid min-w-0 gap-[2px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[10px] py-2">
              <small className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Kabupaten/Kota
              </small>
              <strong className="overflow-hidden text-[12px] text-ellipsis whitespace-nowrap text-(--public-text)">
                {desa.namaKabupaten ?? "—"}
              </strong>
            </div>
            <div className="grid min-w-0 gap-[2px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[10px] py-2">
              <small className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Kecamatan
              </small>
              <strong className="overflow-hidden text-[12px] text-ellipsis whitespace-nowrap text-(--public-text)">
                {desa.namaKecamatan ?? "—"}
              </strong>
            </div>
            <div className="grid min-w-0 gap-[2px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[10px] py-2">
              <small className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Desa
              </small>
              <strong className="overflow-hidden text-[12px] text-ellipsis whitespace-nowrap text-(--public-text)">
                {desa.namaDesa ?? "—"}
              </strong>
            </div>
            <div className="grid min-w-0 gap-[2px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-[10px] py-2">
              <small className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Indikator IDM
              </small>
              <strong className="overflow-hidden text-[12px] text-ellipsis whitespace-nowrap text-(--public-text)">
                {rekap.jumlahIndikator} terisi
              </strong>
            </div>
          </section>

          {adaData ? null : (
            <section className="sid-kosong rounded-(--public-radius) border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-(--public-surface) p-7 text-center">
              <h2 className="m-0 text-[18px]">Data status desa belum tersedia</h2>
              <p className="mx-auto mt-2 max-w-[620px] text-[13px] leading-[1.6] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                Pemerintah desa belum mengisi indikator IDM atau capaian SDGs untuk tahun ini. Data
                akan tampil otomatis setelah diisi pada administrasi desa.
              </p>
            </section>
          )}

          <section className="sid-idm rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-5 shadow-[0_18px_40px_-40px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-[10px]">
              <div>
                <h2 className="m-0 text-[18px] text-(--public-text)">Tiga Dimensi IDM</h2>
                <p className="mt-1 text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Indeks Ketahanan Sosial, Ekonomi, dan Lingkungan pada tahun {tahun}.
                </p>
              </div>
              <span className="rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[11px] py-1 text-[11px] font-bold text-(--public-primary)">
                {rekap.jumlahIndikator} indikator
              </span>
            </div>
            <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px] max-[1000px]:grid-cols-[minmax(0,1fr)]">
              {IDM_DIMENSI.map((item) => {
                const dimensi = rekap.dimensi.find((row) => row.id === item.id);
                return (
                  <article
                    className="grid gap-1 rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] p-4"
                    key={item.id}
                  >
                    <span className="text-[11px] font-extrabold tracking-[0.08em] text-(--public-primary)">
                      {item.kode}
                    </span>
                    <strong className="text-[26px] leading-[1.1]">
                      {formatSkor(dimensi?.skor ?? null)}
                    </strong>
                    <p className="m-0 min-h-[32px] text-[12px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                      {item.label}
                    </p>
                    <div
                      aria-hidden
                      className="mt-2 h-[6px] overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)]"
                    >
                      <i
                        style={{ width: `${lebar(dimensi?.skor ?? null)}%` }}
                        className="block h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--public-primary),var(--public-accent))]"
                      />
                    </div>
                    <small className="text-[10.5px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      {dimensi?.jumlahIndikator ?? 0} indikator
                    </small>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="sid-sdgs rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-5 shadow-[0_18px_40px_-40px_color-mix(in_srgb,var(--public-primary)_35%,transparent)]">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-[10px]">
              <div>
                <h2 className="m-0 text-[18px] text-(--public-text)">Capaian 18 Tujuan SDGs</h2>
                <p className="mt-1 text-[12px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Nilai capaian tiap tujuan pembangunan berkelanjutan desa.
                </p>
              </div>
              <span className="rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[11px] py-1 text-[11px] font-bold text-(--public-primary)">
                Rata-rata {formatSkor(rekapSdgs.skor)} · {rekapSdgs.predikat ?? "Belum dinilai"}
              </span>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(215px,1fr))] gap-2 max-[480px]:grid-cols-[minmax(0,1fr)]">
              {SDGS_GOALS.map((goal) => {
                const row = sdgsPerGoal.get(goal.nomor);
                return (
                  <article
                    className={
                      row
                        ? "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[10px] gap-y-[3px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-(--public-surface) px-3 py-[10px]"
                        : "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[10px] gap-y-[3px] rounded-[12px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-text)_3%,var(--public-surface))] px-3 py-[10px] opacity-70"
                    }
                    key={goal.nomor}
                  >
                    <span
                      aria-hidden
                      className="row-span-2 grid h-[30px] w-[30px] place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[11px] font-extrabold text-(--public-primary)"
                    >
                      {goal.nomor}
                    </span>
                    <div>
                      <strong className="text-[11.5px] leading-[1.3] text-(--public-text)">
                        {goal.nama}
                      </strong>
                      <small className="text-[10.5px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                        {row ? `Nilai ${row.skor}/100` : "Belum diisi"}
                      </small>
                    </div>
                    <div
                      aria-hidden
                      className="col-[1/-1] mt-1 h-[5px] overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)]"
                    >
                      <i
                        style={{ width: `${row ? Math.min(100, Math.max(0, row.skor)) : 0}%` }}
                        className="block h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--public-primary),var(--public-accent))]"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <div className="sid-ajak flex flex-wrap items-center justify-between gap-4 rounded-(--public-radius) bg-[linear-gradient(120deg,var(--public-primary),var(--public-secondary))] px-6 py-[22px] text-white max-[700px]:items-start">
            <div>
              <h2 className="m-0 text-[18px]">Data terbuka untuk warga</h2>
              <p className="mt-[6px] max-w-[680px] text-[12.5px] leading-[1.6] text-white/75">
                Status desa dihitung dari rata-rata tiga dimensi IDM dan capaian tujuan SDGs yang
                tersimpan. Skor minimal dan target status berasal dari API IDM Kemendesa.
              </p>
            </div>
          </div>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={alamat} logoUrl={logoUrl} />
    </main>
  );
}
