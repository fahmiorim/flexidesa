import { describe, expect, it } from "vitest";

import { TEMA_REGISTRY } from "./registry";
import {
  resepTata,
  SLUG_BERESEP,
  TATA_LAYANAN,
  TATA_PEMERINTAHAN,
  TATA_PENGUMUMAN,
} from "./tata-halaman";

describe("resep tata letak halaman bawaan", () => {
  const slugs = Object.keys(TEMA_REGISTRY);

  it("setiap tema terdaftar punya resep sendiri", () => {
    expect([...SLUG_BERESEP].sort()).toEqual([...slugs].sort());
  });

  it("tidak ada dua tema dengan kombinasi tata letak yang sama", () => {
    const kombinasi = slugs.map((slug) => {
      const r = resepTata(slug);
      return `${r.pemerintahan}/${r.layanan}/${r.pengumuman}`;
    });
    expect(new Set(kombinasi).size).toBe(slugs.length);
  });

  it("setiap varian dipakai minimal oleh satu tema", () => {
    const dipakai = (key: "pemerintahan" | "layanan" | "pengumuman") =>
      new Set(slugs.map((slug) => resepTata(slug)[key]));
    expect([...dipakai("pemerintahan")].sort()).toEqual([...TATA_PEMERINTAHAN].sort());
    expect([...dipakai("layanan")].sort()).toEqual([...TATA_LAYANAN].sort());
    expect([...dipakai("pengumuman")].sort()).toEqual([...TATA_PENGUMUMAN].sort());
  });

  it("tema tak dikenal memakai resep bawaan", () => {
    expect(resepTata("tidak-ada")).toEqual({
      pemerintahan: "samping",
      layanan: "kisi",
      pengumuman: "kartu",
    });
    expect(resepTata(null).layanan).toBe("kisi");
  });
});
