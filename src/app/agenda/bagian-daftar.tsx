import Link from "next/link";

import { agendaJamLabel } from "@/features/info-desa/agenda/domain/agenda";
import { plainText } from "@/lib/plain-text";

import { dateParts, type AgendaItem } from "./bagian-agenda";

export function DaftarAgenda({
  pageItems,
  total,
  totalPages,
  currentPage,
  href,
}: {
  pageItems: AgendaItem[];
  total: number;
  totalPages: number;
  currentPage: number;
  href: (overrides: Record<string, string | null>) => string;
}) {
  return (
    <section className="agd-daftar rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-3.5 shadow-[0_4px_14px_#2445790d] max-[680px]:p-2.5">
      <div className="mb-3 flex items-center justify-between gap-2.5 max-[680px]:items-start">
        <div>
          <h2 className="m-0 font-(--public-heading-font) text-[19px] font-black tracking-[-0.04em] text-(--public-text) max-[680px]:text-base">
            ☷　Daftar Agenda Kegiatan
          </h2>
          <p className="mt-1 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
            Daftar seluruh agenda kegiatan desa yang direncanakan dan sedang berlangsung.
          </p>
        </div>
        <span className="rounded-[20px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-[9px] py-[6px] text-[10px] font-black text-(--public-primary) max-[680px]:text-xs">
          {total} agenda
        </span>
      </div>
      {pageItems.length ? (
        <div className="agd-butir grid">
          {pageItems.map((item) => {
            const date = dateParts(item.mulai);
            const time = agendaJamLabel(item.jamMulai, item.jamSelesai);
            return (
              <article
                key={item.id}
                className="agd-item grid grid-cols-[51px_minmax(110px,0.8fr)_minmax(0,1.2fr)] gap-[9px] border-b border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] py-2.5 last:border-b-0 max-[680px]:grid-cols-[43px_minmax(0,1fr)] max-[680px]:gap-2"
              >
                <div className="agd-tgl grid min-h-[78px] content-center justify-items-center rounded-[9px] bg-[linear-gradient(145deg,var(--public-primary),var(--public-accent))] text-white shadow-[0_4px_9px_color-mix(in_srgb,var(--public-primary)_25%,transparent)] max-[680px]:row-span-2">
                  <b className="text-[23px] leading-none">{date.day}</b>
                  <span className="text-[10px]">{date.month}</span>
                  <small className="text-[9px]">{date.year}</small>
                </div>
                <div
                  className="agd-gbr grid min-h-[100px] place-items-center overflow-hidden rounded-[9px] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--public-primary)_20%,transparent),color-mix(in_srgb,var(--public-accent)_20%,transparent))] max-[680px]:hidden"
                  aria-hidden="true"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-[13px] bg-(--public-surface) text-[29px] text-(--public-primary) shadow-[0_5px_13px_#22385b20]">
                    ▦
                  </span>
                </div>
                <div className="agd-teks grid min-w-0 content-start gap-1.5">
                  <div className="flex items-start justify-between gap-[7px]">
                    <h3 className="m-0 text-[13px] leading-[1.3] font-black text-(--public-text) max-[680px]:text-xs">
                      {item.judul}
                    </h3>
                    <span
                      className={
                        item.status === "rencana"
                          ? "agd-status flex-none rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] px-2 py-[5px] text-[9px] font-black text-(--public-primary)"
                          : item.status === "berlangsung"
                            ? "agd-status flex-none rounded-[7px] bg-(--public-accent) px-2 py-[5px] text-[9px] font-black text-white"
                            : "agd-status flex-none rounded-[7px] bg-[color-mix(in_srgb,var(--public-text)_10%,transparent)] px-2 py-[5px] text-[9px] font-black text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]"
                      }
                    >
                      {item.status === "rencana"
                        ? "Rencana"
                        : item.status === "berlangsung"
                          ? "Berlangsung"
                          : "Selesai"}
                    </span>
                  </div>
                  <p className="m-0 text-[10px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)] max-[680px]:text-xs">
                    ◷　{time ?? "Waktu belum ditentukan"}　⌖　
                    {item.lokasi ?? "Lokasi belum ditentukan"}
                  </p>
                  <p className="m-0 line-clamp-3 overflow-hidden text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)] max-[680px]:text-xs">
                    {plainText(item.deskripsi) ||
                      "Informasi lebih lanjut mengenai kegiatan ini dapat dilihat pada detail agenda."}
                  </p>
                  <Link
                    href={"/agenda/" + item.id}
                    className="justify-self-end rounded-[20px] border border-(--public-primary) px-[13px] py-[7px] text-[10px] font-black text-(--public-primary) no-underline max-[680px]:justify-self-start"
                  >
                    Lihat Detail　→
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid justify-items-center px-[15px] py-[35px] text-center">
          <span className="text-[30px] text-(--public-primary)">▦</span>
          <h3 className="my-2 text-[15px] text-(--public-text)">
            Belum ada agenda pada periode ini
          </h3>
          <p className="text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
            Belum ada kegiatan yang dipublikasikan sesuai filter yang dipilih.
          </p>
          <Link href="/agenda" className="text-[11px] font-black text-(--public-primary)">
            Hapus Filter →
          </Link>
        </div>
      )}
      {totalPages > 1 ? (
        <nav
          className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
          aria-label="Halaman agenda"
        >
          {currentPage > 1 ? (
            <Link
              href={href({ page: String(currentPage - 1), hari: null })}
              className="grid min-h-[30px] min-w-[30px] place-items-center rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[9px] text-[10px] text-(--public-text) no-underline aria-current-page:bg-(--public-primary) aria-current-page:text-white"
            >
              ‹ Sebelumnya
            </Link>
          ) : (
            <span className="grid min-h-[30px] min-w-[30px] place-items-center rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[9px] text-[10px] text-[color-mix(in_srgb,var(--public-text)_45%,transparent)]">
              ‹ Sebelumnya
            </span>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={href({ page: String(n), hari: null })}
              aria-current={n === currentPage ? "page" : undefined}
              className="grid min-h-[30px] min-w-[30px] place-items-center rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[9px] text-[10px] text-(--public-text) no-underline aria-current-page:bg-(--public-primary) aria-current-page:text-white"
            >
              {n}
            </Link>
          ))}
          {currentPage < totalPages ? (
            <Link
              href={href({ page: String(currentPage + 1), hari: null })}
              className="grid min-h-[30px] min-w-[30px] place-items-center rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[9px] text-[10px] text-(--public-text) no-underline aria-current-page:bg-(--public-primary) aria-current-page:text-white"
            >
              Selanjutnya ›
            </Link>
          ) : (
            <span className="grid min-h-[30px] min-w-[30px] place-items-center rounded-lg border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) px-[9px] text-[10px] text-[color-mix(in_srgb,var(--public-text)_45%,transparent)]">
              Selanjutnya ›
            </span>
          )}
        </nav>
      ) : null}
    </section>
  );
}
