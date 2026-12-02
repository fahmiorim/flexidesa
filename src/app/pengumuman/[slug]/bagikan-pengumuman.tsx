"use client";

import { useState } from "react";

export function BagikanPengumuman({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  function open(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="mt-[13px] flex flex-wrap items-center gap-[7px] border-t border-[color-mix(in_srgb,var(--public-primary)_15%,transparent)] pt-[10px]">
      <strong className="mr-auto text-[11px] text-(--public-text) max-[620px]:mr-0 max-[620px]:w-full">
        ♧　Bagikan Pengumuman
      </strong>
      <button
        type="button"
        className="inline-flex cursor-pointer items-center justify-center rounded-lg border-0 bg-green-500 px-[11px] py-2 text-[10px] font-[850] text-white max-[620px]:flex-1 max-[620px]:px-[6px] max-[620px]:py-[9px]"
        onClick={() =>
          open(`https://wa.me/?text=${encodeURIComponent(title + " " + window.location.href)}`)
        }
      >
        WhatsApp
      </button>
      <button
        type="button"
        className="inline-flex cursor-pointer items-center justify-center rounded-lg border-0 bg-blue-600 px-[11px] py-2 text-[10px] font-[850] text-white max-[620px]:flex-1 max-[620px]:px-[6px] max-[620px]:py-[9px]"
        onClick={() =>
          open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
          )
        }
      >
        Facebook
      </button>
      <button
        type="button"
        className="inline-flex cursor-pointer items-center justify-center rounded-lg border-0 bg-sky-500 px-[11px] py-2 text-[10px] font-[850] text-white max-[620px]:flex-1 max-[620px]:px-[6px] max-[620px]:py-[9px]"
        onClick={() =>
          open(
            `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(title)}`,
          )
        }
      >
        Telegram
      </button>
      <button
        type="button"
        className="inline-flex cursor-pointer items-center justify-center rounded-lg border-0 bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[11px] py-2 text-[10px] font-[850] text-(--public-text) max-[620px]:flex-1 max-[620px]:px-[6px] max-[620px]:py-[9px]"
        onClick={copy}
      >
        {copied ? "Tersalin ✓" : "Salin Link"}
      </button>
    </div>
  );
}
