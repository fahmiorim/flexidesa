// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ButtonLink } from "./button-link";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

afterEach(() => cleanup());

describe("ButtonLink", () => {
  it("memakai gaya tombol yang sama seperti Button", () => {
    render(
      <ButtonLink href="/penduduk" variant="ghost" size="sm">
        Ke Penduduk
      </ButtonLink>,
    );
    const tautan = screen.getByRole("link", { name: "Ke Penduduk" });
    expect(tautan.getAttribute("href")).toBe("/penduduk");
    expect(tautan.className).toContain("inline-flex");
    expect(tautan.className).toContain("text-slate-600 hover:bg-slate-100");
    expect(tautan.className).toContain("min-h-8 px-3 py-1.5 text-xs");
  });

  it("meneruskannya sebagai tautan biasa secara bawaan", () => {
    render(<ButtonLink href="/unduh">Unduh</ButtonLink>);
    expect(screen.getByRole("link", { name: "Unduh" }).className).toContain("bg-blue-600");
  });
});
