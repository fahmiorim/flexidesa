// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavGrup } from "./nav-grup";

afterEach(cleanup);

function pasang() {
  render(
    <div>
      <NavGrup label="Profil Desa" pemicuKelas="nav-pemicu" panelKelas="">
        <a href="/sejarah">Sejarah</a>
      </NavGrup>
      <button type="button">Di luar</button>
    </div>,
  );
  const pemicu = screen.getByRole("button", { name: /Profil Desa/ });
  const grup = pemicu.closest(".nav-grup") as HTMLElement;
  return { pemicu, grup };
}

describe("dropdown navbar (ketuk, klik, keyboard)", () => {
  it("ketuk/klik membuka lalu menutup panel", () => {
    const { pemicu, grup } = pasang();
    expect(pemicu.getAttribute("aria-expanded")).toBe("false");
    expect(grup.dataset.buka).toBeUndefined();
    fireEvent.click(pemicu);
    expect(pemicu.getAttribute("aria-expanded")).toBe("true");
    expect(grup.dataset.buka).toBe("ya");
    fireEvent.click(pemicu);
    expect(grup.dataset.buka).toBeUndefined();
  });

  it("Esc dan ketuk di luar menutup panel", () => {
    const { pemicu, grup } = pasang();
    fireEvent.click(pemicu);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(grup.dataset.buka).toBeUndefined();
    fireEvent.click(pemicu);
    fireEvent.pointerDown(screen.getByRole("button", { name: "Di luar" }));
    expect(grup.dataset.buka).toBeUndefined();
  });

  it("memilih tautan menutup panel dan panel terhubung lewat aria-controls", () => {
    const { pemicu, grup } = pasang();
    fireEvent.click(pemicu);
    const panel = document.getElementById(pemicu.getAttribute("aria-controls")!);
    expect(panel?.textContent).toContain("Sejarah");
    fireEvent.click(screen.getByText("Sejarah"));
    expect(grup.dataset.buka).toBeUndefined();
  });
});
