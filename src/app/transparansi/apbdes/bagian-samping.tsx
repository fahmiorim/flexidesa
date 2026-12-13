import Link from "next/link";

import { palette, type DokumenApbdes, type LaporanApbdes } from "./bagian-apbdes";

function tanggal(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Tanggal tidak tersedia"
    : new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(date);
}

export function InformasiApbdes({
  tahun,
  jumlahDokumen,
}: {
  tahun: number;
  jumlahDokumen: number;
}) {
  return (
    <section className="apb-info min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-3">
      <div className="mb-[11px] flex items-center gap-[9px]">
        <span className="grid h-[33px] w-[33px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ⓘ
        </span>
        <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
          Informasi APBDes
        </h2>
      </div>
      <p className="m-0 mb-[10px] text-[11px] leading-[1.55] text-(--public-text)">
        APBDes merupakan rencana keuangan tahunan pemerintah desa yang ditetapkan melalui peraturan
        desa dan menjadi dasar pelaksanaan pembangunan serta pelayanan masyarakat.
      </p>
      <div className="grid grid-cols-[31px_minmax(0,1fr)] gap-2 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[10px]">
        <span className="text-center text-[22px] text-(--public-primary)">⚖</span>
        <div className="grid gap-[3px]">
          <strong className="text-[11px] text-(--public-text)">Dasar Pengelolaan</strong>
          <small className="text-[10px] leading-[1.4] text-(--public-text)/70">
            Pengelolaan keuangan desa mengikuti ketentuan peraturan perundang-undangan yang berlaku.
          </small>
        </div>
      </div>
      <div className="grid grid-cols-[31px_minmax(0,1fr)] gap-2 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[10px]">
        <span className="text-center text-[22px] text-(--public-primary)">▤</span>
        <div className="grid gap-[3px]">
          <strong className="text-[11px] text-(--public-text)">Dokumen Penetapan</strong>
          <small className="text-[10px] leading-[1.4] text-(--public-text)/70">
            {jumlahDokumen
              ? jumlahDokumen + " dokumen laporan diserahkan untuk tahun " + tahun
              : "Dokumen penetapan belum diunggah atau belum diserahkan."}
          </small>
        </div>
      </div>
      <div className="grid grid-cols-[31px_minmax(0,1fr)] gap-2 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[10px]">
        <span className="text-center text-[22px] text-(--public-primary)">▦</span>
        <div className="grid gap-[3px]">
          <strong className="text-[11px] text-(--public-text)">Tahun Anggaran</strong>
          <small className="text-[10px] leading-[1.4] text-(--public-text)/70">{tahun}</small>
        </div>
      </div>
      <div className="grid grid-cols-[31px_minmax(0,1fr)] gap-2 border-t border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-[10px]">
        <span
          className={
            jumlahDokumen
              ? "text-center text-[22px] text-(--public-secondary)"
              : "text-center text-[22px] text-(--public-accent)"
          }
        >
          {jumlahDokumen ? "✓" : "!"}
        </span>
        <div className="grid gap-[3px]">
          <strong className="text-[11px] text-(--public-text)">Status Dokumen</strong>
          <small className="text-[10px] leading-[1.4] text-(--public-text)/70">
            {jumlahDokumen
              ? "Terdapat dokumen yang telah diserahkan"
              : "Belum ada dokumen APBDes yang diserahkan"}
          </small>
        </div>
      </div>
    </section>
  );
}

