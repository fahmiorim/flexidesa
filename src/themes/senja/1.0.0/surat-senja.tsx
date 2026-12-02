import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeSuratData } from "../../types";

/**
 * Halaman Layanan Surat native `senja@1.0.0`.
 *
 * Kanvas formulir hangat bernuansa senja: pengantar layanan, empat jaminan
 * layanan, indeks jenis surat aktif (kode, masa berlaku, jumlah lampiran),
 * lalu formulir pengajuan interaktif yang tetap berasal dari route lewat
 * slot `formulir` — sehingga pencarian surat, validasi, dan pengiriman
 * pengajuan tidak berubah.
 */
const JAMINAN = [
  { ikon: "✓", label: "Proses transparan", teks: "Setiap pengajuan dapat dilacak statusnya." },
  { ikon: "◷", label: "Diproses 1–3 hari kerja", teks: "Berkas lengkap diproses tanpa antre." },
  { ikon: "✉", label: "Pemberitahuan otomatis", teks: "Status terbaru dikirim ke pemohon." },
  { ikon: "▣", label: "Dokumen resmi", teks: "Surat diterbitkan dengan nomor dan tanda tangan." },
];

const CRUMB = "m-0 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-(--sj-redup)";
const CRUMB_TAUTAN = "text-(--sj-oranye) no-underline hover:underline";

export function SuratSenja({ villageName, location, jenisSurat, formulir }: ThemeSuratData) {
  return (
    <div className="flex flex-col gap-5" data-native="senja">
      <nav className={CRUMB} aria-label="Breadcrumb">
        <Link href="/" className={CRUMB_TAUTAN}>
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Layanan Surat</span>
      </nav>

      <header className="flex flex-col gap-2">
        <p className="m-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-(--sj-oranye)">
          Layanan warga
        </p>
        <h1 className="m-0 font-(--sj-kepala) text-[34px] text-balance">
          Layanan surat {villageName ?? "Desa"}
        </h1>
        <p className="m-0 max-w-[640px] leading-[1.65] text-(--sj-redup)">
          {location ? `${location} · ` : ""}Ajukan surat keterangan secara daring — pilih jenis
          surat, isi formulir, lalu pantau statusnya.
        </p>
      </header>

      <ul className="m-0 grid list-none grid-cols-4 gap-[14px] p-0 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
        {JAMINAN.map((item) => (
          <li
            key={item.label}
            className="flex flex-col gap-1 rounded-[14px] border border-(--sj-garis) bg-(--sj-permukaan) p-[18px]"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#ffedd5,#fde68a)] text-[17px] font-bold text-(--sj-oranye)"
            >
              {item.ikon}
            </span>
            <strong className="text-[15px]">{item.label}</strong>
            <small className="text-[13px] leading-[1.55] text-(--sj-redup)">{item.teks}</small>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-start gap-7 max-[900px]:grid-cols-1">
        <section className="flex flex-col gap-4" aria-labelledby="senja-surat-jenis">
          <h2
            id="senja-surat-jenis"
            className="m-0 font-(--sj-kepala) text-[28px] leading-[1.2] font-bold text-(--sj-teks) text-balance"
          >
            Jenis surat tersedia
          </h2>
          {jenisSurat.length > 0 ? (
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {jenisSurat.map((surat) => (
                <li
                  key={surat.id}
                  className="flex flex-col gap-1 rounded-[14px] border border-(--sj-garis) bg-(--sj-permukaan) px-5 py-[18px] shadow-(--sj-bayang)"
                >
                  <span className="self-start rounded-full bg-[#ffedd5] px-2.5 py-[3px] text-[12px] font-bold tracking-[0.06em] text-[#9a3412]">
                    {surat.kode}
                  </span>
                  <strong className="font-(--sj-kepala) text-[17px]">{surat.nama}</strong>
                  {surat.klasifikasi ? (
                    <span className="text-[14px] text-(--sj-redup)">{surat.klasifikasi}</span>
                  ) : null}
                  <small className="text-[13px] font-semibold text-(--sj-oranye)">
                    Masa berlaku {surat.masaBerlakuBulan} {surat.satuanMasaBerlaku ?? "bulan"} ·{" "}
                    {formatNumber(surat.lampiran.length)} lampiran
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 text-(--sj-redup)">Belum ada jenis surat yang diterbitkan.</p>
          )}
        </section>

        <div className="rounded-(--sj-radius) border border-(--sj-garis) bg-(--sj-permukaan) p-6 shadow-(--sj-bayang)">
          {formulir}
        </div>
      </div>
    </div>
  );
}
