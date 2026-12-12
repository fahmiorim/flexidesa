import type { TataLayanan } from "@/themes/tata-halaman";

import { KatalogLayanan, type LayananKatalog } from "./katalog-layanan-client";

/**
 * Isi halaman Katalog Layanan di bawah kepala halaman. Susunan bagian,
 * filter, dan bentuk kartu diatur `data-tata` sesuai resep tema (lihat
 * `src/themes/tata-halaman.ts` dan blok `.lyn` di CSS).
 */
export function IsiLayanan({ tata, layanan }: { tata: TataLayanan; layanan: LayananKatalog[] }) {
  return (
    <div
      className="lyn mx-auto w-[min(1180px,calc(100%-40px))] pt-[14px] pb-[30px] max-[640px]:w-[calc(100%-24px)]"
      data-tata={tata}
    >
      <section
        className="lyn-unggul mb-[13px] grid grid-cols-4 rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-2 py-[13px] shadow-[0_4px_14px_rgb(26_58_112/0.05)] max-[980px]:grid-cols-2 max-[980px]:gap-2 max-[640px]:px-1 max-[640px]:py-2"
        aria-label="Keunggulan layanan"
      >
        <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
          <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[25px] font-black text-(--public-primary) max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
            ϟ
          </span>
          <div className="grid gap-1">
            <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">Mudah Diakses</b>
            <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
              Informasi layanan tersedia dalam satu portal.
            </small>
          </div>
        </article>
        <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
          <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] text-[25px] font-black text-(--public-accent) max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
            ◷
          </span>
          <div className="grid gap-1">
            <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">Informasi Jelas</b>
            <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
              Kenali jenis layanan dan cara pengajuannya.
            </small>
          </div>
        </article>
        <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
          <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[25px] font-black text-(--public-secondary) max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
            ✓
          </span>
          <div className="grid gap-1">
            <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">Transparan</b>
            <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
              Persyaratan layanan dapat dibaca sebelum mengajukan.
            </small>
          </div>
        </article>
        <article className="flex items-center gap-[10px] border-r border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] px-[13px] py-1 last:border-0 max-[980px]:px-3 max-[980px]:py-[6px] max-[640px]:gap-[7px] max-[640px]:p-[5px]">
          <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-[25px] font-black text-(--public-secondary) max-[640px]:h-[33px] max-[640px]:w-[33px] max-[640px]:text-[19px]">
            ⌂
          </span>
          <div className="grid gap-1">
            <b className="text-[11px] text-(--public-text) max-[640px]:text-xs">Layanan Desa</b>
            <small className="text-[9px] leading-[1.4] text-(--public-text)/70 max-[640px]:text-xs">
              Informasi resmi dari pemerintah desa.
            </small>
          </div>
        </article>
      </section>
      <KatalogLayanan layanan={layanan} />
      <section className="lyn-alur mt-[13px] rounded-[14px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[17px]">
        <div className="mb-[13px] flex items-center gap-[10px]">
          <span className="grid h-[38px] w-[38px] flex-none place-items-center text-[30px] font-black text-(--public-primary)">
            ⌘
          </span>
          <div>
            <h2 className="m-0 text-xl font-[950] tracking-[-0.035em] text-(--public-text) max-[640px]:text-[17px]">
              Alur Mengakses Layanan Desa
            </h2>
            <p className="m-0 mt-1 text-[10px] text-(--public-text)/70">
              Langkah umum untuk mendapatkan informasi dan mengajukan layanan.
            </p>
          </div>
        </div>
        <div className="lyn-langkah-daftar grid grid-cols-5 gap-[10px] max-[640px]:grid-cols-2">
          {[
            ["♙", "1. Pilih Layanan", "Temukan layanan sesuai kebutuhan Anda."],
            ["▤", "2. Baca Persyaratan", "Periksa ketentuan dan dokumen yang diperlukan."],
            ["✎", "3. Siapkan Data", "Lengkapi data dan dokumen pendukung."],
            ["✓", "4. Ajukan Layanan", "Masuk ke akun warga untuk pengajuan online."],
            ["⇩", "5. Pantau Proses", "Periksa informasi dan status melalui Area Warga."],
          ].map(([icon, title, description], index) => (
            <article
              key={title}
              className="lyn-langkah grid justify-items-center gap-[6px] rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] px-[9px] py-3 text-center max-[640px]:last:col-[1/-1]"
            >
              <span
                className={
                  index === 2 || index === 3
                    ? "grid h-[43px] w-[43px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-accent)_12%,transparent)] text-2xl text-(--public-accent)"
                    : index === 4
                      ? "grid h-[43px] w-[43px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-secondary)_14%,transparent)] text-2xl text-(--public-secondary)"
                      : "grid h-[43px] w-[43px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-2xl text-(--public-primary)"
                }
              >
                {icon}
              </span>
              <b className="text-[10px] text-(--public-text)">{title}</b>
              <p className="m-0 text-[9px] leading-[1.45] text-(--public-text)/70">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="lyn-bantuan mt-[13px] flex items-center gap-4 rounded-[14px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary)_55%,var(--public-accent))] px-[22px] py-[17px] text-white max-[640px]:flex-col max-[640px]:items-start max-[640px]:p-[15px]">
        <div
          className="grid h-[65px] w-[74px] flex-none place-items-center rounded-xl border border-white/30 bg-white/10 text-[29px] max-[640px]:hidden"
          aria-hidden="true"
        >
          ▤　✓
        </div>
        <div className="flex-1">
          <h2 className="m-0 mb-[5px] text-[19px] font-[950]">Butuh Bantuan Layanan?</h2>
          <p className="m-0 max-w-[530px] text-[10px] leading-[1.5] text-white/85">
            Hubungi pemerintah desa jika membutuhkan informasi lebih lanjut mengenai layanan dan
            persyaratannya.
          </p>
        </div>
        <a
          href="/kontak"
          className="rounded-[9px] border border-white/60 bg-white px-[14px] py-[10px] text-center text-[10px] font-black text-(--public-primary) max-[640px]:w-full"
        >
          Hubungi Pemerintah Desa　→
        </a>
      </section>
    </div>
  );
}
