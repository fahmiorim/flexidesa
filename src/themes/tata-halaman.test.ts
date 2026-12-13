import { describe, expect, it } from "vitest";

import { TEMA_REGISTRY } from "./registry";
import {
  resepTata,
  SLUG_BERESEP,
  TATA_AGENDA,
  TATA_APBDES,
  TATA_DETAIL,
  TATA_INFORMASI,
  TATA_KONTAK,
  TATA_LAPORAN,
  TATA_LAYANAN,
  TATA_PEMBANGUNAN,
  TATA_PEMERINTAHAN,
  TATA_PENGUMUMAN,
  TATA_POTENSI,
  TATA_SEJARAH,
  TATA_STATUS_IDM,
  TATA_VISI_MISI,
  TATA_WILAYAH,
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
  visiMisi: TATA_VISI_MISI,
  wilayah: TATA_WILAYAH,
  informasi: TATA_INFORMASI,
  pembangunan: TATA_PEMBANGUNAN,
  statusIdm: TATA_STATUS_IDM,
  detail: TATA_DETAIL,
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

  it("halaman bawaan dan detail tidak seragam antar tema", () => {
    for (const k of [
      "agenda",
      "kontak",
      "apbdes",
      "visiMisi",
      "wilayah",
      "informasi",
      "pembangunan",
      "statusIdm",
      "detail",
    ] as const) {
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
      visiMisi: "panggung",
      wilayah: "atlas",
      informasi: "portal",
      pembangunan: "kartu",
      statusIdm: "dasbor",
      detail: "artikel",
    });
    expect(resepTata(null).layanan).toBe("kisi");
  });
});
