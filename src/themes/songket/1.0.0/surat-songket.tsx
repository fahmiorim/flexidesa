import Link from "next/link";

import type { ThemeJenisSurat, ThemeSuratData } from "../../types";

/**
 * Halaman Layanan Surat `songket@1.0.0`.
 *
 * Meja layanan surat: kepala halaman zamrud berpola dengan ilustrasi
 * formulir, empat jaminan layanan, indeks jenis surat aktif (kode, masa
 * berlaku, jumlah lampiran), lalu formulir pengajuan interaktif yang tetap
 * berasal dari route lewat slot `formulir` — sehingga pencarian surat,
 * pemilihan kategori, langkah pengajuan, dan FAQ tidak diduplikasi atau
 * hilang.
 */
const MANFAAT = [
  { ikon: "ϟ", judul: "Mudah", teks: "Mulai pengajuan melalui Area Warga." },
  { ikon: "◷", judul: "Terarah", teks: "Ikuti tahapan pengajuan yang tersedia." },
  { ikon: "✓", judul: "Transparan", teks: "Informasi proses dapat dipantau melalui akun." },
  { ikon: "⌂", judul: "Layanan desa", teks: "Informasi layanan resmi pemerintah desa." },
];

const SATUAN: Readonly<Record<string, string>> = {
  d: "hari",
  w: "minggu",
  M: "bulan",
  y: "tahun",
};

