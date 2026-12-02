"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Service = {
  id: number;
  nama: string;
  kode: string;
  klasifikasi: string | null;
  butuhPenduduk: boolean;
  masaBerlakuBulan: number;
  satuanMasaBerlaku: string | null;
  lampiran: string[];
};
type Props = { desa: string; jenisSurat: Service[]; faq: { q: string; a: string }[] };

const categories = ["Semua Surat", "Kependudukan", "Keterangan", "Usaha", "Sosial", "Lainnya"];

const PANEL =
  "rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) p-4 shadow-[0_4px_14px_rgb(26_58_112/5%)] max-sm:p-3";
const SECTION_HEAD = "mb-3 flex items-center gap-[10px]";
const HEADING_ICON =
  "grid h-[38px] w-[38px] flex-none place-items-center text-[28px] font-black text-(--public-primary)";
const SECTION_TITLE = "m-0 text-[17px] font-black tracking-[-0.035em] max-sm:text-[15px]";
const SECTION_SUBTITLE =
  "mt-1 text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]";
const CARD_TEXT =
  "m-0 min-h-[40px] text-[9px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)] max-sm:min-h-0";
const FILTER_BUTTON =
  "flex-none cursor-pointer rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface))] px-[11px] py-2 text-[9px] font-extrabold text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]";
const FILTER_BUTTON_ACTIVE =
  "flex-none cursor-pointer rounded-lg border border-(--public-primary) bg-(--public-primary) px-[11px] py-2 text-[9px] font-extrabold text-white";

/** Warna ikon layanan, digilir per kartu mengikuti token tema (primer/sekunder/aksen). */
const SERVICE_TONES = [
  "grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[23px] font-black text-(--public-primary)",
  "grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[23px] font-black text-(--public-secondary)",
  "grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[23px] font-black text-(--public-accent)",
  "grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_24%,transparent)] text-[23px] font-black text-(--public-primary)",
  "grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-secondary)_24%,transparent)] text-[23px] font-black text-(--public-secondary)",
];

/** Warna ikon langkah: 2 pertama primer, 2 berikut sekunder, terakhir aksen. */
const STEP_TONES = [
  "grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[23px] text-(--public-primary)",
  "grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[23px] text-(--public-primary)",
  "grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[23px] text-(--public-secondary)",
  "grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[23px] text-(--public-secondary)",
  "grid h-[42px] w-[42px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] text-[23px] text-(--public-accent)",
];

function categoryFor(item: Service) {
  const text = (item.klasifikasi ?? "") + " " + item.nama;
  if (/usaha|ekonomi/i.test(text)) return "Usaha";
  if (/sosial|miskin|bantuan/i.test(text)) return "Sosial";
  if (/kependudukan|domisili|ktp|kk|kelahiran|kematian|nikah|kawin/i.test(text))
    return "Kependudukan";
  if (/keterangan|pendidikan|pengantar/i.test(text)) return "Keterangan";
  return "Lainnya";
}

const SATUAN_LABEL: Readonly<Record<string, string>> = {
  d: "hari",
  w: "minggu",
  M: "bulan",
  y: "tahun",
};

function iconFor(item: Service) {
  const text = item.nama.toLowerCase();
  if (/usaha/.test(text)) return "♙";
  if (/nikah|kawin/.test(text)) return "♡";
  if (/pendidikan/.test(text)) return "◇";
  if (/kelahiran/.test(text)) return "♧";
  if (/domisili|ktp|kk/.test(text)) return "▣";
  return "▤";
}

