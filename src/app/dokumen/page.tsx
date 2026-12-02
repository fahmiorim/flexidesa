import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { daftarDokumenPublik } from "@/features/info-desa/publik/application/dokumen-publik";
import { getNavPublik } from "@/features/info-desa/publik/application/nav-publik";
import {
  DOKUMEN_KATEGORI_FILTERS,
  isSafeDocumentLink,
  parseDokumenKategoriFilter,
} from "@/features/info-desa/publik/domain/dokumen";
import { mediaUrl } from "@/lib/media-url";

import { PublicShell } from "../public-shell";

export const metadata: Metadata = {
  title: "Dokumen & Informasi Publik",
  description: "Dokumen dan informasi publik pemerintah desa yang dapat diakses warga.",
};
export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<{ q?: string; kategori?: string; page?: string }> };

export default async function DokumenPage({ searchParams }: Props) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
  const q = (params.q ?? "").trim().slice(0, 100);
  const kategori = parseDokumenKategoriFilter(params.kategori);
  const requestedPage = Number(params.page ?? "1");
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const data = await daftarDokumenPublik(desa.id, {
    search: q,
    category: kategori,
    page,
    pageSize: 20,
  });
  const query = (nextPage: number) => {
    const values = new URLSearchParams();
    if (q) values.set("q", q);
    if (kategori !== "semua") values.set("kategori", kategori);
    values.set("page", String(nextPage));
    return `/dokumen?${values.toString()}`;
  };
  return (
    <PublicShell
      villageName={desa.namaDesa ?? "Pemerintah Desa"}
      villageId={desa.id}
      surface="konten"
      brandLabel="Dokumen & Informasi Publik"
      navigation={await getNavPublik(desa.id)}
      location={[desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
        .filter(Boolean)
        .join(", ")}
      logoUrl={mediaUrl(desa.logo, desa.id)}
      alamat={desa.alamatKantor}
      telepon={desa.telepon}
      email={desa.emailDesa}
      activePath="/dokumen"
    >
      <section className="relative overflow-hidden border-b border-white/20 bg-[radial-gradient(circle_at_82%_20%,rgb(255_255_255/0.18),transparent_28%),linear-gradient(112deg,var(--public-primary)_0%,color-mix(in_srgb,var(--public-primary)_70%,var(--public-accent))_48%,var(--public-accent)_100%)] pt-[54px] pb-[62px] text-white max-[700px]:pt-10 max-[700px]:pb-[46px]">
        <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <div className="flex gap-[10px] text-[10px] text-white/80">
            <Link href="/" className="font-bold text-white">
              Beranda
            </Link>
            <span>/</span>
            <span>Dokumen Publik</span>
          </div>
          <p className="mt-8 text-[10px] font-extrabold tracking-[0.15em] text-white/85">
            TRANSPARANSI INFORMASI
          </p>
          <h1 className="my-3 font-(--public-heading-font) text-[clamp(36px,5vw,56px)] leading-[1.1] font-extrabold tracking-[-0.06em] text-white">
            Dokumen Publik {desa.namaDesa ?? "Desa"}
          </h1>
          <p className="m-0 max-w-[700px] text-[13px] leading-[1.8] text-white/90">
            Dokumen dan informasi resmi desa.
          </p>
        </div>
      </section>
      <section className="pt-[62px] pb-[90px] max-[700px]:pt-11 max-[700px]:pb-[66px]">
        <div className="mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <form className="mb-5 flex flex-wrap gap-[10px]" action="/dokumen" method="get">
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Cari nama atau nomor dokumen"
              aria-label="Cari dokumen"
              className="min-h-[42px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[13px] text-[12px] text-(--public-text)"
            />
            <select
              name="kategori"
              defaultValue={kategori}
              aria-label="Kategori dokumen"
              className="min-h-[42px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[13px] text-[12px] text-(--public-text)"
            >
              {DOKUMEN_KATEGORI_FILTERS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="min-h-[42px] rounded-[9px] border-0 bg-(--public-primary) px-[18px] text-[12px] font-extrabold text-white"
            >
              Cari dokumen
            </button>
          </form>
          <div className="grid gap-3">
            {data.rows.length ? (
              data.rows.map((doc) => {
                const file = mediaUrl(doc.berkas, desa.id);
                const link = doc.tautan && isSafeDocumentLink(doc.tautan) ? doc.tautan : file;
                return (
                  <article
                    className="flex items-center justify-between gap-5 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[21px] py-[19px] max-[700px]:items-start max-[700px]:p-4"
                    key={doc.id}
                  >
                    <div>
                      <h3 className="m-0 font-(--public-heading-font) text-[14px] font-extrabold text-(--public-text)">
                        {doc.nama}
                      </h3>
                      <p className="mt-[7px] mb-0 text-[11px] leading-[1.6] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                        {[
                          doc.jenis,
                          doc.nomor,
                          doc.tahun ? String(doc.tahun) : null,
                          doc.keterangan,
                        ]
                          .filter(Boolean)
                          .join(" · ") || "Dokumen informasi publik"}
                      </p>
                    </div>
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 text-[11px] font-extrabold text-(--public-primary) no-underline max-[700px]:text-xs"
                      >
                        Buka dokumen ↗
                      </a>
                    ) : (
                      <span className="text-[12px] leading-[1.8] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                        Berkas belum tersedia
                      </span>
                    )}
                  </article>
                );
              })
            ) : (
              <div className="rounded-[14px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-5 py-[46px] text-center">
                <strong className="mb-[7px] block text-[15px] text-(--public-text)">
                  Dokumen belum tersedia
                </strong>
                <p className="m-0 text-[12px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                  Belum ada dokumen aktif yang sesuai dengan pencarian ini.
                </p>
              </div>
            )}
          </div>
          <div className="mt-5 flex justify-between gap-3 text-[11px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            <span>
              {data.total} dokumen · Halaman {data.page}
            </span>
            <span>
              {data.page > 1 ? (
                <Link
                  href={query(data.page - 1)}
                  className="font-extrabold text-(--public-primary) no-underline"
                >
                  ← Sebelumnya
                </Link>
              ) : null}{" "}
              {data.page * data.pageSize < data.total ? (
                <Link
                  href={query(data.page + 1)}
                  className="font-extrabold text-(--public-primary) no-underline"
                >
                  Berikutnya →
                </Link>
              ) : null}
            </span>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
