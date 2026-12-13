import Link from "next/link";
import { notFound } from "next/navigation";

import {
  agendaMendatang,
  detailAgendaPublik,
} from "@/features/info-desa/agenda/application/agenda-use-cases";
import { agendaJamLabel, agendaTanggalPanjang } from "@/features/info-desa/agenda/domain/agenda";
import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { plainText } from "@/lib/plain-text";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };
function locationLabel(desa: {
  namaKecamatan: string | null;
  namaKabupaten: string | null;
  namaPropinsi: string | null;
}) {
  return [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi].filter(Boolean).join(", ");
}

export async function generateMetadata({ params }: Props) {
  const [{ id }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const item = await detailAgendaPublik(desa.id, Number(id));
  return item
    ? {
        title: item.judul,
        description: plainText(item.deskripsi).slice(0, 160),
      }
    : { title: "Agenda tidak ditemukan" };
}
export default async function DetailAgendaPage({ params }: Props) {
  const [{ id }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const tema = await muatTemaPublik(desa.id);
  const item = await detailAgendaPublik(desa.id, Number(id));
  if (!item) notFound();
  const [others] = await Promise.all([agendaMendatang(desa.id, 8)]);
  const location = locationLabel(desa);
  const logoUrl = desa.logo
    ? "/api/publik/media/" +
      [String(desa.id), ...desa.logo.split(/[\\/]/).filter(Boolean)]
        .map(encodeURIComponent)
        .join("/")
    : null;
  const time = agendaJamLabel(item.jamMulai, item.jamSelesai);
  const status =
    item.status === "rencana"
      ? "Rencana"
      : item.status === "berlangsung"
        ? "Sedang Berlangsung"
        : "Selesai";
  const statusClass =
    item.status === "rencana"
      ? "inline-flex rounded-[20px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[9px] py-[5px] text-[10px] font-black text-(--public-primary)"
      : item.status === "berlangsung"
        ? "inline-flex rounded-[20px] bg-(--public-accent) px-[9px] py-[5px] text-[10px] font-black text-white"
        : "inline-flex rounded-[20px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-[9px] py-[5px] text-[10px] font-black text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]";
  return (
    <main
      className="site min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader desa={desa} location={location} logoUrl={logoUrl} activePath="/agenda" />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/agenda"
        surface="konten"
      >
        <section className="bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] text-white">
          <div className="relative mx-auto min-h-[145px] w-[min(1120px,calc(100%-70px))] pt-[15px] pb-[25px] max-[600px]:min-h-[135px] max-[600px]:w-[calc(100%-30px)]">
            <nav className="flex flex-wrap gap-[9px] text-[11px] text-white/90">
              <Link href="/" className="text-inherit no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/agenda" className="text-inherit no-underline">
                Informasi
              </Link>
              <span>›</span>
              <Link href="/agenda" className="text-inherit no-underline">
                Agenda Kegiatan
              </Link>
              <span>›</span>
              <span>Detail Agenda</span>
            </nav>
            <h1 className="my-[15px] mb-[5px] font-(--public-heading-font) text-[29px] font-black max-[600px]:text-2xl">
              Agenda Kegiatan Desa
            </h1>
            <p className="m-0 text-xs">
              Informasi jadwal dan pelaksanaan kegiatan Pemerintah {desa.namaDesa ?? "Desa"}.
            </p>
          </div>
        </section>
        <div className="mx-auto my-[18px] mb-8 w-[min(1120px,calc(100%-36px))] max-[600px]:w-[calc(100%-22px)]">
          <div
            data-tata={resepTata(tema?.slug).detail}
            className="dtl dtl-agenda grid grid-cols-[minmax(0,1.7fr)_minmax(260px,0.8fr)] items-start gap-3 max-[850px]:grid-cols-1"
          >
            <article className="dtl-utama rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_14px_#2445790d] max-[600px]:p-3">
              <Link
                className="mb-[15px] inline-block text-[11px] font-extrabold text-(--public-primary) no-underline"
                href="/agenda"
              >
                ←　Kembali ke Daftar Agenda
              </Link>
              <span className="inline-flex rounded-lg bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] px-[11px] py-[6px] text-[10px] font-extrabold capitalize text-white">
                {item.kategori}
              </span>
              <h2 className="my-[9px] mb-3 font-(--public-heading-font) text-[25px] leading-[1.2] font-black text-(--public-text) max-[600px]:text-[21px]">
                {item.judul}
              </h2>
              <div className="mb-[15px] flex flex-wrap items-center gap-2.5 text-[11px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                <span>▦　{agendaTanggalPanjang(item.mulai)}</span>
                <span>◷　{time ?? "Waktu belum ditentukan"}</span>
                <span className={statusClass}>{status}</span>
              </div>
              <div className="grid min-h-[240px] content-center justify-items-center gap-2.5 rounded-xl bg-[radial-gradient(circle_at_75%_20%,var(--public-surface)_0_7%,transparent_8%),linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_18%,transparent),color-mix(in_srgb,var(--public-accent)_18%,transparent)_60%,color-mix(in_srgb,var(--public-primary)_14%,transparent))] text-(--public-primary) max-[600px]:min-h-[180px]">
                <span className="text-[62px]">▦</span>
                <strong className="text-[17px] font-black">AGENDA KEGIATAN DESA</strong>
                <small className="text-xs text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
                  {desa.namaDesa ?? "Pemerintah Desa"}
                </small>
              </div>
              {item.deskripsi ? (
                <div className="my-[17px] whitespace-pre-line text-[13px] leading-[1.7] text-(--public-text)">
                  {plainText(item.deskripsi)}
                </div>
              ) : (
                <p className="my-[17px] whitespace-pre-line text-[13px] leading-[1.7] text-(--public-text)">
                  Informasi kegiatan ini diterbitkan oleh Pemerintah {desa.namaDesa ?? "Desa"}.
                </p>
              )}
              <section className="rounded-xl bg-[linear-gradient(120deg,color-mix(in_srgb,var(--public-primary)_12%,transparent),color-mix(in_srgb,var(--public-primary)_5%,transparent))] p-3.5">
                <h3 className="m-0 mb-[9px] text-[15px] text-(--public-text)">
                  ▦　Informasi Kegiatan
                </h3>
                <dl className="m-0 grid">
                  <div className="grid grid-cols-[125px_1fr] gap-2.5 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px] last:border-b-0 max-[600px]:grid-cols-[100px_1fr]">
                    <dt className="font-black">Hari / Tanggal</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                      {agendaTanggalPanjang(item.mulai)}
                      {item.selesai && item.selesai !== item.mulai
                        ? " – " + agendaTanggalPanjang(item.selesai)
                        : ""}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[125px_1fr] gap-2.5 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px] last:border-b-0 max-[600px]:grid-cols-[100px_1fr]">
                    <dt className="font-black">Waktu</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                      {time ?? "Belum ditentukan"}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[125px_1fr] gap-2.5 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px] last:border-b-0 max-[600px]:grid-cols-[100px_1fr]">
                    <dt className="font-black">Tempat</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                      {item.lokasi ?? "Belum ditentukan"}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[125px_1fr] gap-2.5 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px] last:border-b-0 max-[600px]:grid-cols-[100px_1fr]">
                    <dt className="font-black">Kategori</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                      {item.kategori}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[125px_1fr] gap-2.5 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px] last:border-b-0 max-[600px]:grid-cols-[100px_1fr]">
                    <dt className="font-black">Status</dt>
                    <dd className="m-0 text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                      {status}
                    </dd>
                  </div>
                </dl>
              </section>
              <div className="mt-[15px] flex justify-between gap-2.5">
                <Link
                  href="/agenda"
                  className="rounded-[20px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[14px] py-[9px] text-[11px] font-extrabold text-(--public-primary) no-underline"
                >
                  ← Daftar Agenda
                </Link>
              </div>
            </article>
            <aside className="dtl-samping grid gap-2.5 max-[850px]:grid-cols-2 max-[600px]:grid-cols-1">
              <section className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_14px_#2445790d] max-[600px]:p-3">
                <h2 className="m-0 mb-2.5 font-(--public-heading-font) text-[15px] font-black text-(--public-text)">
                  Informasi Agenda
                </h2>
                <p className="m-0 grid gap-1 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px]">
                  <strong className="text-(--public-text)">Penyelenggara</strong>
                  <span className="text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    Pemerintah {desa.namaDesa ?? "Desa"}
                  </span>
                </p>
                <p className="m-0 grid gap-1 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px]">
                  <strong className="text-(--public-text)">Lokasi</strong>
                  <span className="text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                    {item.lokasi ?? "Belum ditentukan"}
                  </span>
                </p>
                <p className="m-0 grid gap-1 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2 text-[11px]">
                  <strong className="text-(--public-text)">Status</strong>
                  <span className={statusClass}>{status}</span>
                </p>
              </section>
              <section className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_14px_#2445790d] max-[600px]:p-3">
                <h2 className="m-0 mb-2.5 font-(--public-heading-font) text-[15px] font-black text-(--public-text)">
                  Kegiatan Lainnya
                </h2>
                {others
                  .filter((row) => row.id !== item.id)
                  .slice(0, 5)
                  .map((row) => (
                    <Link
                      className="grid gap-[5px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[9px] text-(--public-text) no-underline"
                      key={row.id}
                      href={"/agenda/" + row.id}
                    >
                      <strong className="text-[11px]">{row.judul}</strong>
                      <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                        {agendaTanggalPanjang(row.mulai)} ·{" "}
                        {row.lokasi ?? "Lokasi belum ditentukan"}
                      </small>
                    </Link>
                  ))}
                <Link
                  className="mt-[11px] block text-center text-[11px] font-black text-(--public-primary) no-underline"
                  href="/agenda"
                >
                  Lihat Semua Agenda →
                </Link>
              </section>
            </aside>
          </div>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