export function LayananSuratOnline({ desa, jenisSurat, faq: faqs }: Props) {
  const [category, setCategory] = useState("Semua Surat");
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const filtered = useMemo(
    () =>
      jenisSurat.filter((item) => {
        const text = (
          item.nama +
          " " +
          item.kode +
          " " +
          (item.klasifikasi ?? "")
        ).toLocaleLowerCase("id-ID");
        return (
          (category === "Semua Surat" || categoryFor(item) === category) &&
          text.includes(query.trim().toLocaleLowerCase("id-ID"))
        );
      }),
    [jenisSurat, category, query],
  );

  return (
    <>
      <div className="grid grid-cols-[minmax(0,1.65fr)_minmax(260px,0.8fr)] items-start gap-[13px] max-[980px]:grid-cols-1">
        <section className={PANEL} id="pilih-surat">
          <div className={SECTION_HEAD}>
            <div className={HEADING_ICON}>▤</div>
            <div>
              <h2 className={SECTION_TITLE}>Pilih Jenis Surat</h2>
              <p className={SECTION_SUBTITLE}>Silakan pilih layanan surat yang Anda butuhkan.</p>
            </div>
          </div>
          <label className="mb-[10px] flex items-center gap-2 rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] px-3 py-[9px]">
            <span className="text-xl text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
              ⌕
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari jenis surat..."
              aria-label="Cari jenis surat"
              className="w-full border-0 bg-transparent text-[10px] text-(--public-text) outline-0"
            />
          </label>
          <div
            className="mb-3 flex gap-[6px] overflow-x-auto pb-[3px]"
            role="group"
            aria-label="Filter kategori surat"
          >
            {categories
              .filter(
                (name) =>
                  name === "Semua Surat" || jenisSurat.some((item) => categoryFor(item) === name),
              )
              .map((name) => (
                <button
                  type="button"
                  key={name}
                  className={category === name ? FILTER_BUTTON_ACTIVE : FILTER_BUTTON}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
          </div>
          <div className="grid grid-cols-3 gap-[9px] max-sm:grid-cols-1">
            {filtered.length ? (
              filtered.map((item, index) => {
                const labelSatuan = SATUAN_LABEL[item.satuanMasaBerlaku ?? "M"] ?? "bulan";
                return (
                  <article
                    className="flex min-w-0 flex-col gap-2 rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[11px]"
                    key={item.id}
                  >
                    <div className="flex items-center gap-2">
                      <span className={SERVICE_TONES[index % 5]}>{iconFor(item)}</span>
                      <div>
                        <h3 className="m-0 mb-[5px] text-[11px] font-black leading-[1.35]">
                          {item.nama}
                        </h3>
                        <span className="rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-[7px] py-[3px] text-[8px] font-extrabold text-(--public-primary)">
                          {item.klasifikasi ?? categoryFor(item)}
                        </span>
                      </div>
                    </div>
                    <p className={CARD_TEXT}>
                      {item.butuhPenduduk
                        ? "Layanan ini memerlukan data penduduk yang terdaftar di desa."
                        : "Layanan administrasi desa. Periksa persyaratan yang ditampilkan saat pengajuan."}
                    </p>
                    <div className="grid gap-[3px] border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] pt-[6px] text-[8px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                      <span>Kode: {item.kode}</span>
                      <span>
                        Masa berlaku:{" "}
                        {item.masaBerlakuBulan ? `${item.masaBerlakuBulan} ${labelSatuan}` : "—"}
                      </span>
                    </div>
                    {item.lampiran.length ? (
                      <p className={CARD_TEXT}>Lampiran: {item.lampiran.join(", ")}</p>
                    ) : null}
                    <Link
                      href="/masuk"
                      className="mt-auto rounded-[7px] border border-(--public-primary) px-[9px] py-2 text-center text-[9px] font-black text-(--public-primary) hover:bg-(--public-primary) hover:text-white"
                    >
                      Ajukan Surat　→
                    </Link>
                  </article>
                );
              })
            ) : (
              <div className="col-span-full rounded-[10px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] p-[25px] text-center">
                <strong className="text-[13px]">Jenis surat tidak ditemukan</strong>
                <p className="text-[10px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                  Coba kata kunci atau kategori lainnya.
                </p>
                <button
                  type="button"
                  className="rounded-[7px] border-0 bg-(--public-primary) px-[10px] py-[7px] text-[9px] text-white"
                  onClick={() => {
                    setQuery("");
                    setCategory("Semua Surat");
                  }}
                >
                  Hapus filter
                </button>
              </div>
            )}
          </div>
          <p className="mt-[10px] text-right text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            Menampilkan {filtered.length} dari {jenisSurat.length} jenis surat aktif
          </p>
        </section>

        <aside className="grid gap-[10px] max-[980px]:grid-cols-2 max-sm:grid-cols-1">
          <section className={PANEL}>
            <div className="mb-3 flex items-start gap-[9px]">
              <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[22px] text-(--public-primary)">
                ♙
              </span>
              <div>
                <h2 className={SECTION_TITLE}>Masuk / Daftar Akun</h2>
                <p className={SECTION_SUBTITLE}>
                  Untuk mengajukan surat, silakan masuk ke akun Area Warga terlebih dahulu.
                </p>
              </div>
            </div>
            <Link
              href="/masuk"
              className="mt-2 block rounded-lg border border-(--public-primary) bg-(--public-primary) px-[10px] py-[10px] text-center text-[10px] font-black text-white"
            >
              ↪　Masuk ke Akun
            </Link>
            <Link
              href="/masuk"
              className="mt-2 block rounded-lg border border-(--public-primary) px-[10px] py-[10px] text-center text-[10px] font-black text-(--public-primary)"
            >
              ＋　Daftar Akun Baru
            </Link>
          </section>
          <section className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] p-4 shadow-[0_4px_14px_rgb(26_58_112/5%)] max-sm:p-3">
            <div className="mb-3 flex items-start gap-[9px]">
              <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[22px] text-(--public-primary)">
                ▤
              </span>
              <div>
                <h2 className={SECTION_TITLE}>Syarat Umum Pengajuan</h2>
                <p className={SECTION_SUBTITLE}>Siapkan hal berikut sebelum memulai.</p>
              </div>
            </div>
            <ul className="m-0 grid list-none gap-[10px] p-0">
              <li className="relative pl-[21px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] before:absolute before:left-0 before:top-0 before:grid before:h-[15px] before:w-[15px] before:place-items-center before:rounded-full before:bg-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] before:text-[10px] before:font-black before:text-(--public-primary) before:content-['✓']">
                Memiliki akun Area Warga.
              </li>
              <li className="relative pl-[21px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] before:absolute before:left-0 before:top-0 before:grid before:h-[15px] before:w-[15px] before:place-items-center before:rounded-full before:bg-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] before:text-[10px] before:font-black before:text-(--public-primary) before:content-['✓']">
                Memilih jenis surat yang sesuai kebutuhan.
              </li>
              <li className="relative pl-[21px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] before:absolute before:left-0 before:top-0 before:grid before:h-[15px] before:w-[15px] before:place-items-center before:rounded-full before:bg-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] before:text-[10px] before:font-black before:text-(--public-primary) before:content-['✓']">
                Mengisi data dengan benar dan lengkap.
              </li>
              <li className="relative pl-[21px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] before:absolute before:left-0 before:top-0 before:grid before:h-[15px] before:w-[15px] before:place-items-center before:rounded-full before:bg-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] before:text-[10px] before:font-black before:text-(--public-primary) before:content-['✓']">
                Menyiapkan dokumen pendukung jika diminta.
              </li>
            </ul>
          </section>
          <section className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_9%,var(--public-surface))] p-4 shadow-[0_4px_14px_rgb(26_58_112/5%)] max-sm:p-3 max-[980px]:col-span-full max-sm:col-auto">
            <h2 className="m-0 mb-[7px] text-[13px] text-(--public-primary)">ⓘ　Informasi</h2>
            <p className="m-0 text-[10px] leading-[1.55] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]">
              Jenis surat yang tampil merupakan layanan aktif yang disediakan {desa}. Persyaratan
              khusus dan tahapan berikutnya akan ditampilkan pada proses pengajuan setelah Anda
              masuk.
            </p>
            <Link
              href="/kontak"
              className="mt-[9px] inline-block text-[9px] font-black text-(--public-primary)"
            >
              Butuh bantuan? Hubungi desa　→
            </Link>
          </section>
        </aside>
      </div>

      <section className="mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[linear-gradient(130deg,color-mix(in_srgb,var(--public-primary)_6%,var(--public-surface)),var(--public-surface))] p-4 shadow-[0_4px_14px_rgb(26_58_112/5%)] max-sm:p-3">
        <div className={SECTION_HEAD}>
          <div className={HEADING_ICON}>⌘</div>
          <div>
            <h2 className={SECTION_TITLE}>Alur Pengajuan Surat Online</h2>
            <p className={SECTION_SUBTITLE}>
              Proses pengajuan surat secara bertahap melalui Area Warga.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-[9px] max-sm:grid-cols-2">
          {[
            ["♙", "1. Login / Daftar", "Masuk ke akun atau buat akun warga."],
            ["▤", "2. Pilih Jenis Surat", "Pilih layanan sesuai kebutuhan Anda."],
            ["✎", "3. Isi Formulir", "Lengkapi data dan dokumen yang diminta."],
            ["⚙", "4. Proses Verifikasi", "Petugas desa memeriksa permohonan."],
            ["✓", "5. Surat Selesai", "Ikuti instruksi untuk melihat atau mengambil surat."],
          ].map(([icon, title, description], index) => (
            <article
              key={title}
              className="grid justify-items-center gap-[6px] rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_5%,var(--public-surface))] px-2 py-3 text-center max-sm:last:col-span-full"
            >
              <span className={STEP_TONES[index]}>{icon}</span>
              <b className="text-[10px]">{title}</b>
              <p className="m-0 text-[9px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-[13px] grid grid-cols-[1.2fr_0.8fr] gap-[13px] max-[980px]:grid-cols-1">
        <section className={PANEL}>
          <div className={SECTION_HEAD}>
            <div className={HEADING_ICON}>☏</div>
            <div>
              <h2 className={SECTION_TITLE}>Pertanyaan yang Sering Diajukan</h2>
              <p className={SECTION_SUBTITLE}>Informasi umum tentang layanan surat online.</p>
            </div>
          </div>
          {faqs.map((faq, index) => (
            <div
              className="mt-[7px] overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)]"
              key={faq.q}
            >
              <button
                type="button"
                className="flex w-full cursor-pointer justify-between gap-3 border-0 bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] p-[10px] text-left text-[10px] font-extrabold text-(--public-text)"
                aria-expanded={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              >
                {faq.q}
                <span className="text-(--public-primary)">{openFaq === index ? "⌃" : "⌄"}</span>
              </button>
              {openFaq === index ? (
                <p className="m-0 bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[10px] text-[9px] leading-[1.55] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                  {faq.a}
                </p>
              ) : null}
            </div>
          ))}
        </section>
        <section className="flex items-start gap-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--public-primary)_10%,var(--public-surface)),color-mix(in_srgb,var(--public-secondary)_10%,var(--public-surface)))] p-4 shadow-[0_4px_14px_rgb(26_58_112/5%)] max-sm:p-3">
          <div className="grid h-[54px] w-[54px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-xl text-(--public-primary) max-sm:hidden">
            ▤　✓
          </div>
          <div>
            <h2 className="m-0 mb-[7px] text-base">Ingin Mengajukan Surat?</h2>
            <p className="m-0 mb-3 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
              Masuk ke Area Warga untuk memulai pengajuan, melengkapi data, dan memantau proses
              layanan surat Anda.
            </p>
            <Link
              href="/masuk"
              className="mt-2 block rounded-lg border border-(--public-primary) bg-(--public-primary) p-[9px] text-center text-[9px] font-black text-white"
            >
              Masuk ke Area Warga　→
            </Link>
            <Link
              href="/kontak"
              className="mt-2 block rounded-lg border border-(--public-primary) p-[9px] text-center text-[9px] font-black text-(--public-primary)"
            >
              Hubungi Pemerintah Desa
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
