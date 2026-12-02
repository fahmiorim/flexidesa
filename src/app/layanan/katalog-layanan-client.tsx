"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Service = {
  source: "surat" | "desa";
  id: number;
  nama: string;
  kode?: string;
  klasifikasi?: string | null;
  butuhPenduduk?: boolean;
  masaBerlakuBulan?: number;
  kategori?: string;
  deskripsi?: string | null;
  persyaratan?: string | null;
  estimasiHari?: number;
  biaya?: number;
  metode?: string;
};
type Props = { layanan: Service[] };

const categories = [
  "Semua Layanan",
  "Administrasi",
  "Kependudukan",
  "Sosial",
  "Ekonomi & Usaha",
  "Lainnya",
];

function categoryFor(item: Service): string {
  if (item.source === "desa") {
    const category = (item.kategori ?? "").toLocaleLowerCase("id-ID");
    if (category === "sosial") return "Sosial";
    if (category === "ekonomi" || category === "usaha") return "Ekonomi & Usaha";
    if (category === "kependudukan") return "Kependudukan";
    if (category === "administrasi" || category === "surat") return "Administrasi";
    return "Lainnya";
  }
  const value =
    (item.klasifikasi ?? "").toLocaleLowerCase("id-ID") +
    " " +
    item.nama.toLocaleLowerCase("id-ID");
  if (/sosial|miskin|bantuan/.test(value)) return "Sosial";
  if (/usaha|ekonomi|dagang|niaga/.test(value)) return "Ekonomi & Usaha";
  if (/penduduk|domisili|nik|kk|kelahiran|kematian|kawin|nikah/.test(value)) return "Kependudukan";
  if (/administrasi|pengantar|keterangan|surat/.test(value)) return "Administrasi";
  return "Lainnya";
}

function iconFor(item: Service): string {
  const value = item.nama.toLocaleLowerCase("id-ID");
  if (/usaha/.test(value)) return "♙";
  if (/nikah|kawin/.test(value)) return "♡";
  if (/pendidikan|sekolah/.test(value)) return "◇";
  if (/sosial|miskin|bantuan/.test(value)) return "♧";
  if (/domisili|penduduk|kk|ktp/.test(value)) return "▣";
  return "▤";
}

