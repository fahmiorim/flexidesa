"use client";

export function PrintApbdesButton() {
  return (
    <button
      type="button"
      className="cursor-pointer rounded-3xl border border-(--public-primary) bg-(--public-surface) px-[18px] py-[10px] text-[11px] font-black text-(--public-primary) hover:bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] max-[720px]:w-full"
      onClick={() => window.print()}
    >
      ↓　Unduh APBDes (PDF)
    </button>
  );
}
