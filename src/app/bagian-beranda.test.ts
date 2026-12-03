import { describe, expect, it } from "vitest";

import { cleanText, potongKata } from "./bagian-beranda";

describe("potongKata", () => {
  it("teks yang muat dikembalikan utuh tanpa elipsis", () => {
    expect(potongKata("Selamat datang di desa kami.", 320)).toBe("Selamat datang di desa kami.");
  });

  it("memotong pada batas kata dan menutup dengan elipsis", () => {
    const teks = "Sambutan hangat dari Bapak Dr. Haji Ahmad Santoso untuk warga desa.";
    const hasil = potongKata(teks, 30);
    expect(hasil).toBe("Sambutan hangat dari Bapak…");
    expect(hasil.endsWith("…")).toBe(true);
    expect(hasil).not.toContain("Dr.");
  });

  it("tanpa spasi dalam jangkauan memotong keras pada batas", () => {
    expect(potongKata("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", 10)).toBe("aaaaaaaaaa…");
  });
});

describe("cleanText", () => {
  it("membersihkan tag HTML dan memotong pada batas kata", () => {
    const teks =
      "<p>Sambutan hangat dari Bapak Dr. Haji Ahmad Santoso untuk seluruh warga desa tercinta.</p>";
    const hasil = cleanText(teks, 40);
    expect(hasil).toBe("Sambutan hangat dari Bapak Dr. Haji…");
    expect(hasil).not.toContain("<p>");
  });

  it("teks pendek dikembalikan utuh", () => {
    expect(cleanText("Halo desa.")).toBe("Halo desa.");
  });

  it("nilai kosong menjadi string kosong", () => {
    expect(cleanText(null)).toBe("");
    expect(cleanText(undefined)).toBe("");
  });
});