export function KatalogLayanan({ layanan }: Props) {
  const [category, setCategory] = useState("Semua Layanan");
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      layanan.filter((item) => {
        const matchesCategory = category === "Semua Layanan" || categoryFor(item) === category;
        const search = (
          item.nama +
          " " +
          (item.kode ?? "") +
          " " +
          (item.klasifikasi ?? "") +
          " " +
          (item.kategori ?? "") +
          " " +
          (item.deskripsi ?? "") +
          " " +
          (item.persyaratan ?? "")
        ).toLocaleLowerCase("id-ID");
        return matchesCategory && search.includes(query.trim().toLocaleLowerCase("id-ID"));
      }),
    [layanan, category, query],
  );
  const availableCategories = categories.map((name) => ({
    name,
    count:
      name === "Semua Layanan"
        ? layanan.length
        : layanan.filter((item) => categoryFor(item) === name).length,
  }));

  return (
    <>
      <section
        className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[17px] shadow-[0_4px_15px_rgb(26_58_112/0.05)] max-[640px]:p-[11px]"
        id="daftar-layanan"
      >
        <div className="flex items-center justify-between gap-4 max-[640px]:flex-col max-[640px]:items-stretch">
          <div className="flex items-center gap-[10px]">
            <span className="grid h-[38px] w-[38px] flex-none place-items-center text-[30px] font-black text-(--public-primary)">
              ▱
            </span>
            <div>
              <h2 className="m-0 text-xl font-[950] tracking-[-0.035em] text-(--public-text) max-[640px]:text-[17px]">
                Daftar Layanan Desa
              </h2>
              <p className="m-0 mt-1 text-[10px] text-(--public-text)/70">
                Pilih layanan untuk melihat informasi, persyaratan, dan cara pengajuannya.
              </p>
            </div>
          </div>
          <label className="flex w-[min(250px,100%)] items-center gap-2 rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] px-3 py-[9px] max-[640px]:w-full">
            <span className="text-xl text-(--public-text)/70">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama layanan..."
              aria-label="Cari layanan"
              className="w-full border-0 bg-transparent text-[10px] text-(--public-text) outline-0"
            />
          </label>
        </div>
        <div
          className="my-[15px] flex flex-wrap gap-[7px] max-[640px]:flex-nowrap max-[640px]:overflow-x-auto max-[640px]:pb-1"
          role="group"
          aria-label="Filter kategori layanan"
        >
          {availableCategories
            .filter((item) => item.name === "Semua Layanan" || item.count > 0)
            .map((item) => (
              <button
                type="button"
                key={item.name}
                onClick={() => setCategory(item.name)}
                className={
                  category === item.name
                    ? "flex cursor-pointer items-center gap-2 rounded-lg border-(--public-primary) bg-(--public-primary) px-3 py-2 text-[10px] font-extrabold text-white max-[640px]:whitespace-nowrap"
                    : "flex cursor-pointer items-center gap-2 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] px-3 py-2 text-[10px] font-extrabold text-(--public-text) max-[640px]:whitespace-nowrap"
                }
              >
                {item.name}
                <small
                  className={
                    category === item.name
                      ? "grid h-[18px] min-w-[18px] place-items-center rounded-[10px] bg-white/20 text-[9px] text-white"
                      : "grid h-[18px] min-w-[18px] place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[9px] text-(--public-primary)"
                  }
                >
                  {item.count}
                </small>
              </button>
            ))}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_260px] gap-[14px] max-[980px]:grid-cols-1">
          <div className="grid grid-cols-3 content-start gap-[10px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {filtered.length ? (
              filtered.map((item, index) => {
                const tone = index % 5;
                return (
                  <article
                    className="flex min-w-0 gap-[10px] rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_2px_7px_rgb(25_62_114/0.04)] max-[640px]:p-[11px]"
                    key={item.source + "-" + item.id}
                  >
                    <div
                      className={
                        tone === 1
                          ? "grid h-12 w-12 flex-none place-items-center rounded-[13px] bg-green-100 text-[25px] font-black text-green-600 max-[640px]:h-[43px] max-[640px]:w-[43px]"
                          : tone === 2
                            ? "grid h-12 w-12 flex-none place-items-center rounded-[13px] bg-purple-100 text-[25px] font-black text-purple-600 max-[640px]:h-[43px] max-[640px]:w-[43px]"
                            : tone === 3
                              ? "grid h-12 w-12 flex-none place-items-center rounded-[13px] bg-rose-100 text-[25px] font-black text-rose-600 max-[640px]:h-[43px] max-[640px]:w-[43px]"
                              : tone === 4
                                ? "grid h-12 w-12 flex-none place-items-center rounded-[13px] bg-amber-100 text-[25px] font-black text-amber-600 max-[640px]:h-[43px] max-[640px]:w-[43px]"
                                : "grid h-12 w-12 flex-none place-items-center rounded-[13px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[25px] font-black text-(--public-primary) max-[640px]:h-[43px] max-[640px]:w-[43px]"
                      }
                    >
                      {iconFor(item)}
                    </div>
                    <div className="grid min-w-0 content-start justify-items-start gap-[6px]">
                      <h3 className="m-0 mt-[1px] text-xs font-[950] leading-[1.35] text-(--public-text)">
                        {item.nama}
                      </h3>
                      <span className="rounded-xl bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2 py-[3px] text-[9px] font-[850] text-(--public-primary)">
                        {item.source === "desa"
                          ? categoryFor(item)
                          : (item.klasifikasi ?? categoryFor(item))}
                      </span>
                      <p className="m-0 text-[9px] leading-[1.45] text-(--public-text)/75">
                        {item.source === "desa"
                          ? item.deskripsi ||
                            "Informasi layanan yang disediakan oleh pemerintah desa."
                          : item.butuhPenduduk
                            ? "Layanan ini memerlukan data penduduk yang terdaftar di desa."
                            : "Layanan administrasi desa. Periksa persyaratan sebelum mengajukan."}
                      </p>
                      {item.source === "desa" ? (
                        <div className="flex flex-wrap gap-x-2 gap-y-[5px] text-(--public-text)/70">
                          <small className="text-[9px] leading-[1.4]">
                            {item.biaya === 0
                              ? "Gratis"
                              : "Biaya Rp " + (item.biaya ?? 0).toLocaleString("id-ID")}
                          </small>
                          <small className="text-[9px] leading-[1.4]">
                            Estimasi {item.estimasiHari ?? 0} hari
                          </small>
                          {item.metode ? (
                            <small className="text-[9px] leading-[1.4]">
                              {item.metode.replaceAll("_", " ")}
                            </small>
                          ) : null}
                          {item.persyaratan ? (
                            <small className="text-[9px] leading-[1.4]">
                              Persyaratan: {item.persyaratan}
                            </small>
                          ) : null}
                        </div>
                      ) : null}
                      <Link
                        href={item.source === "desa" ? "/kontak" : "/layanan/surat"}
                        className="mt-[2px] text-[10px] font-black text-(--public-primary) hover:underline"
                      >
                        {item.source === "desa" ? "Hubungi Kantor Desa" : "Lihat Informasi"}　→
                      </Link>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="col-[1/-1] rounded-xl border border-dashed border-[color-mix(in_srgb,var(--public-text)_25%,transparent)] px-[15px] py-[35px] text-center">
                <strong className="text-sm text-(--public-text)">Layanan tidak ditemukan</strong>
                <p className="text-[11px] text-(--public-text)/70">
                  Coba kata kunci atau kategori lainnya.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("Semua Layanan");
                  }}
                  className="rounded-lg border-0 bg-(--public-primary) px-3 py-2 text-[10px] font-extrabold text-white"
                >
                  Hapus Filter
                </button>
              </div>
            )}
          </div>
          <aside className="grid content-start gap-[10px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            <section className="rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[13px]">
              <h3 className="m-0 mb-[7px] text-[13px] font-[950] text-(--public-text)">
                Jenis Layanan Tersedia
              </h3>
              <p className="m-0 mb-2 text-[9px] leading-[1.45] text-(--public-text)/70">
                Daftar layanan aktif dari pemerintah desa.
              </p>
              {layanan.slice(0, 6).map((item, index) => (
                <div
                  className="flex items-center gap-2 border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[7px] text-[9px] text-(--public-text) last:border-0"
                  key={item.source + "-" + item.id}
                >
                  <b className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[10px] text-(--public-primary)">
                    {index + 1}
                  </b>
                  <span className="leading-[1.35]">{item.nama}</span>
                </div>
              ))}
              {!layanan.length ? (
                <small className="text-[9px] text-(--public-text)/70">
                  Belum ada layanan aktif.
                </small>
              ) : null}
            </section>
            <section className="rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] p-[13px]">
              <h3 className="m-0 mb-[7px] text-[13px] font-[950] text-(--public-text)">
                Informasi Penting
              </h3>
              <ul className="m-0 mt-2 grid list-none gap-2 p-0">
                <li className="relative pl-[19px] text-[9px] leading-[1.45] text-(--public-text)/80 before:absolute before:left-0 before:top-0 before:grid before:h-[14px] before:w-[14px] before:place-items-center before:rounded-full before:bg-green-200 before:text-[9px] before:font-black before:text-green-700 before:content-['✓']">
                  Periksa persyaratan sebelum mengajukan layanan.
                </li>
                <li className="relative pl-[19px] text-[9px] leading-[1.45] text-(--public-text)/80 before:absolute before:left-0 before:top-0 before:grid before:h-[14px] before:w-[14px] before:place-items-center before:rounded-full before:bg-green-200 before:text-[9px] before:font-black before:text-green-700 before:content-['✓']">
                  Gunakan data yang benar dan sesuai dokumen resmi.
                </li>
                <li className="relative pl-[19px] text-[9px] leading-[1.45] text-(--public-text)/80 before:absolute before:left-0 before:top-0 before:grid before:h-[14px] before:w-[14px] before:place-items-center before:rounded-full before:bg-green-200 before:text-[9px] before:font-black before:text-green-700 before:content-['✓']">
                  Pengajuan online dilakukan melalui akun Area Warga.
                </li>
                <li className="relative pl-[19px] text-[9px] leading-[1.45] text-(--public-text)/80 before:absolute before:left-0 before:top-0 before:grid before:h-[14px] before:w-[14px] before:place-items-center before:rounded-full before:bg-green-200 before:text-[9px] before:font-black before:text-green-700 before:content-['✓']">
                  Hubungi kantor desa jika membutuhkan bantuan.
                </li>
              </ul>
            </section>
            <section className="rounded-xl border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[linear-gradient(140deg,color-mix(in_srgb,var(--public-primary)_10%,transparent),color-mix(in_srgb,var(--public-accent)_10%,transparent))] p-[13px] max-[980px]:col-[1/-1] max-[640px]:col-auto">
              <h3 className="m-0 mb-[7px] text-[13px] font-[950] text-(--public-text)">
                Ajukan Layanan Online
              </h3>
              <p className="m-0 mb-2 text-[9px] leading-[1.45] text-(--public-text)/70">
                Masuk ke Area Warga untuk mengajukan surat dan memantau prosesnya.
              </p>
              <Link
                href="/masuk"
                className="mt-[9px] block rounded-lg bg-(--public-primary) p-[9px] text-center text-[10px] font-black text-white"
              >
                Masuk ke Area Warga　→
              </Link>
            </section>
          </aside>
        </div>
        <div className="mt-3 text-right text-[9px] text-(--public-text)/60">
          Menampilkan {filtered.length} dari {layanan.length} layanan aktif
        </div>
      </section>
    </>
  );
}