export function SuratSongket({ villageName, location, jenisSurat, formulir }: ThemeSuratData) {
  return (
    <div className="block w-full" data-native="songket">
      <header className="relative overflow-hidden my-0 -mx-6 pt-8 px-6 pb-9.5 bg-(--sk-panel) text-[#ffffff] [&_.crumb]:text-[rgba(214,232,222,0.7)] [&_.crumb_a]:text-[rgba(226,240,232,0.92)] max-[620px]:my-0 max-[620px]:-mx-4 max-[620px]:pt-6 max-[620px]:px-4 max-[620px]:pb-7">
        <span
          className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_88%_8%,rgba(217,119,6,0.22)_0%,transparent_44%),radial-gradient(circle_at_6%_96%,rgba(16,185,129,0.16)_0%,transparent_44%)]"
          aria-hidden="true"
        />
        <div className="relative w-[min(1140px,100%)] mx-auto">
          <nav
            className="flex items-center gap-2 mb-3.5 text-[rgba(214,232,222,0.72)] text-xs font-semibold [&_a]:text-[rgba(214,232,222,0.9)] [&_[aria-current='page']]:text-[#fbd48d] crumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/layanan">Layanan</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Layanan Surat Online</span>
          </nav>

          <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-8 items-center mt-4.5 max-[900px]:grid-cols-1">
            <div>
              <p className="inline-block py-1 px-2.5 border border-[color-mix(in_srgb,var(--sk-emas)_42%,transparent)] rounded-full bg-[rgba(255,255,255,0.08)] text-[#fbd48d] text-[10px] font-extrabold tracking-[0.12em] uppercase">
                Pelayanan administrasi desa
              </p>
              <h1 className="mt-1.5 text-[#ffffff] text-[clamp(30px,4vw,44px)] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-[#fbd48d]">
                Layanan <em>Surat Online</em>
              </h1>
              <p className="mt-2 max-w-[64ch] text-[rgba(219,238,229,0.82)] text-sm leading-[1.7]">
                Pilih jenis surat, cek syarat, lalu ajukan lewat Area Warga
                {villageName ? ` ${villageName}` : ""}
                {location ? ` · ${location}` : ""}.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-4.5">
                <a
                  className="inline-flex items-center gap-2 py-[13px] px-5.5 rounded-[14px] bg-[color-mix(in_srgb,var(--sk-emas)_55%,#fde68a)] text-[#14180f] font-(--sk-kepala) text-[13px] font-extrabold shadow-[0_12px_32px_-24px_color-mix(in_srgb,var(--sk-emas)_48%,transparent)]"
                  href="#pilih-surat"
                >
                  Pilih jenis surat <span aria-hidden="true">→</span>
                </a>
                <Link
                  className="inline-flex items-center gap-2 py-[13px] px-5 border border-[rgba(255,255,255,0.26)] rounded-[14px] bg-[rgba(255,255,255,0.08)] text-[#ffffff] text-[13px] font-bold"
                  href="/masuk"
                >
                  Masuk / daftar akun
                </Link>
              </div>
            </div>

            <div
              className="relative flex items-center justify-center min-h-47.5 max-[900px]:hidden"
              aria-hidden="true"
            >
              <div className="flex flex-col gap-2.5 w-[min(230px,100%)] p-5 border border-[color-mix(in_srgb,var(--sk-emas)_45%,transparent)] rounded-[18px] bg-[rgba(255,255,255,0.94)] text-[#062c24] shadow-(--sk-bayang) rotate-[-3deg] [&_b]:text-[#92580a] [&_b]:font-(--sk-kepala) [&_b]:text-[11px] [&_b]:font-extrabold [&_b]:tracking-[0.1em] [&_b]:uppercase [&_i]:block [&_i]:h-[7px] [&_i]:rounded-[4px] [&_i]:bg-[#d7e3dd] [&_i:nth-child(3)]:w-[82%] [&_i:nth-child(4)]:w-[64%] [&_span]:self-end [&_span]:inline-flex [&_span]:items-center [&_span]:justify-center [&_span]:w-8.5 [&_span]:h-8.5 [&_span]:mt-1.5 [&_span]:rounded-full [&_span]:bg-(--sk-emas) [&_span]:text-[#14180f] [&_span]:text-base [&_span]:font-extrabold">
                <b>Formulir surat</b>
                <i />
                <i />
                <i />
                <i />
                <span>✓</span>
              </div>
              <span className="absolute right-[12%] bottom-1.5 inline-flex items-center justify-center w-11.5 h-11.5 rounded-[14px] bg-[#0a3d32] border-2 border-[color-mix(in_srgb,var(--sk-emas)_55%,transparent)] text-[#fbd48d] text-xl font-extrabold">
                ✓
              </span>
            </div>
          </div>
        </div>
      </header>

      <section
        className="grid grid-cols-4 gap-3 w-[min(1140px,100%)] -mt-5.5 mx-[auto] mb-0 py-0 px-6 relative max-[900px]:grid-cols-2 max-[900px]:mt-5 max-[620px]:grid-cols-1 max-[620px]:py-0 max-[620px]:px-4"
        aria-label="Jaminan layanan"
      >
        {MANFAAT.map((item) => (
          <article
            className="flex items-start gap-2.5 p-3.5 border border-(--sk-garis) rounded-(--sk-radius) bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [&_b]:block [&_b]:text-(--sk-tinta) [&_b]:font-(--sk-kepala) [&_b]:text-[13px] [&_small]:text-(--sk-redup) [&_small]:text-[11px] [&_small]:leading-normal"
            key={item.judul}
          >
            <span
              className="inline-flex items-center justify-center flex-[none] w-8.5 h-8.5 rounded-[11px] bg-[color-mix(in_srgb,var(--sk-emas)_18%,transparent)] text-(--sk-aksen-teks) text-[15px]"
              aria-hidden="true"
            >
              {item.ikon}
            </span>
            <div>
              <b>{item.judul}</b>
              <small>{item.teks}</small>
            </div>
          </article>
        ))}
      </section>

      <section
        className="w-[min(1140px,100%)] mt-6.5 mx-[auto] mb-0 p-5.5 border border-(--sk-garis) rounded-[calc(var(--sk-radius)_+_2px)] bg-(--sk-kartu) shadow-(--sk-bayang-kecil) [&_.galKosong]:border-(--sk-garis) [&_.galKosong]:bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] [&_.galKosong]:text-(--sk-redup) max-[620px]:p-4.5 suratJenis"
        aria-labelledby="songket-jenis-surat"
      >
        <header className="flex flex-wrap items-end justify-between gap-2.5 mb-4 pb-2.5 border-b border-b-(--sk-garis) [&_h2]:mt-1 [&_h2]:text-(--sk-tinta) [&_h2]:text-[clamp(17px,1.9vw,21px)] [&_h2]:font-extrabold">
          <div>
            <p className="block text-(--sk-emas) text-[11px] font-extrabold tracking-[0.14em] uppercase rubrik">
              Jenis layanan
            </p>
            <h2 id="songket-jenis-surat">Surat yang dapat diajukan</h2>
          </div>
          <span className="text-inherit text-[11px] font-bold opacity-75">
            {jenisSurat.length} jenis surat aktif
          </span>
        </header>

        {jenisSurat.length ? (
          <ul className="grid grid-cols-3 gap-3 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
            {jenisSurat.map((item) => (
              <li key={item.id}>
                <a
                  className="flex flex-col gap-1 h-full p-3.5 border border-(--sk-garis) rounded-[14px] bg-[color-mix(in_srgb,var(--sk-pekat)_3%,var(--sk-kartu))] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:translate-y-[-2px] hover:border-[color-mix(in_srgb,var(--sk-emas)_55%,transparent)] [&_strong]:text-(--sk-tinta) [&_strong]:font-(--sk-kepala) [&_strong]:text-[13px] [&_strong]:leading-[1.4]"
                  href="#pilih-surat"
                >
                  <span className="self-start py-0.5 px-2 rounded-[6px] bg-[color-mix(in_srgb,var(--sk-pekat)_10%,transparent)] text-(--sk-aksen-teks) font-(--sk-mono) text-[10px] font-bold">
                    {item.kode}
                  </span>
                  <strong>{item.nama}</strong>
                  <small className="text-(--sk-emas) text-[10px] font-bold">
                    {masaBerlaku(item)}
                    {item.lampiran.length
                      ? ` · ${item.lampiran.length} lampiran`
                      : " · tanpa lampiran"}
                  </small>
                  {item.klasifikasi ? (
                    <small className="text-(--sk-redup) text-[11px] leading-normal">
                      {item.klasifikasi}
                    </small>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-4.5 border border-dashed border-[rgba(255,255,255,0.22)] rounded-[12px] bg-[rgba(255,255,255,0.04)] text-[rgba(226,240,232,0.78)] text-[13px] leading-[1.6] [.suratJenis_+_&]:m-0 galKosong">
            Belum ada jenis surat yang dipublikasikan. Hubungi kantor desa untuk informasi layanan.
          </p>
        )}
      </section>

      <div className="w-[min(1140px,100%)] mt-6 mx-[auto] mb-0">{formulir}</div>
    </div>
  );
}

function masaBerlaku(item: ThemeJenisSurat): string {
  if (!item.masaBerlakuBulan) return "Masa berlaku tidak dibatasi";
  const satuan = item.satuanMasaBerlaku
    ? (SATUAN[item.satuanMasaBerlaku] ?? item.satuanMasaBerlaku)
    : "bulan";
  return `Berlaku ${item.masaBerlakuBulan} ${satuan}`;
}
