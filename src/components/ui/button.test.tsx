// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button, buttonClassName } from "./button";

afterEach(() => cleanup());

describe("Button", () => {
  it("memakai varian primary dan ukuran md secara bawaan", () => {
    render(<Button>Simpan</Button>);
    const tombol = screen.getByRole("button", { name: "Simpan" });
    expect(tombol.className).toContain("bg-blue-600");
    expect(tombol.className).toContain("px-4 py-2 text-sm");
    expect(tombol.className).not.toContain("min-h-8");
  });

  it("mendukung varian ghost, danger, danger-ghost, dan ukuran", () => {
    render(
      <>
        <Button variant="ghost">Batal</Button>
        <Button variant="danger">Hapus</Button>
        <Button variant="danger-ghost" size="sm">
          Hapus Cepat
        </Button>
        <Button variant="secondary" size="lg">
          Besar
        </Button>
      </>,
    );
    expect(screen.getByRole("button", { name: "Batal" }).className).toContain(
      "text-slate-600 hover:bg-slate-100",
    );
    expect(screen.getByRole("button", { name: "Hapus" }).className).toContain("bg-red-600");
    expect(screen.getByRole("button", { name: "Hapus Cepat" }).className).toContain(
      "border-red-200 bg-white text-red-700",
    );
    expect(screen.getByRole("button", { name: "Hapus Cepat" }).className).toContain(
      "min-h-8 px-3 py-1.5 text-xs",
    );
    expect(screen.getByRole("button", { name: "Besar" }).className).toContain("border-slate-300");
    expect(screen.getByRole("button", { name: "Besar" }).className).toContain(
      "min-h-12 px-5 py-3 text-base",
    );
  });

  it("menonaktifkan dan menandai busy saat loading", () => {
    render(<Button loading>Menyimpan</Button>);
    const tombol = screen.getByRole("button", { name: "Menyimpan" });
    expect((tombol as HTMLButtonElement).disabled).toBe(true);
    expect(tombol.className).toContain("cursor-wait");
    expect(tombol.getAttribute("aria-busy")).toBe("true");
  });

  it("mempertahankan perilaku lama: block dan className tambahan", () => {
    render(
      <Button block className="aksi-saya">
        Penuh
      </Button>,
    );
    const tombol = screen.getByRole("button", { name: "Penuh" });
    expect(tombol.className).toContain("w-full");
    expect(tombol.className).toContain("aksi-saya");
  });

  it("buttonClassName dipakai bersama oleh ButtonLink", () => {
    const ghostKecil = buttonClassName({ variant: "ghost", size: "sm" });
    expect(ghostKecil).toContain("text-slate-600 hover:bg-slate-100");
    expect(ghostKecil).toContain("min-h-8 px-3 py-1.5 text-xs");
    const bawaan = buttonClassName();
    expect(bawaan).toContain("bg-blue-600");
    expect(bawaan).toContain("px-4 py-2 text-sm");
  });
});
