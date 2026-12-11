import { beforeEach, describe, expect, it, vi } from "vitest";

import { simpanKontakDesa } from "./pengaturan-desa-use-cases";

const mocks = vi.hoisted(() => ({ simpanKontakDesa: vi.fn() }));

vi.mock("../infrastructure/pengaturan-desa-repository", () => ({
  bacaDataBackupDesa: vi.fn(),
  bacaKuotaMedia: vi.fn(),
  bacaTemaAktif: vi.fn(),
  bacaTemaDesa: vi.fn(),
  bacaTemplateTerbit: vi.fn(),
  createLayananDesa: vi.fn(),
  listLayananAdminDesa: vi.fn(),
  listLayananDesa: vi.fn(),
  listTemplateTerbit: vi.fn(),
  nonaktifkanLayananDesa: vi.fn(),
  pulihkanDataBackupDesa: vi.fn(),
  simpanIntegrasiDesa: vi.fn(),
  simpanKontakDesa: mocks.simpanKontakDesa,
  simpanOpsiTemaDesa: vi.fn(),
  terapkanTemaDesa: vi.fn(),
  updateLayananDesa: vi.fn(),
}));

vi.mock("@/features/info-desa/identitas-desa/application/kontrak", () => ({
  bacaIdentitasDesa: vi.fn(),
  bacaProfilDesa: vi.fn(),
  bacaSebutanDesa: vi.fn(),
}));

vi.mock("@/features/info-desa/publik/application/simpan-berkas-media", () => ({
  simpanBerkasMedia: vi.fn(),
}));

vi.mock("@/features/media/infrastructure/media-storage", () => ({
  hapusMedia: vi.fn(),
  hitungUkuranMedia: vi.fn(),
}));

vi.mock("../infrastructure/pengaturan-nilai-repository", () => ({
  bacaNilaiPengaturan: vi.fn(),
  simpanNilaiPengaturan: vi.fn(),
}));

vi.mock("./pengaturan-use-cases", () => ({
  bacaPengaturan: vi.fn(),
  simpanPengaturanTenant: vi.fn(),
}));

const VILLAGE_ID = 17;

describe("simpanKontakDesa: tautan kabupaten", () => {
  beforeEach(() => vi.clearAllMocks());

  it("menyimpan tautan HTTP/HTTPS yang diatur desa", async () => {
    const tautanKabupaten = "https://pemkab.contoh.id";

    await simpanKontakDesa(VILLAGE_ID, { tautanKabupaten });

    expect(mocks.simpanKontakDesa).toHaveBeenCalledWith(
      VILLAGE_ID,
      expect.objectContaining({ tautanKabupaten }),
    );
  });

  it("membiarkan tautan kabupaten kosong bila belum diatur", async () => {
    await simpanKontakDesa(VILLAGE_ID, {});

    expect(mocks.simpanKontakDesa).toHaveBeenCalledWith(
      VILLAGE_ID,
      expect.objectContaining({ tautanKabupaten: "" }),
    );
  });

  it("menolak skema tautan selain HTTP/HTTPS", async () => {
    await expect(
      simpanKontakDesa(VILLAGE_ID, { tautanKabupaten: "javascript:alert(1)" }),
    ).rejects.toThrow("Tautan kabupaten/kota harus berupa URL HTTP/HTTPS.");

    expect(mocks.simpanKontakDesa).not.toHaveBeenCalled();
  });
});
