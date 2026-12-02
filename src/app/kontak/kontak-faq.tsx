"use client";

import { useState } from "react";

import type { FaqItem } from "@/features/info-desa/publik/domain/faq";

export function KontakFaq({ items }: { items: FaqItem[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-[7px]">
      {items.map(({ q, a }, i) => (
        <article
          key={q}
          className="overflow-hidden rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)]"
        >
          <button
            type="button"
            aria-expanded={active === i}
            onClick={() => setActive(active === i ? -1 : i)}
            className="flex w-full cursor-pointer justify-between gap-3 bg-[color-mix(in_srgb,var(--public-primary)_4%,var(--public-surface))] p-[11px] text-left text-[10px] font-[850] text-(--public-text)"
          >
            {q}
            <span className="text-(--public-primary)">{active === i ? "⌃" : "⌄"}</span>
          </button>
          {active === i ? (
            <p className="m-0 bg-[color-mix(in_srgb,var(--public-primary)_8%,var(--public-surface))] p-[10px] text-[10px] leading-[1.55] text-[color-mix(in_srgb,var(--public-text)_80%,transparent)]">
              {a}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
