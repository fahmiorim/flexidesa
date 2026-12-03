import Link from "next/link";
import { Fragment } from "react";

import { formatSkor, type RekapIdm } from "@/features/program-data-desa/idm/domain/idm";

/** Label pendek dimensi IDM agar muat di kolom sempit panel beranda. */
const LABEL_DIMENSI: Record<string, string> = {
  iks: "Sosial",
  ike: "Ekonomi",
  ikl: "Lingkungan",
};

/**
 * Ringkasan Status IDM di beranda.
 *
 * Menggantikan banner layanan lama: menampilkan skor dan status IDM desa aktif
 * beserta skor tiap dimensi, dengan tautan ke halaman status desa untuk rincian
 * indikator. Data berasal dari rekap IDM yang sudah dimuat halaman beranda.
 * Warna banner mengikuti token tema aktif; lencana ✓ hijau adalah warna
 * semantik sukses, sengaja dipertahankan.
 */
export function BannerIdm({
  namaDesa,
  rekapIdm,
  tahunIdm,
}: {
  namaDesa: string | null;
  rekapIdm: RekapIdm;
  tahunIdm: number;
}) {
  // Model konten Lapis 2: banner IDM hanya tampil bila skornya ada; bila
  // indikator belum diisi, seksinya hilang — tanpa bar "Belum ditetapkan".
  if (rekapIdm.skor === null) return null;

  return (
    <section className="my-[14px] grid grid-cols-[100px_1.1fr_2fr] items-center gap-4 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_35%,transparent)] bg-[linear-gradient(105deg,var(--public-primary),color-mix(in_srgb,var(--public-primary)_12%,var(--public-surface))_48%,var(--public-surface))] p-[13px_17px] max-[900px]:grid-cols-[80px_1fr] max-[620px]:grid-cols-[55px_1fr] max-[620px]:gap-[9px] max-[620px]:p-2.5">
      <div className="relative grid h-[70px] w-[78px] place-items-center rounded-[15px] bg-(--public-primary) text-[44px] text-white shadow-[inset_0_0_0_5px_rgba(255,255,255,0.19)] max-[620px]:h-[50px] max-[620px]:w-[50px] max-[620px]:text-[30px]">
        ◉
        <b className="absolute -right-1 -bottom-1 grid h-[27px] w-[27px] place-items-center rounded-full bg-[#00c779] text-[17px] text-white">
          ✓
        </b>
      </div>
      <div className="grid gap-[5px]">
        <strong className="text-[15px] leading-[1.2] max-[620px]:text-[12px]">
          Status IDM {namaDesa ?? "Desa"}
        </strong>
        <small className="text-[9px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)] max-[620px]:text-[12px]">
          {`Indeks Desa Membangun ${tahunIdm}: skor ${formatSkor(rekapIdm.skor)} dengan status ${
            rekapIdm.status ?? "belum ditetapkan"
          }. Skor adalah rata-rata tiga dimensi ketahanan desa.`}
        </small>
        <Link
          className="w-fit rounded-full bg-[color-mix(in_srgb,var(--public-surface)_80%,transparent)] px-[9px] py-[3px] text-[9px] font-black text-(--public-primary) hover:bg-(--public-surface) [.site[data-gelap=ya]_&]:bg-[color-mix(in_srgb,var(--public-accent)_88%,black)] [.site[data-gelap=ya]_&]:text-white"
          href="/desa/status-des"
        >
          Lihat Status IDM →
        </Link>
      </div>
      <div className="flex items-center justify-between gap-[7px] max-[900px]:col-span-full max-[620px]:gap-[3px]">
        {rekapIdm.dimensi.map((dimensi, index) => (
          <Fragment key={dimensi.id}>
            {index > 0 ? (
              <b className="text-[18px] text-(--public-text) max-[620px]:text-[12px]">·</b>
            ) : null}
            <span className="grid justify-items-center gap-[5px] text-(--public-primary) [.site[data-gelap=ya]_&]:text-(--public-accent) max-[620px]:text-[17px]">
              <strong className="text-[15px] font-black leading-none text-(--public-text)">
                {formatSkor(dimensi.skor)}
              </strong>
              <small className="max-w-[76px] text-center text-[8px] font-extrabold leading-[1.25] text-(--public-text) max-[620px]:max-w-[56px] max-[620px]:text-[7px]">
                {LABEL_DIMENSI[dimensi.id] ?? dimensi.label}
              </small>
            </span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export function TautanTerkait() {
  return (
    <section className="mt-1 mb-4">
      <h2 className="m-0 mb-2 font-(--public-heading-font) text-[11px] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]">
        — Tautan Terkait
      </h2>
      <div className="grid grid-cols-3 gap-2.5 max-[620px]:grid-cols-1">
        <a
          href="https://batubarakab.go.id"
          target="_blank"
          rel="noreferrer"
          className="grid gap-[3px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-(--public-surface) px-3 py-[9px] text-[10px] font-extrabold text-(--public-text) max-[620px]:text-[12px]"
        >
          🏛　Kabupaten Batu Bara{" "}
          <small className="pl-[25px] text-[9px] font-medium text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            batubarakab.go.id
          </small>
        </a>
        <a
          href="https://kemendesa.go.id"
          target="_blank"
          rel="noreferrer"
          className="grid gap-[3px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-(--public-surface) px-3 py-[9px] text-[10px] font-extrabold text-(--public-text) max-[620px]:text-[12px]"
        >
          🏢　Kementerian Desa{" "}
          <small className="pl-[25px] text-[9px] font-medium text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            kemendesa.go.id
          </small>
        </a>
        <a
          href="https://sdgs.kemendesa.go.id"
          target="_blank"
          rel="noreferrer"
          className="grid gap-[3px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-(--public-surface) px-3 py-[9px] text-[10px] font-extrabold text-(--public-text) max-[620px]:text-[12px]"
        >
          🌐　SDGs Desa{" "}
          <small className="pl-[25px] text-[9px] font-medium text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            sdgs.kemendesa.go.id
          </small>
        </a>
      </div>
    </section>
  );
}
