import type { daftarDokumenPublik } from "@/features/info-desa/publik/application/konten-publik";
import { isSafeDocumentLink } from "@/features/info-desa/publik/domain/dokumen";
import { mediaUrl } from "@/lib/media-url";

type DokumenWilayah = Awaited<ReturnType<typeof daftarDokumenPublik>>[number];

export function UnduhDokumenWilayah({
  dokumen,
  desaId,
}: {
  dokumen: DokumenWilayah[];
  desaId: number;
}) {
  return (
    <section className="my-[11px] mb-[23px] grid grid-cols-[65px_minmax(190px,1fr)_auto] items-center gap-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[linear-gradient(105deg,color-mix(in_srgb,var(--public-primary)_16%,transparent),color-mix(in_srgb,var(--public-primary)_5%,transparent)_55%,color-mix(in_srgb,var(--public-accent)_14%,transparent))] px-[17px] py-[14px] shadow-[0_5px_14px_#3e2a8510] max-[900px]:grid-cols-[55px_1fr] max-[640px]:mb-[17px] max-[640px]:grid-cols-[40px_1fr] max-[640px]:gap-2 max-[640px]:p-[11px]">
      <span className="text-[52px] leading-none text-(--public-accent) max-[640px]:text-[35px]">
        ▱
      </span>
      <div>
        <h2 className="mb-1 text-[19px] font-black max-[640px]:text-[14px]">
          Download Dokumen Wilayah
        </h2>
        <p className="m-0 text-[11px] leading-[1.45] text-(--public-text)/90 max-[640px]:text-[12px]">
          Unduh peta, data wilayah, dan dokumen terkait administrasi wilayah desa.
        </p>
      </div>
      <div className="flex flex-wrap justify-end gap-[7px] max-[900px]:col-start-2 max-[900px]:justify-start">
        {dokumen.length ? (
          dokumen.map((doc) => {
            const link =
              doc.tautan && isSafeDocumentLink(doc.tautan)
                ? doc.tautan
                : mediaUrl(doc.berkas, desaId);
            return link ? (
              <a
                key={doc.id}
                href={link}
                target="_blank"
                rel="noreferrer"
                className="rounded-[24px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-(--public-surface) px-[11px] py-[9px] text-[9px] font-extrabold whitespace-nowrap text-(--public-accent)"
              >
                {doc.nama} ↗
              </a>
            ) : (
              <span
                key={doc.id}
                className="rounded-[24px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-(--public-surface) px-[11px] py-[9px] text-[9px] font-extrabold whitespace-nowrap text-(--public-accent) max-[640px]:text-[12px] max-[640px]:whitespace-normal"
              >
                {doc.nama} · Berkas belum tersedia
              </span>
            );
          })
        ) : (
          <>
            <span className="rounded-[24px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-(--public-surface) px-[11px] py-[9px] text-[9px] font-extrabold whitespace-nowrap text-(--public-accent) max-[640px]:text-[12px] max-[640px]:whitespace-normal">
              Peta Wilayah (PDF) · Belum tersedia
            </span>
            <span className="rounded-[24px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-(--public-surface) px-[11px] py-[9px] text-[9px] font-extrabold whitespace-nowrap text-(--public-accent) max-[640px]:text-[12px] max-[640px]:whitespace-normal">
              Batas Wilayah (PDF) · Belum tersedia
            </span>
            <span className="rounded-[24px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-(--public-surface) px-[11px] py-[9px] text-[9px] font-extrabold whitespace-nowrap text-(--public-accent) max-[640px]:text-[12px] max-[640px]:whitespace-normal">
              Data Dusun (PDF) · Belum tersedia
            </span>
          </>
        )}
      </div>
    </section>
  );
}
