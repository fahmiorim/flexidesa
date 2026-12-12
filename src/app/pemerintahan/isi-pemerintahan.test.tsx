import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { IsiLayanan } from "../layanan/isi-layanan";
import { IsiPemerintahan } from "./isi-pemerintahan";

const perangkat = [
  {
    id: 1,
    nama: "Ahmad",
    jabatan: "Kepala Desa",
    atasanId: null,
    urut: 1,
    foto: null,
    gelarDepan: null,
    gelarBelakang: null,
  },
  {
    id: 2,
    nama: "Siti",
    jabatan: "Sekretaris Desa",
    atasanId: 1,
    urut: 2,
    foto: null,
    gelarDepan: null,
    gelarBelakang: null,
  },
] as never[];

describe("isi halaman bawaan mengikuti resep tema", () => {
  it("Pemerintahan menandai susunan dan bagian yang diatur CSS", () => {
    const html = renderToStaticMarkup(
      <IsiPemerintahan
        tata="koran"
        perangkat={perangkat}
        kepalaDesa={perangkat[0]}
        lembaga={[]}
        desaId={1}
      />,
    );
    expect(html).toContain('data-tata="koran"');
    for (const id of ["struktur", "perangkat", "bpd", "lembaga", "tugas"]) {
      expect(html).toContain(`id="${id}"`);
    }
    expect(html).toContain("pmr-kartu");
    expect(html).not.toMatch(/violet-|emerald-|blue-100/);
  });

  it("Layanan menandai susunan dan memakai warna tema, bukan warna tetap", () => {
    const html = renderToStaticMarkup(
      <IsiLayanan
        tata="tabel"
        layanan={[{ source: "surat", id: 1, nama: "Surat Domisili", klasifikasi: "Kependudukan" }]}
      />,
    );
    expect(html).toContain('data-tata="tabel"');
    for (const kelas of [
      "lyn-unggul",
      "lyn-katalog",
      "lyn-tubuh",
      "lyn-filter",
      "lyn-daftar",
      "lyn-kartu",
      "lyn-alur",
    ]) {
      expect(html).toContain(kelas);
    }
    expect(html).not.toMatch(/purple-|rose-|green-1|amber-/);
  });
});
