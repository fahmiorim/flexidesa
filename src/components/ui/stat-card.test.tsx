// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StatCard, StatGrid } from "./stat-card";

afterEach(() => cleanup());

describe("StatGrid/StatCard", () => {
  it("merender grid tiga kolom secara bawaan", () => {
    render(
      <StatGrid>
        <StatCard label="Total" value="10" />
      </StatGrid>,
    );
    const grid = document.querySelector("section");
    expect(grid).not.toBeNull();
    expect(grid?.className).toContain("grid grid-cols-1 gap-4");
    expect(grid?.className).toContain("xl:grid-cols-3");
    expect(grid?.className).not.toContain("xl:grid-cols-4");
  });

  it("mendukung grid empat kolom", () => {
    render(
      <StatGrid columns={4}>
        <StatCard label="Total" value="10" />
      </StatGrid>,
    );
    expect(document.querySelector("section")?.className).toContain("xl:grid-cols-4");
  });

  it("merender label, nilai, catatan, ikon, tone, dan varian utama", () => {
    render(
      <StatCard
        icon={<svg />}
        label="Penduduk"
        note="1.389 terdata"
        tone="hijau"
        utama
        value="1.389"
      />,
    );
    expect(screen.getByText("Penduduk").className).toContain("text-sm font-medium text-slate-500");
    expect(screen.getByText("1.389").className).toContain("text-2xl font-bold");
    expect(screen.getByText("1.389 terdata").className).toContain("text-xs text-slate-500");
    const card = document.querySelector("article");
    expect(card?.className).toContain("ring-1 ring-blue-100");
    const ikon = document.querySelector("article span[aria-hidden='true']");
    expect(ikon?.className).toContain("bg-green-50 text-green-700");
  });

  it("membatasi progres ke rentang 0–100", () => {
    render(
      <>
        <StatCard label="A" progress={140} value={1} />
        <StatCard label="B" progress={-20} value={2} />
      </>,
    );
    const bars = document.querySelectorAll<HTMLElement>("article .bg-blue-600");
    expect(bars[0]?.style.width).toBe("100%");
    expect(bars[1]?.style.width).toBe("0%");
  });
});
