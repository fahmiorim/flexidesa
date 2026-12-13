import Link from "next/link";

import type { agendaMendatang } from "@/features/info-desa/agenda/application/agenda-use-cases";
import { agendaJamLabel } from "@/features/info-desa/agenda/domain/agenda";

import { dateParts } from "./bagian-agenda";
import { CetakJadwal } from "./cetak-jadwal";

type AgendaMendatang = Awaited<ReturnType<typeof agendaMendatang>>[number];

export function SampingAgenda({
  stats,
  selectedMonth,
  upcoming,
}: {
  stats: { total: number; done: number; ongoing: number; planned: number };
  selectedMonth: string;
  upcoming: AgendaMendatang[];
}) {
  return (
    <aside className="agd-samping grid min-w-0 gap-[9px] max-[950px]:grid-cols-2 max-[680px]:grid-cols-1">
      <section className="agd-stat rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_14px_#2445790d] max-[680px]:p-2.5">
        <h2 className="m-0 mb-2.5 font-(--public-heading-font) text-base font-black text-(--public-text)">
          ▥　Statistik Kegiatan
        </h2>
        <div className="agd-angka grid grid-cols-2 gap-2">
          <div className="grid grid-cols-[28px_1fr] items-center gap-x-[7px] gap-y-[2px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-2.5">
            <b className="row-span-2 grid h-[27px] w-[27px] place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[17px] text-(--public-primary)">
              ▦
            </b>
            <strong className="text-xl leading-none text-(--public-text) max-[680px]:text-lg">
              {stats.total}
            </strong>
            <span className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
              Total Kegiatan
            </span>
          </div>
          <div className="grid grid-cols-[28px_1fr] items-center gap-x-[7px] gap-y-[2px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-2.5">
            <b className="row-span-2 grid h-[27px] w-[27px] place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-secondary)_16%,transparent)] text-[17px] text-(--public-secondary)">
              ✓
            </b>
            <strong className="text-xl leading-none text-(--public-text) max-[680px]:text-lg">
              {stats.done}
            </strong>
            <span className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
              Sudah Dilaksanakan
            </span>
          </div>
          <div className="grid grid-cols-[28px_1fr] items-center gap-x-[7px] gap-y-[2px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-2.5">
            <b className="row-span-2 grid h-[27px] w-[27px] place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-accent)_18%,transparent)] text-[17px] text-(--public-accent)">
              ⌛
            </b>
            <strong className="text-xl leading-none text-(--public-text) max-[680px]:text-lg">
              {stats.ongoing}
            </strong>
            <span className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
              Sedang Berlangsung
            </span>
          </div>
          <div className="grid grid-cols-[28px_1fr] items-center gap-x-[7px] gap-y-[2px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_5%,transparent)] p-2.5">
            <b className="row-span-2 grid h-[27px] w-[27px] place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[17px] text-(--public-primary)">
              ◷
            </b>
            <strong className="text-xl leading-none text-(--public-text) max-[680px]:text-lg">
              {stats.planned}
            </strong>
            <span className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
              Dalam Perencanaan
            </span>
          </div>
        </div>
        <small className="mt-2 block text-[9px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
          Statistik untuk {selectedMonth}
        </small>
      </section>
      <section className="agd-mendatang rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_14px_#2445790d] max-[680px]:p-2.5">
        <h2 className="m-0 mb-2.5 font-(--public-heading-font) text-base font-black text-(--public-text)">
          ▦　Kegiatan Mendatang
        </h2>
        {upcoming.length ? (
          <div className="grid gap-1.5">
            {upcoming.slice(0, 3).map((item) => {
              const d = dateParts(item.mulai);
              return (
                <Link
                  key={item.id}
                  href={"/agenda/" + item.id}
                  className="grid grid-cols-[44px_minmax(0,1fr)_12px] items-center gap-2 rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-(--public-surface) p-[7px] text-(--public-text) no-underline"
                >
                  <span className="grid justify-items-center rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] p-[5px] text-(--public-primary)">
                    <b className="text-[17px] leading-none">{d.day}</b>
                    <small className="text-[9px]">{d.month}</small>
                  </span>
                  <div className="grid min-w-0 gap-1">
                    <strong className="line-clamp-2 overflow-hidden text-[10px] leading-[1.3]">
                      {item.judul}
                    </strong>
                    <small className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
                      ◷　
                      {agendaJamLabel(item.jamMulai, item.jamSelesai) ?? "Waktu belum diatur"}
                      　|　{item.lokasi ?? "Lokasi belum ditentukan"}
                    </small>
                  </div>
                  <b className="text-lg text-(--public-primary)">›</b>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="text-[10px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
            Belum ada agenda mendatang.
          </p>
        )}
        <Link
          className="mt-2.5 block text-center text-[11px] font-black text-(--public-primary) no-underline"
          href="/agenda"
        >
          Lihat Semua Kegiatan　→
        </Link>
      </section>
      <section className="agd-ajak rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_30%,transparent)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),var(--public-surface))] p-[15px] max-[950px]:self-start">
        <span className="float-left mr-[10px] mb-[6px] grid h-[50px] w-[50px] place-items-center rounded-xl bg-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] text-[30px] text-(--public-primary)">
          ▣
        </span>
        <h2 className="my-[2px] mb-[6px] text-[15px] font-black text-(--public-text)">
          Ikuti Setiap Kegiatan Desa
        </h2>
        <p className="m-0 mb-3 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
          Dapatkan informasi terbaru agenda dan kegiatan desa secara langsung.
        </p>
        <Link
          href="/masuk"
          className="flex clear-both justify-center rounded-[22px] bg-[linear-gradient(110deg,var(--public-primary),var(--public-accent))] p-2.5 text-[10px] font-black text-white no-underline"
        >
          ♧　Masuk untuk informasi warga
        </Link>
      </section>
      <section className="agd-unduh rounded-[13px] border border-[color-mix(in_srgb,var(--public-text)_10%,transparent)] bg-(--public-surface) p-[13px] max-[950px]:self-start">
        <h2 className="m-0 mb-[7px] text-sm text-(--public-text)">↓　Unduh Jadwal Kegiatan</h2>
        <p className="m-0 mb-2.5 text-[10px] leading-[1.5] text-[color-mix(in_srgb,var(--public-text)_70%,transparent)]">
          Jadwal kegiatan desa dapat dicetak atau disimpan melalui fitur cetak.
        </p>
        <CetakJadwal />
      </section>
    </aside>
  );
}
