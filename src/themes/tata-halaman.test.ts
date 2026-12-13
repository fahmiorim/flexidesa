import { describe, expect, it } from "vitest";

import { TEMA_REGISTRY } from "./registry";
import {
  resepTata,
  SLUG_BERESEP,
  TATA_AGENDA,
  TATA_APBDES,
  TATA_KONTAK,
  TATA_LAPORAN,
  TATA_LAYANAN,
  TATA_PEMERINTAHAN,
  TATA_PENGUMUMAN,
  TATA_POTENSI,
  TATA_SEJARAH,
} from "./tata-halaman";

const HALAMAN = {
  pemerintahan: TATA_PEMERINTAHAN,
  layanan: TATA_LAYANAN,
  pengumuman: TATA_PENGUMUMAN,
  agenda: TATA_AGENDA,
  kontak: TATA_KONTAK,
  apbdes: TATA_APBDES,
  laporan: TATA_LAPORAN,
  potensi: TATA_POTENSI,
  sejarah: TATA_SEJARAH,
} as const;
type Halaman = keyof typeof HALAMAN;

describe("resep tata letak halaman bawaan", () => {
  const slugs = Object.keys(TEMA_REGISTRY);

  it("setiap tema terdaftar punya resep sendiri", () => {
    expect([...SLUG_BERESEP].sort()).toEqual([...slugs].sort());
  });

  it("tidak ada dua tema dengan kombinasi tata letak yang sama", () => {
    const kombinasi = slugs.map((slug) => {
      const r = resepTata(slug);
      return (Object.keys(HALAMAN) as Halaman[]).map((k) => r[k]).join("/");
    });
    expect(new Set(kombinasi).size).toBe(slugs.length);
  });

  it("Agenda, Kontak, dan APBDes juga tidak seragam antar tema", () => {
    for (const k of ["agenda", "kontak", "apbdes"] as const) {
      const pakai = slugs.map((slug) => resepTata(slug)[k]);
      const terbanyak = Math.max(
        ...[...new Set(pakai)].map((v) => pakai.filter((p) => p === v).length),
      );
      expect(terbanyak, k).toBeLessThanOrEqual(6);
    }
  });

  it("setiap varian dipakai minimal oleh satu tema", () => {
    for (const [k, varian] of Object.entries(HALAMAN) as [Halaman, readonly string[]][]) {
      const dipakai = new Set(slugs.map((slug) => resepTata(slug)[k]));
      expect([...dipakai].sort(), k).toEqual([...varian].sort());
    }
  });

  it("tema tak dikenal memakai resep bawaan", () => {
    expect(resepTata("tidak-ada")).toEqual({
      pemerintahan: "samping",
      layanan: "kisi",
      pengumuman: "kartu",
      agenda: "kalender",
      kontak: "kartu",
      apbdes: "laporan",
      laporan: "laporan",
      potensi: "katalog",
      sejarah: "naskah",
    });
    expect(resepTata(null).layanan).toBe("kisi");
  });
});