export function DokumenApbdesTerkait({ dokumen }: { dokumen: DokumenApbdes[] }) {
  return (
    <section
      id="dokumen"
      className="apb-dokumen min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-3"
    >
      <div className="mb-2 flex items-center gap-[9px]">
        <span className="grid h-[33px] w-[33px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ▱
        </span>
        <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
          Dokumen Terkait
        </h2>
      </div>
      {dokumen.length ? (
        <div className="grid gap-[7px]">
          {dokumen.map((doc) => (
            <article
              key={doc.id}
              className="grid grid-cols-[34px_minmax(0,1fr)_28px] items-center gap-2 rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-2"
            >
              <span className="grid h-9 w-8 place-items-center rounded-md bg-[color-mix(in_srgb,var(--public-accent)_16%,transparent)] text-[9px] font-[950] text-(--public-accent)">
                PDF
              </span>
              <div className="grid min-w-0 gap-[3px]">
                <strong className="text-[10px] text-(--public-text) [overflow-wrap:anywhere]">
                  {doc.judul}
                </strong>
                <small className="text-[9px] leading-[1.35] text-(--public-text)/70">
                  {doc.tahun} · {doc.semesterLabel} · Diserahkan {tanggal(doc.diserahkanPada)}
                </small>
              </div>
              <Link
                href={"/desa/apbdes/dokumen/" + doc.id + "/berkas"}
                aria-label={"Unduh " + doc.judul}
                className="grid h-11 w-11 place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-xl font-black text-(--public-primary)"
              >
                ↓
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Belum ada dokumen APBDes yang dipublikasikan untuk tahun ini. Dokumen akan muncul setelah
          Admin Desa mengunggah dan mencatat penyerahannya.
        </p>
      )}
      <Link
        className="mt-[10px] block rounded-[22px] border border-(--public-primary) p-[9px] text-center text-[10px] font-black text-(--public-primary)"
        href="/dokumen"
      >
        Lihat Semua Dokumen　→
      </Link>
    </section>
  );
}

export function GrafikRealisasi({
  bidang,
  maxBar,
}: {
  bidang: LaporanApbdes["bidang"];
  maxBar: number;
}) {
  return (
    <section className="apb-grafik min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_13px_rgb(30_67_128/0.05)] print:break-inside-avoid print:shadow-none max-[720px]:p-3">
      <div className="mb-[11px] flex items-center gap-[9px]">
        <span className="grid h-[33px] w-[33px] flex-none place-items-center text-[26px] font-black text-(--public-primary)">
          ◔
        </span>
        <h2 className="m-0 text-base font-[950] tracking-[-0.03em] text-(--public-text) max-[720px]:text-sm">
          Grafik Realisasi Belanja
        </h2>
      </div>
      <div className="mb-2 flex justify-end gap-[13px] text-[9px] text-(--public-text)/70">
        <span className="flex items-center gap-[5px]">
          <i className="h-[9px] w-[9px] rounded-[3px] bg-slate-300" />
          Rencana
        </span>
        <span className="flex items-center gap-[5px]">
          <i className="h-[9px] w-[9px] rounded-[3px] bg-(--public-primary)" />
          Realisasi
        </span>
      </div>
      {bidang.length ? (
        <div className="grid min-h-[190px] grid-cols-5 items-end gap-[7px] border-b border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_35px,color-mix(in_srgb,var(--public-text)_8%,transparent)_36px)] px-[5px] pt-3 max-[720px]:min-h-[160px]">
          {bidang.map((row, index) => (
            <div
              className="grid min-w-0 grid-rows-[145px_auto] items-end gap-[7px] text-center max-[720px]:grid-rows-[120px_auto]"
              key={row.kode}
            >
              <div className="flex h-[145px] items-end justify-center gap-1 max-[720px]:h-[120px]">
                <i
                  className="block min-h-[1px] w-[min(34%,22px)] rounded-t-[5px] bg-slate-300"
                  style={{ height: (Number(row.anggaran) / maxBar) * 100 + "%" }}
                />
                <b
                  className="block min-h-[1px] w-[min(34%,22px)] rounded-t-[5px]"
                  style={{
                    height: (Number(row.realisasi) / maxBar) * 100 + "%",
                    background: palette[index % palette.length],
                  }}
                />
              </div>
              <small className="line-clamp-2 min-h-[28px] overflow-hidden text-[8px] leading-[1.3] text-(--public-text)/75">
                {row.uraian}
              </small>
            </div>
          ))}
        </div>
      ) : (
        <p className="p-[14px] text-[10px] leading-[1.5] text-(--public-text)/60">
          Grafik muncul setelah data bidang belanja tersedia.
        </p>
      )}
    </section>
  );
}
