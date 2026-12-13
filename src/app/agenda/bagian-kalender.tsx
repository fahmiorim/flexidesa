import Link from "next/link";

import { BULAN, type AgendaItem } from "./bagian-agenda";

export function KalenderAgenda({
  cells,
  eventDays,
  selectedDay,
  selectedItems,
  selectedMonth,
  month,
  tahun,
  hariIni,
  bulanIni,
  tahunIni,
  canPrevious,
  previous,
  canNext,
  next,
  href,
}: {
  cells: (number | null)[];
  eventDays: Set<number>;
  selectedDay: number | null;
  selectedItems: AgendaItem[];
  selectedMonth: string;
  month: number;
  tahun: number;
  hariIni: number;
  bulanIni: number;
  tahunIni: number;
  canPrevious: boolean;
  previous: { tahun: number; bulan: number };
  canNext: boolean;
  next: { tahun: number; bulan: number };
  href: (overrides: Record<string, string | null>) => string;
}) {
  return (
    <section className="agd-kalender rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-3.5 shadow-[0_4px_14px_#2445790d] max-[680px]:p-2.5">
      <div className="mb-3 flex items-center justify-between gap-3 max-[680px]:flex-col max-[680px]:items-start">
        <div>
          <h2 className="m-0 font-(--public-heading-font) text-[19px] font-black tracking-[-0.04em] text-(--public-text) max-[680px]:text-base">
            ▦　Kalender Kegiatan
          </h2>
          <p className="mt-1 text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
            Lihat jadwal kegiatan desa dalam tampilan kalender interaktif.
          </p>
        </div>
        <div className="flex items-center gap-[7px] rounded-[30px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-1">
          {canPrevious ? (
            <Link
              href={href({
                bulan: String(previous.bulan),
                tahun: String(previous.tahun),
                hari: null,
                page: null,
              })}
              aria-label="Bulan sebelumnya"
              className="grid h-[31px] w-[31px] place-items-center rounded-full bg-(--public-surface) text-[23px] text-(--public-primary) no-underline shadow-[0_2px_6px_#1a3b6b15]"
            >
              ‹
            </Link>
          ) : (
            <span className="grid h-[31px] w-[31px] place-items-center rounded-full bg-(--public-surface) text-[23px] text-[color-mix(in_srgb,var(--public-text)_45%,transparent)] shadow-[0_2px_6px_#1a3b6b15]">
              ‹
            </span>
          )}
          <strong className="min-w-[115px] text-center text-[11px] text-(--public-text)">
            {selectedMonth}
          </strong>
          {canNext ? (
            <Link
              href={href({
                bulan: String(next.bulan),
                tahun: String(next.tahun),
                hari: null,
                page: null,
              })}
              aria-label="Bulan berikutnya"
              className="grid h-[31px] w-[31px] place-items-center rounded-full bg-(--public-surface) text-[23px] text-(--public-primary) no-underline shadow-[0_2px_6px_#1a3b6b15]"
            >
              ›
            </Link>
          ) : (
            <span className="grid h-[31px] w-[31px] place-items-center rounded-full bg-(--public-surface) text-[23px] text-[color-mix(in_srgb,var(--public-text)_45%,transparent)] shadow-[0_2px_6px_#1a3b6b15]">
              ›
            </span>
          )}
        </div>
      </div>
      <div className="agd-kal-isi grid grid-cols-[minmax(0,1.12fr)_minmax(220px,0.9fr)] gap-2.5 max-[680px]:grid-cols-1">
        <div className="agd-sel grid grid-cols-7 gap-1 rounded-[11px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-[7px] max-[680px]:gap-[3px]">
          {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
            <b
              key={d}
              className="grid min-h-7 place-items-center rounded-md bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[10px] text-(--public-text)"
            >
              {d}
            </b>
          ))}
          {cells.map((day, i) =>
            day ? (
              <Link
                key={i}
                href={href({ hari: String(day), page: null })}
                aria-current={day === selectedDay ? "date" : undefined}
                className={
                  (day === selectedDay
                    ? "relative grid min-h-[42px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[linear-gradient(145deg,var(--public-primary),var(--public-accent))] text-[11px] font-extrabold text-white no-underline shadow-[0_4px_9px_#6825dc44] max-[680px]:min-h-[36px]"
                    : eventDays.has(day)
                      ? "relative grid min-h-[42px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-primary)_35%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[11px] font-extrabold text-(--public-text) no-underline max-[680px]:min-h-[36px]"
                      : "relative grid min-h-[42px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-(--public-surface) text-[11px] font-extrabold text-(--public-text) no-underline max-[680px]:min-h-[36px]") +
                  (day === hariIni && month === bulanIni && tahun === tahunIni
                    ? " outline-2 outline-(--public-accent) outline-offset-[-2px]"
                    : "")
                }
              >
                {day}
                {eventDays.has(day) ? (
                  <i
                    className={
                      day === selectedDay
                        ? "absolute bottom-1 h-[5px] w-[5px] rounded-full bg-white"
                        : "absolute bottom-1 h-[5px] w-[5px] rounded-full bg-(--public-primary)"
                    }
                  />
                ) : null}
              </Link>
            ) : (
              <span
                key={i}
                className="relative grid min-h-[42px] place-items-center rounded-[7px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-(--public-surface) text-[11px] font-extrabold text-(--public-text) max-[680px]:min-h-[36px]"
              />
            ),
          )}
        </div>
        <section className="agd-hari flex min-w-0 flex-col gap-2 rounded-[11px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] p-[11px] max-[680px]:min-h-[90px]">
          <h3 className="m-0 rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] p-[9px] text-[11px] font-black text-(--public-text)">
            ▦　Kegiatan pada{" "}
            {selectedDay ? selectedDay + " " + BULAN[month - 1] : "tanggal pilihan"}
          </h3>
          {selectedDay ? (
            selectedItems.length ? (
              <div className="grid gap-[7px]">
                {selectedItems.map((item) => (
                  <Link
                    key={item.id}
                    href={"/agenda/" + item.id}
                    className="grid grid-cols-[74px_minmax(0,1fr)] gap-[7px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-(--public-surface) p-2 text-(--public-text) no-underline"
                  >
                    <span className="grid content-center gap-1 rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] p-[5px] text-center text-(--public-primary)">
                      <b className="text-[10px]">{item.jamMulai ?? "Waktu belum diatur"}</b>
                      <small className="text-[9px]">
                        {item.lokasi ?? "Lokasi belum ditentukan"}
                      </small>
                    </span>
                    <strong className="self-center text-[10px] leading-[1.3]">{item.judul}</strong>
                    <em className="col-start-2 text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] not-italic">
                      {item.kategori}
                    </em>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="my-auto text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                Belum ada kegiatan pada tanggal ini.
              </p>
            )
          ) : (
            <p className="my-auto text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
              Pilih tanggal bertanda titik untuk melihat jadwal kegiatannya.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
