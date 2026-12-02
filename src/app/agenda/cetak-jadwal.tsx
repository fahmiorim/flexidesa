"use client";

export function CetakJadwal() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="w-full rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] p-[9px] text-[10px] font-extrabold text-(--public-text)"
    >
      Cetak Jadwal / Simpan PDF
    </button>
  );
}
