import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { simpanUnggahanMedia } from "./media-storage";

vi.mock("server-only", () => ({}));

vi.mock("node:fs/promises", () => ({
  mkdir: vi.fn(),
  writeFile: vi.fn(),
  readFile: vi.fn(),
  readdir: vi.fn(),
  stat: vi.fn(),
  unlink: vi.fn(),
}));

vi.mock("@/db", () => {
  const limit = vi.fn(async () => [{ kuotaMediaMb: null }]);
  const where = vi.fn(() => ({ limit }));
  const from = vi.fn(() => ({ where }));
  const pool = {
    getConnection: vi.fn(async () => ({
      query: vi.fn(async () => [[{ ok: 1 }]]),
      release: vi.fn(),
    })),
  };
  return { db: { select: vi.fn(() => ({ from })) }, pool };
});

const { writeFile } = await import("node:fs/promises");

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00]);
const pdf = new TextEncoder().encode("%PDF-1.7\n1 0 obj\n");

describe("simpanUnggahanMedia", () => {
  afterEach(() => vi.restoreAllMocks());

  beforeEach(() => vi.clearAllMocks());

  it("menolak berkas yang isinya tidak cocok dengan MIME kiriman", async () => {
    await expect(
      simpanUnggahanMedia(1, "umum", {
        nama: "gambar.png",
        mime: "image/png",
        ukuran: pdf.length,
        isi: pdf,
      }),
    ).rejects.toThrow("tidak sesuai");

    expect(writeFile).not.toHaveBeenCalled();
  });

  it("menolak isi yang bukan media meski MIME diizinkan", async () => {
    await expect(
      simpanUnggahanMedia(1, "umum", {
        nama: "logo.png",
        mime: "image/png",
        ukuran: 20,
        isi: new TextEncoder().encode("<?php echo 1; ?>"),
      }),
    ).rejects.toThrow("tidak dikenali");

    expect(writeFile).not.toHaveBeenCalled();
  });

  it("menyimpan berkas sah dengan ekstensi dari MIME tervalidasi", async () => {
    const hasil = await simpanUnggahanMedia(1, "umum", {
      nama: "logo.php",
      mime: "image/png",
      ukuran: png.length,
      isi: png,
    });

    expect(hasil.mime).toBe("image/png");
    expect(hasil.jalur).toMatch(/^1\/umum\/.+-logo\.png$/);
    expect(writeFile).toHaveBeenCalledTimes(1);
  });

  it("menghasilkan jalur berbeda untuk unggahan bernama sama pada milidetik yang sama", async () => {
    vi.spyOn(Date, "now").mockReturnValue(1_700_000_000_000);

    const uploads = await Promise.all(
      [0, 1].map(() =>
        simpanUnggahanMedia(1, "umum", {
          nama: "foto.png",
          mime: "image/png",
          ukuran: png.length,
          isi: png,
        }),
      ),
    );

    expect(new Set(uploads.map(({ jalur }) => jalur)).size).toBe(2);
  });
});
